import { useState } from 'react';

const PRIORITIES = [
  { value: 'low', label: 'Low', color: 'text-green-600' },
  { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
  { value: 'high', label: 'High', color: 'text-red-600' },
];

export default function TaskForm({ initialData = {}, onSubmit, onCancel, loading = false }) {
  const [form, setForm] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    priority: initialData.priority || 'medium',
    dueDate: initialData.dueDate
      ? new Date(initialData.dueDate).toISOString().split('T')[0]
      : '',
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      dueDate: form.dueDate || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid="task-form">
      {/* Title */}
      <div>
        <label htmlFor="task-title" className="label">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="task-title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          className="input"
          required
          maxLength={200}
          data-testid="task-form-title-input"
          autoFocus
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="task-description" className="label">
          Description
        </label>
        <textarea
          id="task-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add more details (optional)"
          className="input resize-none"
          rows={3}
          maxLength={1000}
          data-testid="task-form-description-input"
        />
      </div>

      {/* Priority + Due Date row */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="task-priority" className="label">Priority</label>
          <select
            id="task-priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="input"
            data-testid="task-form-priority-select"
          >
            {PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="task-dueDate" className="label">Due Date</label>
          <input
            id="task-dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={handleChange}
            className="input"
            data-testid="task-form-duedate-input"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 justify-end pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
          data-testid="task-form-cancel-button"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading || !form.title.trim()}
          className="btn-primary"
          data-testid="task-form-submit-button"
        >
          {loading ? 'Saving...' : initialData._id ? 'Save Changes' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
