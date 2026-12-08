import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Animated software interface frames for CardBox & Mister Smart cards
 * (Illustrative structural previews, zero fake client metrics).
 */
export function ProductVisualFrame({
  demoType,
  domain,
}: {
  demoType: 'cardbox' | 'mister-smart' | 'generic';
  domain: string;
}) {
  const { t } = useLanguage();
  const cleanHost = domain.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="rounded-xl border border-[var(--glass-border)] bg-white/60 dark:bg-[var(--bg-canvas)]/80 backdrop-blur-md overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:shadow-inner">
      {/* Window Chrome */}
      <div className="px-3.5 py-2 border-b border-[var(--glass-border)] bg-blue-50/70 dark:bg-[var(--bg-elevated)]/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-[var(--border-hairline)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--border-hairline)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--border-hairline)]" />
        </div>
        <span dir="ltr" className="font-mono-tabular text-[11px] text-[var(--text-secondary)] truncate">
          {cleanHost}
        </span>
        <span className="text-[10px] text-[var(--text-secondary)]">
          {t('معاينة', 'Preview')}
        </span>
      </div>

      {/* Animated Structural Preview */}
      <div className="p-4 bg-arch-grid">
        {demoType === 'cardbox' ? (
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { code: 'NET-A', ar: 'فئة كروت 01', en: 'Card Tier 01' },
              { code: 'NET-B', ar: 'فئة كروت 02', en: 'Card Tier 02' },
              { code: 'NET-C', ar: 'فئة كروت 03', en: 'Card Tier 03' },
            ].map((card, i) => (
              <motion.div
                key={card.code}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.4, delay: i * 0.45, repeat: Infinity, ease: 'easeInOut' }}
                className="p-3 rounded-lg border border-[var(--glass-border)] bg-white/88 dark:bg-[var(--bg-surface)] shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span dir="ltr" className="font-mono-tabular text-[10px] font-semibold text-[var(--brand)]">
                    {card.code}
                  </span>
                  <span className="w-4 h-1.5 rounded-full bg-[var(--accent)]/50" />
                </div>
                <div className="text-[11px] font-semibold text-[var(--text-primary)] truncate">
                  {t(card.ar, card.en)}
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0.35 }}
                    animate={{ scaleX: [0.35, 0.85, 0.55] }}
                    transition={{ duration: 4.5, delay: i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-full origin-left bg-[var(--brand)]/75"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        ) : demoType === 'mister-smart' ? (
          <div className="grid grid-cols-12 gap-2.5 items-stretch">
            <div className="col-span-7 p-3 rounded-lg border border-[var(--glass-border)] bg-white/88 dark:bg-[var(--bg-surface)] shadow-xs space-y-2">
              <div className="text-[10px] font-semibold text-[var(--brand)]">
                {t('نقطة البيع والكاشير — POS', 'Cashier & POS Workspace')}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {['01', '02', '03', '04'].map((n, i) => (
                  <motion.div
                    key={n}
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.8, delay: i * 0.35, repeat: Infinity }}
                    className="h-7 rounded-md bg-[var(--bg-elevated)] px-2 flex items-center justify-between text-[10px] font-mono-tabular text-[var(--text-secondary)]"
                  >
                    <span>SKU-{n}</span>
                    <span className="w-2.5 h-1.5 rounded bg-[var(--brand)]/50" />
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="col-span-5 p-3 rounded-lg border border-[var(--glass-border)] bg-white/88 dark:bg-[var(--bg-surface)] shadow-xs flex flex-col justify-between">
              <div className="text-[10px] font-semibold text-[var(--accent)]">
                {t('المؤشر المحاسبي', 'Ledger Flow')}
              </div>
              <div className="flex items-end gap-1.5 h-12 pt-2">
                {[42, 68, 54, 88, 72].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [0.72, 1, 0.8] }}
                    transition={{ duration: 3.2, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ height: `${h}%` }}
                    className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-[var(--brand)] to-[var(--accent)] opacity-85"
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-20 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex items-center justify-center text-xs text-[var(--text-secondary)]">
            {t('منصة رقمية متكاملة', 'Integrated Digital Platform')}
          </div>
        )}
      </div>
    </div>
  );
}
