import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 4;
      });
    }, 38);

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 1500);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 2250);

    return () => {
      clearInterval(interval);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#241039] overflow-hidden"
        >
          {/* Bauhaus geometric gold rings */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0, rotate: -30 }}
            animate={{ scale: 1, opacity: 0.25, rotate: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-[#D4AF37]/40"
          />
          <motion.div
            initial={{ scale: 1.2, opacity: 0, rotate: 45 }}
            animate={{ scale: 1, opacity: 0.18, rotate: 0 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
            className="absolute w-56 h-56 md:w-72 md:h-72 border border-[#F2DFA8]/40"
          />

          <div className="relative z-10 flex flex-col items-center">
            <motion.span
              initial={{ opacity: 0, letterSpacing: '0.6em' }}
              animate={{ opacity: 1, letterSpacing: '0.38em' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs uppercase text-[#F2DFA8]/80 mb-4 font-sans"
            >
              Maison de Couture
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-7xl tracking-[0.22em] gold-shimmer-text select-none"
            >
              ÉLORA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-3 font-editorial italic text-sm md:text-base text-[#F2DFA8] tracking-widest"
            >
              The Art of Elegance
            </motion.p>

            {/* Hairline gold loading bar */}
            <div className="mt-10 w-48 h-[1px] bg-[#D4AF37]/20 overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F2DFA8] to-[#D4AF37]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear', duration: 0.05 }}
              />
            </div>
            <span className="mt-3 text-[10px] tracking-[0.3em] text-[#D4AF37]/70 uppercase">
              {progress}%
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
