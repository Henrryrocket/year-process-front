/**
 * Utilidades para formatear fechas de manera legible
 */

/**
 * Formatea una fecha ISO a formato legible (ej: "7 de febrero de 2025")
 * @param {string} isoDate - Fecha en formato ISO (ej: "2025-02-07T00:00:00.000Z")
 * @returns {string}
 */
export function formatCurrentDate(isoDate) {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';

  return new Intl.DateTimeFormat('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/**
 * Formatea fecha corta (ej: "07/02/2025")
 * @param {string} isoDate
 * @returns {string}
 */
export function formatShortDate(isoDate) {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/**
 * Devuelve el nombre del mes (1-12)
 * @param {number} month
 * @returns {string}
 */
export function getMonthName(month) {
  const date = new Date(2000, month - 1, 1);
  return new Intl.DateTimeFormat('es', { month: 'long' }).format(date);
}

/**
 * Día del año (1-365/366) a partir de una fecha
 * @param {Date} date
 * @returns {number}
 */
export function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/**
 * Días hasta fin de trimestre (Q1: 31/3, Q2: 30/6, Q3: 30/9, Q4: 31/12)
 * @param {Date} fromDate
 * @returns {{ days: number, quarter: number, label: string }}
 */
export function getDaysUntilEndOfQuarter(fromDate) {
  const year = fromDate.getFullYear();
  const quarters = [
    { end: new Date(year, 2, 31), quarter: 1, label: 'Q1' },
    { end: new Date(year, 5, 30), quarter: 2, label: 'Q2' },
    { end: new Date(year, 8, 30), quarter: 3, label: 'Q3' },
    { end: new Date(year, 11, 31), quarter: 4, label: 'Q4' },
  ];
  const now = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const current = quarters.find((q) => q.end >= now);
  if (!current) {
    const end = new Date(year + 1, 11, 31);
    const days = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
    return { days, quarter: 4, label: 'Fin de año' };
  }
  const days = Math.ceil((current.end - now) / (1000 * 60 * 60 * 24));
  return { days, quarter: current.quarter, label: `Fin T${current.quarter}` };
}

/**
 * Días hasta mitad de año (30 junio)
 * @param {Date} fromDate
 * @returns {number}
 */
export function getDaysUntilMidYear(fromDate) {
  const year = fromDate.getFullYear();
  const mid = new Date(year, 5, 30);
  const now = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  if (mid < now) return 0;
  return Math.ceil((mid - now) / (1000 * 60 * 60 * 24));
}

/**
 * Días hasta fin de año (31 diciembre)
 * @param {Date} fromDate
 * @returns {number}
 */
export function getDaysUntilEndOfYear(fromDate) {
  const year = fromDate.getFullYear();
  const end = new Date(year, 11, 31);
  const now = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  return Math.ceil((end - now) / (1000 * 60 * 60 * 24));
}

/**
 * Próximo mes (primer día del siguiente mes)
 * @param {Date} fromDate
 * @returns {{ days: number, monthName: string }}
 */
export function getDaysUntilNextMonth(fromDate) {
  const next = new Date(fromDate.getFullYear(), fromDate.getMonth() + 1, 1);
  const now = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const days = Math.ceil((next - now) / (1000 * 60 * 60 * 24));
  const monthName = new Intl.DateTimeFormat('es', { month: 'long' }).format(next);
  return { days, monthName };
}
