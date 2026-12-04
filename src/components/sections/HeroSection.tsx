import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Check, Copy, FileText, Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { REVEAL_EASE } from '../ui/Reveal';

interface HeroSectionProps {
  ready: boolean;
  onOpenResume: () => void;
}

const ROLES = [
  'AI/ML Engineer',
  'RAG & LLM Systems Builder',
  'Data Science & Analytics',
  'Creator @ Learn with Rishi',
];

export function HeroSection({ ready, onOpenResume }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);

  // Scroll-linked subtle parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  // 3D spring tilt on portrait
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 260,
    damping: 22,
  });

  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [ready]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="pt-8 sm:pt-14 pb-10 sm:pb-12 border-b border-[var(--border)]"
    >
      <div className="flex flex-col-reverse sm:flex-row sm:items-start sm:justify-between gap-6 sm:gap-8">
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="flex-1 min-w-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.4, delay: 0.05, ease: REVEAL_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] sm:text-xs text-[var(--text-muted)] mb-3.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
            <span>{PROFILE.location} · Open to AI/ML &amp; SWE internships</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.45, delay: 0.12, ease: REVEAL_EASE }}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text)]"
          >
            {PROFILE.fullName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.45, delay: 0.18, ease: REVEAL_EASE }}
            className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm text-[var(--text-muted)]"
          >
            <button
              type="button"
              onClick={() => setRoleIdx((i) => (i + 1) % ROLES.length)}
              title="Click to cycle focus"
              className="relative inline-flex h-5 items-center overflow-hidden text-[var(--accent)] cursor-pointer"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIdx]}
                  initial={{ y: 12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -12, opacity: 0 }}
                  transition={{ duration: 0.25, ease: REVEAL_EASE }}
                >
                  {ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </button>
            <span className="text-[var(--text-faint)]">·</span>
            <span>{PROFILE.college}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.48, delay: 0.24, ease: REVEAL_EASE }}
            className="mt-5 max-w-xl space-y-3 text-[15px] leading-relaxed text-[var(--text-muted)]"
          >
            {PROFILE.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.48, delay: 0.3, ease: REVEAL_EASE }}
            className="mt-6 flex flex-wrap md:flex-nowrap items-center gap-2"
          >
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--text)] px-3.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </motion.a>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                  <span className="text-[var(--text)]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 sm:py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <span>Resume</span>
            </motion.button>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 sm:px-2.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Youtube className="h-3.5 w-3.5" />
              <span>YouTube</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* 3D Tilt Portrait with scroll parallax */}
        <motion.div
          style={{ y: photoY, perspective: 800 }}
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.55, delay: 0.16, ease: REVEAL_EASE }}
          className="shrink-0"
        >
          <motion.div
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="group w-36 h-44 sm:w-44 sm:h-52 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] shadow-lg transition-colors hover:border-[var(--accent)]/60"
          >
            <img
              src="/rishi-portrait.jpg"
              alt="Rishi Phadale"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              draggable={false}
            />
          </motion.div>
          <div className="mt-2 font-mono text-[11px] text-[var(--text-faint)] text-left sm:text-center">
            VIT Mumbai · {PROFILE.cgpa} CGPA
          </div>
        </motion.div>
      </div>
    </section>
  );
}
