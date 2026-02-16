import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiCalendar, HiClock, HiArrowPath } from 'react-icons/hi2';
import { useYearProgress } from './hooks/useYearProgress';
import { ProgressBar } from './components/ProgressBar';
import { StatsCard } from './components/StatsCard';
import { CircularProgress } from './components/CircularProgress';
import { ThemeToggle } from './components/ThemeToggle';
import { ShareButton } from './components/ShareButton';
import { LoadingState } from './components/LoadingState';
import { ErrorState } from './components/ErrorState';
import { Milestones } from './components/Milestones';
import { formatCurrentDate } from './utils/dateFormatter';
import { getMotivationalMessage } from './utils/motivationalMessages';
import { getRelativeTime } from './utils/relativeTime';

function App() {
  const { data, loading, error, lastUpdated, refetch } = useYearProgress();
  const [relativeTime, setRelativeTime] = useState('');
  const [offline, setOffline] = useState(typeof navigator !== 'undefined' && !navigator.onLine);

  useEffect(() => {
    if (!lastUpdated) return;
    const update = () => setRelativeTime(getRelativeTime(lastUpdated));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [lastUpdated]);

  useEffect(() => {
    const onOnline = () => setOffline(false);
    const onOffline = () => setOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-text-primary font-sans transition-colors duration-300">
      {/* Banner sin conexión */}
      {offline && (
        <div className="bg-amber-500/90 text-white text-center py-2 px-4 text-sm font-medium" role="status">
          Sin conexión a internet. Los datos se actualizarán al reconectar.
        </div>
      )}

      <header className="sticky top-0 z-10 border-b border-white/10 dark:border-white/5 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg sm:text-xl font-bold text-text-primary">Progreso del Año</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {loading && !data && (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <LoadingState />
            </motion.div>
          )}

          {error && !data && (
            <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ErrorState error={error} onRetry={refetch} />
            </motion.div>
          )}

          {data && (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Año destacado */}
              <div className="text-center">
                <motion.p
                  className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {data.year}
                </motion.p>
                <p className="mt-1 text-text-secondary text-sm">
                  Día {data.elapsedDays} del año
                </p>
              </div>

              {/* Barra de progreso */}
              <section aria-label="Progreso del año">
                <ProgressBar percentage={data.percentage} />
              </section>

              {/* Gráfico circular */}
              <div className="flex justify-center">
                <CircularProgress percentage={data.percentage} />
              </div>

              {/* Mensaje motivacional */}
              <motion.blockquote
                className="text-center text-lg sm:text-xl text-text-secondary italic px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {'\u201C'}{getMotivationalMessage(data.percentage)}{'\u201D'}
              </motion.blockquote>

              {/* Tarjetas de estadísticas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StatsCard
                  icon={HiCalendar}
                  title="Días transcurridos"
                  value={data.elapsedDays}
                  delay={0.2}
                />
                <StatsCard
                  icon={HiClock}
                  title="Días restantes"
                  value={data.remainingDays}
                  delay={0.3}
                />
                <StatsCard
                  title="Fecha actual"
                  value={formatCurrentDate(data.currentDate)}
                  delay={0.4}
                  className="sm:col-span-2"
                />
              </div>

              {/* Hitos */}
              <Milestones currentDateIso={data.currentDate} />

              {/* Acciones: actualizar y compartir */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <motion.button
                  type="button"
                  onClick={() => refetch()}
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface dark:bg-surface/80 border border-white/10 dark:border-white/5 text-text-primary hover:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-colors font-medium disabled:opacity-50"
                  whileTap={{ scale: 0.98 }}
                  aria-label="Actualizar datos"
                >
                  <HiArrowPath className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                  Actualizar
                </motion.button>
                <ShareButton data={data} />
              </div>

              {/* Última actualización */}
              {lastUpdated && (
                <p className="text-center text-sm text-text-secondary" aria-live="polite">
                  Última actualización: {relativeTime}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-white/10 dark:border-white/5 mt-12 py-6 text-center text-sm text-text-secondary">
        <p>
          Datos de{' '}
          <a
            href="https://year-progress-api-production.up.railway.app/api-docs/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
          >
            Year Progress API
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
