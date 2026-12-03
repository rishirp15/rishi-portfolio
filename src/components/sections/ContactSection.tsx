import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, FileText, Mail, Phone, X } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/ContactButton';
import { LiveProjectButton } from '../ui/LiveProjectButton';
import { CREDENTIALS, PROFILE, PROJECTS } from '../../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-12"
    >
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 10vw, 130px)' }}
          >
            Let&apos;s Connect
          </h2>
        </FadeIn>

        <FadeIn delay={0.12} y={20}>
          <p className="mt-6 max-w-xl text-base sm:text-lg font-light text-[#D7E2EA]/80 leading-relaxed">
            Open to AI/ML, Data Science, and Software Engineering internships
            and impactful collaborations. Let&apos;s build something memorable.
          </p>
        </FadeIn>

        <FadeIn
          delay={0.2}
          y={20}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <ContactButton href={`mailto:${PROFILE.email}`} label="Email Me" />
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-3 sm:px-9 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Email</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 px-7 py-3 sm:px-9 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors duration-200 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Resume Summary</span>
          </button>
        </FadeIn>

        <FadeIn
          delay={0.28}
          y={20}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <LiveProjectButton href={PROFILE.linkedin} label="LinkedIn" />
          <LiveProjectButton href={PROFILE.github} label="GitHub" />
          <LiveProjectButton href={PROFILE.youtube} label="YouTube" />
        </FadeIn>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm uppercase tracking-wider text-[#BBCCD7]/70">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{PROFILE.email}</span>
          </a>
          <a
            href="tel:+919322326129"
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>{PROFILE.phone}</span>
          </a>
        </div>

        <div className="mt-16 w-full border-t border-[#D7E2EA]/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs uppercase tracking-widest text-[#BBCCD7]/50">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
          <span>
            {PROFILE.college} · {PROFILE.location}
          </span>
        </div>
      </div>

      {/* Resume Summary Modal */}
      <AnimatePresence>
        {resumeOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-9 text-[#D7E2EA]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#D7E2EA]/15 pb-5">
                <div>
                  <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm uppercase tracking-widest text-[#BBCCD7]/75">
                    {PROFILE.role} · {PROFILE.college} · {PROFILE.cgpa} CGPA
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  aria-label="Close resume summary"
                  className="w-10 h-10 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/60 mb-2">
                    Experience
                  </div>
                  {CREDENTIALS.experience.map((exp) => (
                    <div key={exp.company} className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121216] p-4">
                      <div className="flex flex-wrap justify-between gap-2 font-semibold text-white">
                        <span>{exp.role} — {exp.company}</span>
                        <span className="text-xs uppercase tracking-wider text-[#BBCCD7]/75">{exp.period}</span>
                      </div>
                      <ul className="mt-2 space-y-1 text-[#D7E2EA]/80 font-light list-disc pl-5">
                        {exp.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/60 mb-2">
                    Flagship Projects
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PROJECTS.map((p) => (
                      <div key={p.title} className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121216] p-4">
                        <div className="font-semibold text-white">{p.title}</div>
                        <div className="text-xs text-[#BBCCD7]/70 mt-0.5">{p.date}</div>
                        <p className="mt-2 text-xs font-light text-[#D7E2EA]/80">{p.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/60 mb-2">
                    Education & Top Honors
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121216] p-4 space-y-2">
                      {CREDENTIALS.education.map((edu) => (
                        <div key={edu.degree} className="flex justify-between gap-2 text-xs">
                          <span className="text-[#D7E2EA]">{edu.degree}</span>
                          <span className="font-semibold text-white shrink-0">{edu.score}</span>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121216] p-4 text-xs text-[#D7E2EA]/80 space-y-1">
                      {CREDENTIALS.achievements.slice(0, 5).map((ach) => (
                        <div key={ach}>• {ach}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </footer>
  );
}
