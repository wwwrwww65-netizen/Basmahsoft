import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

const COMMANDS = [
  {
    cmd: 'basmasoft build --module=erp-accounting --rbac=enforced',
    tag: 'ERP',
  },
  {
    cmd: 'mister-smart sync --pos-terminal --ledger=unified',
    tag: 'POS',
  },
  {
    cmd: 'cardbox deploy --portal=cardbox.basmasoft.com --ssl=tls1.3',
    tag: 'CARDBOX',
  },
  {
    cmd: 'basmasoft compile --target=android-client --api=secure',
    tag: 'ANDROID',
  },
];

/**
 * Live-typing developer command bar placed in the Hero to immediately signal
 * authentic software engineering craft (zero fake business metrics).
 */
export function HeroCodeTicker() {
  const [cmdIdx, setCmdIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const current = COMMANDS[cmdIdx].cmd;

    if (prefersReduced) {
      setCharCount(current.length);
      return;
    }

    let timeout: number;
    if (!deleting && charCount < current.length) {
      timeout = window.setTimeout(() => setCharCount((c) => c + 1), 34);
    } else if (!deleting && charCount === current.length) {
      timeout = window.setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && charCount > 0) {
      timeout = window.setTimeout(() => setCharCount((c) => c - 1), 16);
    } else {
      setDeleting(false);
      setCmdIdx((i) => (i + 1) % COMMANDS.length);
    }

    return () => window.clearTimeout(timeout);
  }, [cmdIdx, charCount, deleting]);

  const current = COMMANDS[cmdIdx];
  const visibleText = current.cmd.slice(0, charCount);

  return (
    <div
      dir="ltr"
      className="rounded-xl border border-[var(--glass-border)] bg-[#080F20]/92 dark:bg-[#070D1D]/95 text-slate-100 px-4 py-3 shadow-lg shadow-slate-900/15 dark:shadow-black/50 backdrop-blur-md flex items-center gap-3 max-w-xl"
    >
      <div className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center shrink-0">
        <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1 font-mono-tabular text-xs sm:text-[13px] truncate">
        <span className="text-teal-400 me-2 select-none">$</span>
        <span className="text-sky-100">{visibleText}</span>
        <span
          aria-hidden="true"
          className="inline-block w-2 h-3.5 align-middle ms-0.5 bg-teal-400 animate-pulse"
        />
      </div>
      <span className="font-mono-tabular text-[10px] font-bold tracking-wider text-teal-300 border-s border-slate-700 ps-3 shrink-0">
        {current.tag}
      </span>
    </div>
  );
}
