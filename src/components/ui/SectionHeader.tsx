import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { REVEAL_EASE } from './Reveal';

interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
}

export function SectionHeader({
  index,
  title,
  subtitle,
  right,
}: SectionHeaderProps) {
  return (
    <div className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: REVEAL_EASE }}
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
            <span className="text-[var(--accent)]">{index}</span>
            <span className="text-[var(--text-faint)]">/</span>
            <h2 className="text-[var(--text-muted)] font-medium">{title}</h2>
          </div>
          {subtitle && (
            <p className="mt-1 text-sm text-[var(--text-muted)]">{subtitle}</p>
          )}
        </motion.div>

        {right && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: REVEAL_EASE }}
          >
            {right}
          </motion.div>
        )}
      </div>

      {/* Animated hairline rule that draws across on scroll */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.08, ease: REVEAL_EASE }}
        className="mt-3 h-px w-full origin-left bg-gradient-to-r from-[var(--accent)]/40 via-[var(--border)] to-transparent"
      />
    </div>
  );
}
