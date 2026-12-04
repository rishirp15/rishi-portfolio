import { motion } from 'framer-motion';
import { EXPERIENCE } from '../../data/portfolio';
import { Reveal, RevealItem, RevealStagger } from '../ui/Reveal';
import { SpotlightCard } from '../ui/SpotlightCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]">
      <Reveal>
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)] mb-6">
          Experience
        </h2>
      </Reveal>

      <RevealStagger className="space-y-6">
        {EXPERIENCE.map((item) => (
          <RevealItem key={item.company}>
            <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 transition-colors hover:border-[var(--border-strong)]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                <div className="sm:col-span-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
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
                    {item.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{ y: -1 }}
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
    </section>
  );
}
