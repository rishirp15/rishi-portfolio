import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const COMMAND = './rishi-phadale --portfolio';

const LOG_LINES = [
  { threshold: 18, tag: 'ok', text: 'vit-mumbai · b.tech cs · 9.91 cgpa' },
  { threshold: 48, tag: 'ok', text: 'models · muril (99.15%) · ensemble (99.32%)' },
  { threshold: 78, tag: 'ok', text: 'rag-eval · trinetrini quantum · chromadb' },
  { threshold: 98, tag: 'ok', text: 'ui ready · press ⌘k / ctrl+k anytime' },
];

interface IntroLoaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function IntroLoader({ visible, onComplete }: IntroLoaderProps) {
  const [typedCount, setTypedCount] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    setTypedCount(0);
    setProgress(0);

    const start = performance.now();
    const typeDuration = 580;
    const totalDuration = 1650;
    let rafId = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const typeRatio = Math.min(1, elapsed / typeDuration);
      setTypedCount(Math.floor(typeRatio * COMMAND.length));

      const raw = Math.min(1, elapsed / totalDuration);
      // Ease out cubic for smooth natural progress
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(Math.round(eased * 100));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(() => {
          onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            opacity: 0.9,
            transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={onComplete}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] px-6 select-none cursor-pointer border-b border-[var(--border)]"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-80" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-2xl"
          >
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
              </div>
              <span className="font-mono text-[11px] text-[var(--text-faint)]">
                zsh · boot
              </span>
            </div>

            {/* Typewriter command line */}
            <div className="font-mono text-xs sm:text-sm text-[var(--text)] flex items-center gap-2 mb-4">
              <span className="text-[var(--accent)]">$</span>
              <span>{COMMAND.slice(0, typedCount)}</span>
              <span className="inline-block h-4 w-[7px] bg-[var(--accent)] animate-pulse" />
            </div>

            {/* Progress bar + numeric counter */}
            <div className="flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] mb-1.5">
              <span>initializing workspace</span>
              <span className="tabular-nums text-[var(--text)] font-medium">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)] border border-[var(--border)] mb-4">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Staggered boot logs */}
            <div className="space-y-1.5 font-mono text-[11px]">
              {LOG_LINES.map((line) => {
                const shown = progress >= line.threshold;
                return (
                  <motion.div
                    key={line.text}
                    initial={false}
                    animate={{
                      opacity: shown ? 1 : 0.2,
                      x: shown ? 0 : -4,
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <span
                      className={
                        shown ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'
                      }
                    >
                      [{shown ? line.tag : '..'}]
                    </span>
                    <span className="text-[var(--text-muted)] truncate">
                      {line.text}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10px] text-[var(--text-faint)]">
              <span>click anywhere or press esc</span>
              <span>skip →</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
