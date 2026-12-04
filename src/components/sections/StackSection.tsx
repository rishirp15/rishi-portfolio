import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CREDENTIALS,
  EXPERIENCE,
  PROJECTS,
  SKILLS_MATRIX,
} from '../../data/portfolio';
import { REVEAL_EASE, Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

type CredTab = 'education' | 'certifications' | 'achievements';

export function StackSection() {
  const [tab, setTab] = useState<CredTab>('education');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const skillMatches = useMemo(() => {
    if (!selectedSkill) return [];
    const q = selectedSkill.toLowerCase();
    const matches: string[] = [];

    EXPERIENCE.forEach((exp) => {
      if (
        exp.stack.some((s) => s.toLowerCase().includes(q)) ||
        exp.points.some((p) => p.toLowerCase().includes(q))
      ) {
        matches.push(exp.company);
      }
    });

    PROJECTS.forEach((proj) => {
      if (
        proj.stack.some((s) => s.toLowerCase().includes(q)) ||
        proj.summary.toLowerCase().includes(q) ||
        proj.highlights.some((h) => h.toLowerCase().includes(q))
      ) {
        matches.push(proj.title);
      }
    });

    return matches;
  }, [selectedSkill]);

  return (
    <section
      id="stack"
      className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]"
    >
      <SectionHeader
        index="04"
        title="Technical Stack"
        right={
          <span className="font-mono text-[11px] text-[var(--text-faint)]">
            {selectedSkill ? (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-[var(--accent)] hover:underline cursor-pointer"
              >
                clear ({selectedSkill})
              </button>
            ) : (
              'click any skill to inspect usage'
            )}
          </span>
        }
      />

      <Reveal delay={0.05}>
        <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)]">
          {SKILLS_MATRIX.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 p-4 sm:px-5 items-baseline"
            >
              <div className="sm:col-span-3 font-mono text-xs font-medium text-[var(--text-muted)]">
                {group.category}
              </div>
              <div className="sm:col-span-9 flex flex-wrap gap-1.5">
                {group.items.map((skill) => {
                  const isSelected = selectedSkill === skill;
                  const dimmed = selectedSkill !== null && !isSelected;
                  return (
                    <motion.button
                      key={skill}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        setSelectedSkill((prev) => (prev === skill ? null : skill))
                      }
                      className={`rounded border px-2.5 py-0.5 font-mono text-xs transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
                          : dimmed
                            ? 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-faint)] opacity-45'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {skill}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </SpotlightCard>

        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -4 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -4 }}
              transition={{ duration: 0.22, ease: REVEAL_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-3 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 font-mono text-xs text-[var(--text)] flex flex-wrap items-center justify-between gap-2">
                <span>
                  <span className="text-[var(--accent)]">{selectedSkill}</span>{' '}
                  {skillMatches.length > 0
                    ? `used in: ${skillMatches.join(' · ')}`
                    : 'part of core engineering toolkit'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('projects')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="text-[var(--accent)] hover:underline cursor-pointer"
                >
                  view projects ↑
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>

      {/* Education, Certifications & Honors */}
      <Reveal delay={0.08} className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)]">
            Background &amp; Credentials
          </h3>

          <div className="relative flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
            {(
              [
                { key: 'education', label: 'Education' },
                { key: 'certifications', label: 'Certifications' },
                { key: 'achievements', label: 'Honors' },
              ] as const
            ).map((item) => {
              const active = tab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`relative z-10 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--bg)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cred-tab-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-md bg-[var(--text)]"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 overflow-hidden">
          <AnimatePresence mode="wait">
            {tab === 'education' && (
              <motion.div
                key="education"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="divide-y divide-[var(--border)]"
              >
                {CREDENTIALS.education.map((edu, idx) => (
                  <motion.div
                    key={edu.degree}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.05 }}
                    className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--text)]">
                        {edu.degree}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">
                        {edu.school} · {edu.period}
                      </div>
                    </div>
                    <span className="self-start sm:self-center font-mono text-xs font-medium text-[var(--accent-secondary)]">
                      {edu.score}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {tab === 'certifications' && (
              <motion.div
                key="certifications"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {CREDENTIALS.certifications.map((cert, idx) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: idx * 0.04 }}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 transition-all hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--text-faint)]">
                      <span>{cert.issuer}</span>
                      <span>{cert.date}</span>
                    </div>
                    <div className="mt-1 text-sm font-medium text-[var(--text)]">
                      {cert.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {cert.detail}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {tab === 'achievements' && (
              <motion.ul
                key="achievements"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: REVEAL_EASE }}
                className="space-y-2 text-sm text-[var(--text-muted)]"
              >
                {CREDENTIALS.achievements.map((ach, i) => (
                  <motion.li
                    key={ach}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.04 }}
                    className="flex items-baseline gap-3"
                  >
                    <span className="font-mono text-xs text-[var(--accent)]">
                      0{i + 1}
                    </span>
                    <span className="text-[var(--text)]">{ach}</span>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </SpotlightCard>
      </Reveal>
    </section>
  );
}
