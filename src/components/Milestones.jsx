import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  getDaysUntilEndOfQuarter,
  getDaysUntilMidYear,
  getDaysUntilEndOfYear,
  getDaysUntilNextMonth,
} from '../utils/dateFormatter';

/**
 * Próximos hitos: trimestre, mitad de año, fin de año, próximo mes
 */
export function Milestones({ currentDateIso }) {
  const milestones = useMemo(() => {
    const date = currentDateIso ? new Date(currentDateIso) : new Date();
    const quarter = getDaysUntilEndOfQuarter(date);
    const midYear = getDaysUntilMidYear(date);
    const endYear = getDaysUntilEndOfYear(date);
    const nextMonth = getDaysUntilNextMonth(date);

    const items = [
      { label: `Próximo mes (${nextMonth.monthName})`, days: nextMonth.days, id: 'next-month' },
      { label: quarter.label, days: quarter.days, id: 'quarter' },
      { label: 'Mitad de año', days: midYear, id: 'mid-year' },
      { label: 'Fin de año', days: endYear, id: 'end-year' },
    ].filter((m) => m.days >= 0);

    return items;
  }, [currentDateIso]);

  if (milestones.length === 0) return null;

  return (
    <section className="rounded-2xl bg-surface dark:bg-surface/80 p-5 sm:p-6 border border-white/10 dark:border-white/5" aria-label="Próximos hitos">
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-4">Próximos hitos</h3>
      <ul className="space-y-3">
        {milestones.map((m, i) => (
          <motion.li
            key={m.id}
            className="flex justify-between items-center py-2 border-b border-white/5 dark:border-white/5 last:border-0"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            <span className="text-text-primary">{m.label}</span>
            <span className="font-semibold text-primary tabular-nums">{m.days} días</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
