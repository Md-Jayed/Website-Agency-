import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * Short, elegant Zairasoft logo intro on initial page load (< 1.3s total).
 * Skipped automatically when the user prefers reduced motion.
 */
export function LogoIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="zairasoft-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#070A09] pointer-events-none"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12"
            >
              <motion.rect
                x="3"
                y="3"
                width="42"
                height="42"
                rx="11"
                stroke="#34D399"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M14 16H34L15 32H34"
                stroke="#34D399"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.62, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-lg font-semibold tracking-tight text-[#F2F6F4]"
            >
              Zairasoft
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
