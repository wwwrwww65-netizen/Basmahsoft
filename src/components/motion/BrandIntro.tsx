import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Brief branded architectural intro curtain shown once per browser session
 * with an immediate Skip control (README §16.3).
 */
export function BrandIntro() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const seen = window.sessionStorage.getItem('basmasoft-intro-seen');
      if (reduced || seen) return;

      setVisible(true);
      window.sessionStorage.setItem('basmasoft-intro-seen', '1');
      const timer = window.setTimeout(() => setVisible(false), 1250);
      return () => window.clearTimeout(timer);
    } catch {
      return undefined;
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)]"
          role="presentation"
        >
          <div className="relative flex flex-col items-center gap-5 px-6">
            {/* Animated geometric BasmaSoft emblem */}
            <motion.svg
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[var(--brand)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.rect
                x="2"
                y="2"
                width="9"
                height="9"
                rx="2"
                fill="currentColor"
                initial={{ opacity: 0, x: -4, y: -4 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
              />
              <motion.rect
                x="13"
                y="2"
                width="9"
                height="9"
                rx="2"
                fill="currentColor"
                fillOpacity="0.32"
                initial={{ opacity: 0, x: 4, y: -4 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.35, delay: 0.14 }}
              />
              <motion.rect
                x="2"
                y="13"
                width="9"
                height="9"
                rx="2"
                fill="currentColor"
                fillOpacity="0.6"
                initial={{ opacity: 0, x: -4, y: 4 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.35, delay: 0.22 }}
              />
              <motion.rect
                x="13"
                y="13"
                width="9"
                height="9"
                rx="2"
                stroke="currentColor"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
              />
            </motion.svg>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-center space-y-1"
            >
              <div dir="ltr" className="text-2xl font-bold tracking-tight">
                BasmaSoft
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                {t('من الفكرة إلى النظام', 'From Idea to Production System')}
              </div>
            </motion.div>

            <motion.div
              className="w-36 h-[2px] rounded-full bg-[var(--border-hairline)] overflow-hidden"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left bg-gradient-to-r from-[var(--brand)] to-[var(--accent)]"
              />
            </motion.div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 px-4 py-2 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            {t('تخطي', 'Skip')}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
