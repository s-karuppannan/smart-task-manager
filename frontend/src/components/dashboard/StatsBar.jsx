export default function StatsBar({ stats }) {
  if (!stats) return null;

  const { total, completed, active, overdue, productivityScore } = stats;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {/* Productivity Score */}
      <div className="card p-4 col-span-2 sm:col-span-1">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Productivity Score</p>
        <div className="flex items-end gap-2">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {productivityScore}%
          </span>
        </div>
        {/* Progress bar */}
        <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500"
            style={{ width: `${productivityScore}%` }}
            role="progressbar"
            aria-valuenow={productivityScore}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Productivity score: ${productivityScore}%`}
          />
        </div>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
          {completed} of {total} tasks done
        </p>
      </div>

      {/* Total */}
      <div className="card p-4">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Total</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{total}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500">tasks</p>
      </div>

      {/* Active */}
      <div className="card p-4">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Active</p>
        <p className="text-2xl font-bold text-orange-500">{active}</p>
        <p className="text-xs text-gray-400 dark:text-gray-500">remaining</p>
      </div>

      {/* Overdue */}
      <div className="card p-4">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Overdue</p>
        <p className={`text-2xl font-bold ${overdue > 0 ? 'text-red-500' : 'text-gray-400 dark:text-gray-600'}`}>
          {overdue}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">tasks</p>
      </div>
    </div>
  );
}
