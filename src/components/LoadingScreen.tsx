import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const ROTATING_WORDS = ['Design', 'Create', 'Inspire'];
const DURATION_MS = 2200;

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const wordInterval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 750);

    return () => window.clearInterval(wordInterval);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let timeoutId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / DURATION_MS, 1);
      const nextCount = Math.floor(progress * 100);
      setCount(nextCount);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(100);
        timeoutId = window.setTimeout(() => {
          onComplete();
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [onComplete]);

  return (
    <motion.div
      key="loading-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[9999] flex flex-col justify-between bg-[linear-gradient(155deg,#EEF5FF_0%,#FFFFFF_45%,#DCEAFF_100%)] select-none"
      aria-label="Loading portfolio"
    >
      {/* Top-left label */}
      <div className="p-6 md:p-10 lg:p-12">
        <motion.span
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block text-xs font-semibold text-[#0866F5] uppercase tracking-[0.28em]"
        >
          Portfolio
        </motion.span>
      </div>

      {/* Center rotating word */}
      <div className="flex items-center justify-center px-6">
        <div className="relative h-20 md:h-24 lg:h-28 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={ROTATING_WORDS[wordIndex]}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-display italic text-[#071B45]"
            >
              {ROTATING_WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom-right counter & full-width royal-blue progress bar */}
      <div className="relative">
        <div className="flex justify-end px-5 sm:px-6 md:px-10 lg:px-12 pb-5 sm:pb-6 md:pb-8">
          <span className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display leading-none text-[#0866F5] tabular-nums">
            {String(count).padStart(3, '0')}
          </span>
        </div>

        <div className="h-[4px] w-full bg-[#DCEAFF] overflow-hidden">
          <div
            className="h-full w-full bg-gradient-to-r from-[#B8D4FF] via-[#0866F5] to-[#071B45] origin-left transition-transform duration-75 ease-out"
            style={{
              transform: `scaleX(${count / 100})`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
