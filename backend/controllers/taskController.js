const { validationResult } = require('express-validator');
const Task = require('../models/Task');

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks for the authenticated user
 *          Supports: search, filter by status/priority, sort
 * @access  Private
 */
const getTasks = async (req, res) => {
  try {
    const { search, status, priority, sortBy = 'createdAt', order = 'desc' } = req.query;

    // Build query — always scope to current user
    const query = { user: req.user._id };

    if (status && status !== 'all') {
      query.status = status;
    }

    if (priority && priority !== 'all') {
      query.priority = priority;
    }

    if (search && search.trim()) {
      query.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    // Build sort object
    const validSortFields = ['createdAt', 'dueDate', 'priority', 'title'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;

    // Priority sort needs custom ordering (high > medium > low)
    let sortObj = {};
    if (sortField === 'priority') {
      // Use aggregation for custom priority sort
      const priorityOrder = { high: 1, medium: 2, low: 3 };
      const tasks = await Task.find(query).lean();
      tasks.sort((a, b) => {
        const diff = priorityOrder[a.priority] - priorityOrder[b.priority];
        return sortOrder === 1 ? diff : -diff;
      });
      return res.json({ tasks, count: tasks.length });
    } else {
      sortObj[sortField] = sortOrder;
    }

    const tasks = await Task.find(query).sort(sortObj).lean();

    // Add isOverdue virtual manually for lean() queries
    const tasksWithOverdue = tasks.map((task) => ({
      ...task,
      isOverdue:
        task.dueDate &&
        task.status !== 'completed' &&
        new Date() > new Date(task.dueDate),
    }));

    res.json({ tasks: tasksWithOverdue, count: tasksWithOverdue.length });
  } catch (err) {
    console.error('Get tasks error:', err.message);
    res.status(500).json({ message: 'Server error fetching tasks' });
  }
};

/**
 * @route   POST /api/tasks
 * @desc    Create a new task
 * @access  Private
 */
const createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }

  const { title, description, priority, dueDate } = req.body;

  try {
    const task = await Task.create({
      user: req.user._id,
      title,
      description: description || '',
      priority: priority || 'medium',
      dueDate: dueDate || null,
    });

    res.status(201).json({ message: 'Task created', task });
  } catch (err) {
    console.error('Create task error:', err.message);
    res.status(500).json({ message: 'Server error creating task' });
  }
};

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update a task (any field)
 * @access  Private
 */
const updateTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }

  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description, priority, status, dueDate } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate || null;

    // Track completion timestamp
    if (status !== undefined && status !== task.status) {
      task.status = status;
      task.completedAt = status === 'completed' ? new Date() : null;
    }

    await task.save();

    res.json({ message: 'Task updated', task });
  } catch (err) {
    console.error('Update task error:', err.message);
    res.status(500).json({ message: 'Server error updating task' });
  }
};

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete a task
 * @access  Private
 */
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error('Delete task error:', err.message);
    res.status(500).json({ message: 'Server error deleting task' });
  }
};

/**
 * @route   GET /api/tasks/stats
 * @desc    Get productivity stats for the authenticated user
 * @access  Private
 */
const getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);

    const [total, completed, overdue, dueToday, completedToday] = await Promise.all([
      Task.countDocuments({ user: userId }),
      Task.countDocuments({ user: userId, status: 'completed' }),
      Task.countDocuments({
        user: userId,
        status: 'active',
        dueDate: { $lt: now },
      }),
      Task.countDocuments({
        user: userId,
        dueDate: { $gte: startOfDay, $lt: endOfDay },
      }),
      Task.countDocuments({
        user: userId,
        status: 'completed',
        completedAt: { $gte: startOfDay, $lt: endOfDay },
      }),
    ]);

    const productivityScore = total > 0 ? Math.round((completed / total) * 100) : 0;

    res.json({
      total,
      completed,
      active: total - completed,
      overdue,
      dueToday,
      completedToday,
      productivityScore,
    });
  } catch (err) {
    console.error('Stats error:', err.message);
    res.status(500).json({ message: 'Server error fetching stats' });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask, getStats };
