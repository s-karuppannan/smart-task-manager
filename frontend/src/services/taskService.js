import api from './api';

export const taskService = {
  /**
   * Fetch all tasks with optional filters
   * @param {Object} params - { search, status, priority, sortBy, order }
   */
  getTasks: (params = {}) => api.get('/tasks', { params }),

  /**
   * Get productivity stats
   */
  getStats: () => api.get('/tasks/stats'),

  /**
   * Create a new task
   * @param {Object} data - { title, description, priority, dueDate }
   */
  createTask: (data) => api.post('/tasks', data),

  /**
   * Update a task by ID
   * @param {string} id - Task MongoDB ID
   * @param {Object} data - Fields to update
   */
  updateTask: (id, data) => api.put(`/tasks/${id}`, data),

  /**
   * Delete a task by ID
   * @param {string} id - Task MongoDB ID
   */
  deleteTask: (id) => api.delete(`/tasks/${id}`),

  /**
   * Toggle task completion status
   * @param {Object} task - Current task object
   */
  toggleComplete: (task) =>
    api.put(`/tasks/${task._id}`, {
      status: task.status === 'completed' ? 'active' : 'completed',
    }),
};
