import { format } from 'date-fns';

export default function DailySummary({ stats }) {
  if (!stats) return null;

  const today = format(new Date(), 'EEEE, MMMM d');

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Daily Summary</h2>
        <span className="text-xs text-gray-400 dark:text-gray-500">{today}</span>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{stats.dueToday}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Due Today</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3">
          <p className="text-xl font-bold text-green-600 dark:text-green-400">{stats.completedToday}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Done Today</p>
        </div>
        <div className={`rounded-lg p-3 ${stats.overdue > 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-gray-50 dark:bg-gray-800'}`}>
          <p className={`text-xl font-bold ${stats.overdue > 0 ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'}`}>
            {stats.overdue}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Overdue</p>
        </div>
      </div>

      {/* Motivational message */}
      <p className="mt-3 text-xs text-center text-gray-400 dark:text-gray-500">
        {stats.productivityScore >= 80
          ? '🎉 Excellent work! Keep it up!'
          : stats.productivityScore >= 50
          ? '💪 Good progress! You\'re halfway there.'
          : stats.total === 0
          ? '✨ Add your first task to get started!'
          : '🚀 Let\'s get things done today!'}
      </p>
    </div>
  );
}
