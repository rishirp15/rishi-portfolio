import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCE } from '../../data/portfolio';
import { REVEAL_EASE, RevealItem, RevealStagger } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.55'],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  return (
    <section
      id="experience"
      className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]"
    >
      <SectionHeader index="01" title="Experience" />

      <div ref={containerRef} className="relative pl-5 sm:pl-6">
        {/* Static track + scroll-driven animated spine */}
        <div
          aria-hidden="true"
          className="absolute left-1.5 top-2 bottom-2 w-px bg-[var(--border)]"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScale }}
          className="absolute left-1.5 top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[var(--accent)] to-[var(--accent-secondary)]"
        />

        <RevealStagger className="space-y-6">
          {EXPERIENCE.map((item) => (
            <RevealItem key={item.company} className="relative">
              {/* Timeline node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="absolute -left-[22px] sm:-left-[26px] top-6 flex h-3 w-3 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </motion.span>

              <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 transition-all hover:border-[var(--border-strong)] hover:-translate-y-0.5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                  <div className="sm:col-span-4">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
                      <span>{item.period}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[var(--text)]">
                      {item.role}
                    </h3>
                    <div className="text-sm text-[var(--text-muted)]">
                      {item.company}
                    </div>
                  </div>

                  <div className="sm:col-span-8">
                    <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-muted)] list-disc pl-4">
                      {item.points.map((pt, pIdx) => (
                        <motion.li
                          key={pt}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.1 + pIdx * 0.08,
                            ease: REVEAL_EASE,
                          }}
                        >
                          {pt}
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ y: -2 }}
                          className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
