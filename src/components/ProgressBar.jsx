import { motion } from 'framer-motion';

/**
 * Barra de progreso animada con gradiente según el porcentaje del año
 */
export function ProgressBar({ percentage, className = '' }) {
  const value = Math.min(100, Math.max(0, Number(percentage) || 0));

  return (
    <div className={`w-full ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={`Progreso del año: ${value.toFixed(1)}%`}>
      <div className="h-4 sm:h-5 rounded-full overflow-hidden bg-surface dark:bg-surface/80 shadow-inner">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%]"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            backgroundPosition: value > 50 ? '100% 0' : '0 0',
          }}
        />
      </div>
      <div className="flex justify-between mt-2 text-sm text-text-secondary">
        <span>0%</span>
        <motion.span
          className="font-semibold text-primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {value.toFixed(1)}%
        </motion.span>
        <span>100%</span>
      </div>
    </div>
  );
}
