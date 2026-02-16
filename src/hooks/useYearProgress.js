import { useState, useEffect, useCallback } from 'react';
import { fetchYearProgress } from '../services/api';

/**
 * Hook para obtener y refrescar el progreso del año
 * - Auto-refresh cada N ms
 * - Pausa cuando la pestaña está oculta (Page Visibility API)
 * - Estados: loading, error, data
 */
export function useYearProgress() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const refreshInterval = Number(import.meta.env.VITE_REFRESH_INTERVAL) || 60000;

  const load = useCallback(async (signal) => {
    setError(null);
    try {
      const result = await fetchYearProgress(signal);
      setData(result);
      setLastUpdated(new Date());
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const refetch = useCallback(() => {
    setLoading(true);
    load(null).catch(() => {});
  }, [load]);

  // Carga inicial
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).catch(() => {});
    return () => controller.abort();
  }, [load]);

  // Auto-refresh solo cuando la pestaña está visible
  useEffect(() => {
    if (!data) return;

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') return;
      setLoading(true);
      load(null).catch(() => {});
    };

    const id = setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      load(null).catch(() => {});
    }, refreshInterval);

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [refreshInterval, data, load]);

  return { data, loading, error, lastUpdated, refetch };
}
