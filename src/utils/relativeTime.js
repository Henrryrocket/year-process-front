/**
 * Formatea una fecha como "hace X segundos/minutos"
 */
export function getRelativeTime(date) {
  if (!date || !(date instanceof Date)) return '—';
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);

  if (diffSec < 10) return 'Ahora mismo';
  if (diffSec < 60) return `Hace ${diffSec} segundos`;
  if (diffMin === 1) return 'Hace 1 minuto';
  if (diffMin < 60) return `Hace ${diffMin} minutos`;
  return date.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
}
