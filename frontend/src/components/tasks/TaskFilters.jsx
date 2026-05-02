const PRIORITIES = ['all', 'high', 'medium', 'low'];
const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Date Created' },
  { value: 'dueDate', label: 'Due Date' },
  { value: 'priority', label: 'Priority' },
  { value: 'title', label: 'Title' },
];

export default function TaskFilters({ filters, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="search"
          value={filters.search}
          onChange={(e) => handleChange('search', e.target.value)}
          placeholder="Search tasks..."
          className="input pl-9"
          data-testid="task-search-input"
          aria-label="Search tasks"
        />
      </div>

      {/* Priority filter */}
      <select
        value={filters.priority}
        onChange={(e) => handleChange('priority', e.target.value)}
        className="input w-auto"
        data-testid="task-priority-filter"
        aria-label="Filter by priority"
      >
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p === 'all' ? 'All Priorities' : p.charAt(0).toUpperCase() + p.slice(1)}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={filters.sortBy}
        onChange={(e) => handleChange('sortBy', e.target.value)}
        className="input w-auto"
        data-testid="task-sort-select"
        aria-label="Sort tasks by"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>

      {/* Sort order toggle */}
      <button
        onClick={() => handleChange('order', filters.order === 'asc' ? 'desc' : 'asc')}
        className="btn-secondary px-3"
        title={filters.order === 'asc' ? 'Ascending' : 'Descending'}
        data-testid="task-sort-order-button"
        aria-label={`Sort order: ${filters.order === 'asc' ? 'ascending' : 'descending'}`}
      >
        {filters.order === 'asc' ? (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4" />
          </svg>
        )}
      </button>
    </div>
  );
}
