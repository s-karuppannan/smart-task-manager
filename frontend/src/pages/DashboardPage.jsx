import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import Sidebar from '../components/layout/Sidebar';
import StatsBar from '../components/dashboard/StatsBar';
import DailySummary from '../components/dashboard/DailySummary';
import TaskCard from '../components/tasks/TaskCard';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskForm from '../components/tasks/TaskForm';
import Modal from '../components/ui/Modal';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { taskService } from '../services/taskService';

const DEFAULT_FILTERS = {
  search: '',
  priority: 'all',
  sortBy: 'createdAt',
  order: 'desc',
};

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [statusFilter, setStatusFilter] = useState('all'); // from sidebar
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Modal state
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [deleteTask, setDeleteTask] = useState(null);

  // Fetch tasks whenever filters or statusFilter change
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        ...filters,
        status: statusFilter !== 'all' ? statusFilter : undefined,
      };
      const res = await taskService.getTasks(params);
      setTasks(res.data.tasks);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters, statusFilter]);

  const fetchStats = useCallback(async () => {
    try {
      const res = await taskService.getStats();
      setStats(res.data);
    } catch {
      // Stats are non-critical — fail silently
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats, tasks]); // Refresh stats when tasks change

  // ── Create ──────────────────────────────────────────────────────────────────
  const handleCreate = async (data) => {
    setFormLoading(true);
    try {
      await taskService.createTask(data);
      toast.success('Task created!');
      setCreateModalOpen(false);
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
    } finally {
      setFormLoading(false);
    }
  };

  // ── Edit ────────────────────────────────────────────────────────────────────
  const handleEdit = async (data) => {
    setFormLoading(true);
    try {
      await taskService.updateTask(editTask._id, data);
      toast.success('Task updated!');
      setEditTask(null);
      fetchTasks();
      fetchStats();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
    } finally {
      setFormLoading(false);
    }
  };

  // ── Toggle complete ─────────────────────────────────────────────────────────
  const handleToggle = async (task) => {
    try {
      await taskService.toggleComplete(task);
      fetchTasks();
      fetchStats();
    } catch {
      toast.error('Failed to update task');
    }
  };

  // ── Delete ──────────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await taskService.deleteTask(deleteTask._id);
      toast.success('Task deleted');
      setDeleteTask(null);
      fetchTasks();
      fetchStats();
    } catch {
      toast.error('Failed to delete task');
    } finally {
      setDeleteLoading(false);
    }
  };

  const viewTitle = statusFilter === 'all' ? 'All Tasks' : statusFilter === 'active' ? 'Active Tasks' : 'Completed Tasks';

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <Sidebar
        activeFilter={statusFilter}
        onFilterChange={setStatusFilter}
        stats={stats}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 sm:px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Open sidebar"
            data-testid="mobile-menu-button"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">{viewTitle}</h1>

          <button
            onClick={() => setCreateModalOpen(true)}
            className="btn-primary"
            data-testid="add-task-button"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">Add Task</span>
          </button>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
          {/* Stats */}
          <StatsBar stats={stats} />

          {/* Daily Summary */}
          <DailySummary stats={stats} />

          {/* Filters */}
          <TaskFilters filters={filters} onChange={setFilters} />

          {/* Task list */}
          {loading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">No tasks found</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                {filters.search ? 'Try a different search term' : 'Click "Add Task" to get started'}
              </p>
            </div>
          ) : (
            <div className="space-y-3" data-testid="task-list">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onToggle={handleToggle}
                  onEdit={setEditTask}
                  onDelete={setDeleteTask}
                />
              ))}
              <p className="text-xs text-center text-gray-400 dark:text-gray-500 pt-2">
                {tasks.length} task{tasks.length !== 1 ? 's' : ''}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Create Task Modal */}
      <Modal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="New Task"
      >
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setCreateModalOpen(false)}
          loading={formLoading}
        />
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        isOpen={!!editTask}
        onClose={() => setEditTask(null)}
        title="Edit Task"
      >
        {editTask && (
          <TaskForm
            initialData={editTask}
            onSubmit={handleEdit}
            onCancel={() => setEditTask(null)}
            loading={formLoading}
          />
        )}
      </Modal>

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        isOpen={!!deleteTask}
        onClose={() => setDeleteTask(null)}
        onConfirm={handleDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteTask?.title}"? This action cannot be undone.`}
        loading={deleteLoading}
      />
    </div>
  );
}
