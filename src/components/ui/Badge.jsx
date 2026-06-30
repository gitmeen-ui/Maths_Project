const colorMap = {
  Easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Completed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  'In Progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Pending: 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-400',
  Overdue: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  High: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  Low: 'bg-slate-100 text-slate-600 dark:bg-slate-700/50 dark:text-slate-400',
  PDF: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Video: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
};

export default function Badge({ label, className = '' }) {
  const colors = colorMap[label] || 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400';
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${colors} ${className}`}>
      {label}
    </span>
  );
}
