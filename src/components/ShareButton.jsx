import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { HiShare, HiCheck } from 'react-icons/hi2';

/**
 * Botón para compartir: Web Share API o copiar al portapapeles
 */
export function ShareButton({ data, className = '' }) {
  const [copied, setCopied] = useState(false);

  const getShareText = useCallback(() => {
    if (!data) return '';
    return `Progreso del año ${data.year}: ${data.percentage.toFixed(1)}% (${data.elapsedDays} días transcurridos, ${data.remainingDays} restantes).`;
  }, [data]);

  const handleShare = useCallback(async () => {
    const text = getShareText();
    const title = `Progreso del Año ${data?.year || ''}`;

    if (navigator.share && /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
      try {
        await navigator.share({
          title,
          text,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: seleccionar texto en un input oculto
      const input = document.createElement('input');
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [data, getShareText]);

  if (!data) return null;

  return (
    <motion.button
      type="button"
      onClick={handleShare}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface dark:bg-surface/80 border border-white/10 dark:border-white/5 text-text-primary hover:border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-colors font-medium ${className}`}
      whileTap={{ scale: 0.98 }}
      aria-label="Compartir progreso"
    >
      {copied ? (
        <>
          <HiCheck className="w-5 h-5 text-green-500" />
          <span>Copiado</span>
        </>
      ) : (
        <>
          <HiShare className="w-5 h-5" />
          <span>Compartir</span>
        </>
      )}
    </motion.button>
  );
}
