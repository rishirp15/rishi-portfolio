import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS_MATRIX,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume summary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8 text-[var(--text)] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
                  {PROFILE.fullName}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                  {PROFILE.role} · {PROFILE.college} · {PROFILE.cgpa} CGPA
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-faint)]">
                  {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  aria-label="Print resume"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-6 text-sm">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)] mb-2">
                  Experience
                </h3>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.company}>
                    <div className="flex flex-wrap justify-between gap-2 font-medium text-[var(--text)]">
                      <span>
                        {exp.role} — {exp.company}
                      </span>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-[var(--text-muted)] list-disc pl-4">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)] mb-2">
                  Projects
                </h3>
                <div className="space-y-2.5">
                  {PROJECTS.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-3"
                    >
                      <div className="flex flex-wrap justify-between gap-2">
                        <span className="font-medium text-[var(--text)]">
                          {p.title}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--text-faint)]">
                          {p.date} · {p.metrics.join(' · ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {p.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)] mb-2">
                  Skills
                </h3>
                <div className="space-y-1 text-xs text-[var(--text-muted)]">
                  {SKILLS_MATRIX.map((group) => (
                    <div key={group.category}>
                      <span className="font-medium text-[var(--text)]">
                        {group.category}:
                      </span>{' '}
                      {group.items.join(', ')}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)] mb-2">
                    Education
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    {CREDENTIALS.education.map((edu) => (
                      <div key={edu.degree} className="flex justify-between gap-2">
                        <span className="text-[var(--text-muted)]">
                          {edu.degree}
                        </span>
                        <span className="font-mono font-medium text-[var(--text)] shrink-0">
                          {edu.score}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--text-faint)] mb-2">
                    Honors
                  </h3>
                  <ul className="space-y-1 text-xs text-[var(--text-muted)]">
                    {CREDENTIALS.achievements.slice(0, 4).map((ach) => (
                      <li key={ach}>· {ach}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
