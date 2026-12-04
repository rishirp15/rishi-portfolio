import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop({ hidden = false }: { hidden?: boolean }) {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setVisible(y > 320);
      setPercent(Math.min(100, Math.max(0, Math.round((y / max) * 100))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.92 }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 backdrop-blur-md px-3.5 py-1.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] shadow-lg transition-colors cursor-pointer"
        >
          <span className="tabular-nums text-[var(--accent)]">{percent}%</span>
          <span className="h-3 w-[1px] bg-[var(--border)]" />
          <ArrowUp className="h-3 w-3" />
          <span>top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
