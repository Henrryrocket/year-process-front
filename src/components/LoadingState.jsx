import { motion } from 'framer-motion';

/**
 * Skeleton / loading state
 */
export function LoadingState() {
  return (
    <div className="animate-pulse space-y-8 max-w-2xl mx-auto">
      <div className="h-8 w-48 bg-surface dark:bg-surface/80 rounded-xl mx-auto" />
      <div className="h-5 w-full bg-surface dark:bg-surface/80 rounded-full" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="h-28 rounded-2xl bg-surface dark:bg-surface/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          />
        ))}
      </div>
      <div className="flex justify-center">
        <div className="h-52 w-52 rounded-full bg-surface dark:bg-surface/80" />
      </div>
    </div>
  );
}
