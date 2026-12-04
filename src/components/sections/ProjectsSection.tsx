import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, GitBranch, Play } from 'lucide-react';
import {
  PROJECTS,
  SECONDARY_WORK,
  type ProjectDomain,
} from '../../data/portfolio';
import { REVEAL_EASE, Reveal, RevealItem, RevealStagger } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

type Filter = 'All' | ProjectDomain;
const FILTERS: Filter[] = ['All', 'AI / LLM', 'ML / Data'];

function PipelineViewer({ steps }: { steps: string[] }) {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 620);
    return () => window.clearInterval(id);
  }, [playing, steps.length]);

  const handleRun = () => {
    setActiveStep(0);
    setPlaying(true);
  };

  const progressRatio =
    steps.length > 1 ? activeStep / (steps.length - 1) : 1;

  return (
    <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--text-faint)]">
          System Flow (click step or run)
        </span>
        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={handleRun}
          className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text)] hover:border-[var(--accent)] transition-colors cursor-pointer"
        >
          <Play
            className={`h-2.5 w-2.5 text-[var(--accent)] ${
              playing ? 'animate-pulse' : ''
            }`}
          />
          <span>{playing ? 'Running...' : 'Run flow'}</span>
        </motion.button>
      </div>

      <div className="relative pl-4">
        {/* Vertical progress track */}
        <div
          aria-hidden="true"
          className="absolute left-1.5 top-2.5 bottom-2.5 w-px bg-[var(--border)]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ scaleY: progressRatio }}
          transition={{ duration: 0.3, ease: REVEAL_EASE }}
          className="absolute left-1.5 top-2.5 bottom-2.5 w-px origin-top bg-[var(--accent)]"
        />

        <ol className="space-y-1.5 font-mono text-xs">
          {steps.map((step, sIdx) => {
            const isCurrent = sIdx === activeStep;
            const isDone = sIdx < activeStep;
            return (
              <motion.li
                key={step}
                onClick={() => {
                  setPlaying(false);
                  setActiveStep(sIdx);
                }}
                animate={{ x: isCurrent ? 3 : 0 }}
                transition={{ duration: 0.2 }}
                className={`relative flex items-start gap-2.5 rounded-md px-2.5 py-1.5 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[var(--surface)] border border-[var(--accent)]/50 text-[var(--text)] shadow-sm'
                    : isDone
                      ? 'text-[var(--text-muted)] border border-transparent'
                      : 'text-[var(--text-faint)] border border-transparent hover:text-[var(--text-muted)]'
                }`}
              >
                <span
                  className={`absolute -left-[13px] top-2.5 h-2 w-2 rounded-full border transition-colors ${
                    isCurrent
                      ? 'border-[var(--accent)] bg-[var(--accent)] ring-2 ring-[var(--accent-soft)]'
                      : isDone
                        ? 'border-[var(--accent)] bg-[var(--surface)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                  }`}
                />
                <span
                  className={`shrink-0 ${
                    isCurrent || isDone ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'
                  }`}
                >
                  0{sIdx + 1}
                </span>
                <span>{step}</span>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>('All');
  const [expandedId, setExpandedId] = useState<string | null>('sarvboli');

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.domain === filter);

  const togglePipeline = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]"
    >
      <SectionHeader
        index="02"
        title="Selected Projects"
        right={
          <div className="relative inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative z-10 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--bg)] font-medium'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-md bg-[var(--text)]"
                    />
                  )}
                  {f}
                </button>
              );
            })}
          </div>
        }
      />

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.985 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: REVEAL_EASE,
                }}
              >
                <SpotlightCard className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 transition-all hover:border-[var(--border-strong)] hover:-translate-y-0.5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2.5 font-mono text-[11px] text-[var(--text-faint)]">
                        <span>{project.domain}</span>
                        <span>·</span>
                        <span>{project.date}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-semibold text-[var(--text)]">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => togglePipeline(project.id)}
                        aria-expanded={isExpanded}
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 sm:py-1 font-mono text-[11px] transition-colors cursor-pointer ${
                          isExpanded
                            ? 'border-[var(--accent)]/60 bg-[var(--accent-soft)] text-[var(--text)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <GitBranch className="h-3 w-3" />
                        <span>Pipeline</span>
                        <ChevronDown
                          className={`h-3 w-3 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </motion.button>

                      <motion.a
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.96 }}
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1.5 sm:py-1 font-mono text-xs text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
                      >
                        <span>{project.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--text)]" />
                      </motion.a>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>

                  <ul className="mt-3.5 space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-muted)] list-disc pl-4">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: REVEAL_EASE }}
                        className="overflow-hidden"
                      >
                        <PipelineViewer steps={project.pipeline} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ y: -1 }}
                          className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 font-mono text-[11px] text-[var(--accent-secondary)]">
                      {project.metrics.map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Research, Writing & Other Engineering */}
      <Reveal delay={0.08} className="mt-10">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[var(--text-faint)] mb-4">
          Research, Writing &amp; Other Builds
        </h3>

        <RevealStagger className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
          {SECONDARY_WORK.map((item) => (
            <RevealItem key={item.title}>
              <div className="group border-l-2 border-l-transparent hover:border-l-[var(--accent)] p-4 sm:px-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 transition-all hover:bg-[var(--bg-subtle)]/60">
                <div className="max-w-2xl">
                  <div className="font-mono text-[11px] text-[var(--text-faint)]">
                    {item.tag}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-semibold text-[var(--text)]">
                      {item.title}
                    </h4>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-mono text-[11px] text-[var(--accent)] hover:underline"
                      >
                        <span>repo</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>

                <div className="flex flex-wrap sm:justify-end gap-1.5 shrink-0 sm:max-w-[220px]">
                  {item.metrics.map((m) => (
                    <span
                      key={m}
                      className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </Reveal>
    </section>
  );
}
