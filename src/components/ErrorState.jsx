import { motion } from 'framer-motion';
import { HiExclamationTriangle } from 'react-icons/hi2';
import { ApiError } from '../services/api';

/**
 * Estado de error con mensaje amigable y botón de reintentar
 */
export function ErrorState({ error, onRetry }) {
  const isOffline = typeof navigator !== 'undefined' && !navigator.onLine;
  const isTimeout = error?.message?.toLowerCase().includes('tardó') || error?.status === 408;
  const isApiError = error instanceof ApiError;

  let title = 'Algo salió mal';
  let message = 'No se pudo cargar el progreso del año.';

  if (isOffline) {
    title = 'Sin conexión';
    message = 'Revisa tu conexión a internet e inténtalo de nuevo.';
  } else if (isTimeout) {
    title = 'Tardó demasiado';
    message = 'La solicitud está tardando mucho. ¿Reintentar?';
  } else if (isApiError && error.status >= 500) {
    title = 'Error del servidor';
    message = 'El servidor no está disponible ahora. Intenta más tarde.';
  } else if (isApiError && error.status === 404) {
    title = 'No encontrado';
    message = 'El recurso solicitado no está disponible.';
  } else if (error?.message) {
    message = error.message;
  }

  return (
    <motion.div
      className="max-w-md mx-auto text-center p-8 rounded-2xl bg-surface dark:bg-surface/80 border border-red-500/20 dark:border-red-500/30"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      role="alert"
      aria-live="polite"
    >
      <HiExclamationTriangle className="w-16 h-16 mx-auto text-red-500 dark:text-red-400 mb-4" aria-hidden />
      <h2 className="text-xl font-semibold text-text-primary mb-2">{title}</h2>
      <p className="text-text-secondary mb-6">{message}</p>
      {onRetry && (
        <motion.button
          type="button"
          onClick={onRetry}
          className="px-6 py-3 rounded-xl bg-primary text-white font-medium hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-opacity disabled:opacity-50"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Reintentar"
        >
          Reintentar
        </motion.button>
      )}
    </motion.div>
  );
}
