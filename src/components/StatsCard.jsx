import { motion } from 'framer-motion';

/**
 * Tarjeta reutilizable para estadísticas: ícono + título + valor
 */
export function StatsCard({ icon: Icon, title, value, subtitle, delay = 0, className = '' }) {
  return (
    <motion.article
      className={`rounded-2xl bg-surface dark:bg-surface/80 p-5 sm:p-6 shadow-lg border border-white/10 dark:border-white/5 hover:shadow-xl hover:border-primary/20 transition-all duration-300 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary" aria-hidden>
          {Icon && <Icon className="w-6 h-6" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-text-secondary uppercase tracking-wide">{title}</p>
          <p className="mt-1 text-2xl sm:text-3xl font-bold text-text-primary tabular-nums">{value}</p>
          {subtitle && <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>}
        </div>
      </div>
    </motion.article>
  );
}
