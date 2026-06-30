import { motion } from 'framer-motion';

export default function ProgressBar({ value = 0, max = 100, label = '', size = 'md', showLabel = true, className = '' }) {
  const percentage = Math.min(Math.round((value / max) * 100), 100);
  
  const heights = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{percentage}%</span>
        </div>
      )}
      <div className={`w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden ${heights[size]}`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className={`${heights[size]} rounded-full bg-gradient-to-r from-blue-500 to-purple-600`}
        />
      </div>
    </div>
  );
}
