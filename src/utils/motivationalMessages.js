/**
 * Mensajes motivacionales según el progreso del año (0-100%)
 */

/**
 * Obtiene un mensaje motivacional según el porcentaje del año
 * @param {number} percentage - Porcentaje del año (0-100)
 * @returns {string}
 */
export function getMotivationalMessage(percentage) {
  if (typeof percentage !== 'number' || percentage < 0) {
    return 'Cada día cuenta.';
  }
  if (percentage <= 25) {
    return '¡El año apenas comienza! Todo es posible.';
  }
  if (percentage <= 50) {
    return 'Ya vamos por la mitad, ¡sigue así!';
  }
  if (percentage <= 75) {
    return 'El año avanza rápido, aprovecha cada día.';
  }
  if (percentage <= 100) {
    return '¡El año está por terminar! Tiempo de reflexionar.';
  }
  return '¡Feliz año nuevo! Nuevo ciclo, nuevas metas.';
}

/**
 * Lista de mensajes alternativos por rango (para rotar o elegir aleatorio)
 * @param {number} percentage
 * @returns {string[]}
 */
export function getMotivationalMessagesForRange(percentage) {
  if (percentage <= 25) {
    return [
      '¡El año apenas comienza! Todo es posible.',
      'Buen momento para definir tus metas.',
      'Cada día suma. Empieza con energía.',
    ];
  }
  if (percentage <= 50) {
    return [
      'Ya vamos por la mitad, ¡sigue así!',
      'Mitad del año: buen momento para revisar objetivos.',
      'El tiempo vuela. Aprovecha lo que queda del primer semestre.',
    ];
  }
  if (percentage <= 75) {
    return [
      'El año avanza rápido, aprovecha cada día.',
      'Último tramo: enfócate en lo que más importa.',
      'Q4 a la vista. Cierra el año con fuerza.',
    ];
  }
  return [
    '¡El año está por terminar! Tiempo de reflexionar.',
    'Últimos días: cierra ciclos y agradece.',
    'Prepara el cierre de año y el siguiente capítulo.',
  ];
}
