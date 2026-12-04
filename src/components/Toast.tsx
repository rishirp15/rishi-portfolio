import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { REVEAL_EASE } from './ui/Reveal';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.22, ease: REVEAL_EASE }}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-5 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur-md px-3.5 py-1.5 font-mono text-xs text-[var(--text)] shadow-xl"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-secondary)] shrink-0" />
          <span className="whitespace-nowrap">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
