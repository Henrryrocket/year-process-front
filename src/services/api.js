/**
 * Servicio de API para Year Progress
 * Incluye: timeout, retry, manejo de errores y cache opcional
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://year-progress-api-production.up.railway.app';
const REQUEST_TIMEOUT = 10000; // 10 segundos
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

/**
 * Ejecuta fetch con timeout
 * @param {string} url
 * @param {AbortSignal} [externalSignal]
 * @returns {Promise<Response>}
 */
function fetchWithTimeout(url, externalSignal) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  if (externalSignal) {
    externalSignal.addEventListener('abort', () => controller.abort());
  }

  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timeoutId));
}

/**
 * Espera un tiempo (para retry)
 * @param {number} ms
 * @returns {Promise<void>}
 */
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Obtiene el progreso del año desde la API
 * @param {AbortSignal} [signal] - Para cancelar la petición
 * @returns {Promise<YearProgressData>}
 */
export async function fetchYearProgress(signal) {
  const url = `${API_BASE_URL}/api/year-progress`;
  let lastError;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await fetchWithTimeout(url, signal);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new ApiError(
          errorData.message || `Error ${response.status}`,
          response.status,
          errorData
        );
      }

      const data = await response.json();

      if (!data || typeof data.percentage !== 'number') {
        throw new ApiError('Respuesta inválida del servidor', 500);
      }

      return data;
    } catch (err) {
      lastError = err;

      if (err.name === 'AbortError') {
        throw new ApiError('La solicitud fue cancelada o tardó demasiado', 408);
      }

      if (err instanceof ApiError && err.status >= 400 && err.status < 500 && err.status !== 408) {
        throw err;
      }

      if (attempt < MAX_RETRIES) {
        await delay(RETRY_DELAY * attempt);
      }
    }
  }

  throw lastError instanceof ApiError
    ? lastError
    : new ApiError(
        lastError?.message || 'No se pudo conectar con el servidor',
        0,
        null,
        lastError
      );
}

/**
 * Clase de error para respuestas de la API
 */
export class ApiError extends Error {
  constructor(message, status = 0, body = null, cause = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
    this.cause = cause;
  }
}

/**
 * Datos de progreso del año (tipado conceptual)
 * @typedef {Object} YearProgressData
 * @property {number} percentage
 * @property {number} elapsedDays
 * @property {number} remainingDays
 * @property {string} currentDate
 * @property {number} year
 */
