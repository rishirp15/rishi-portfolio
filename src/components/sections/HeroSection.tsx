import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { Check, Copy, FileText, Github, Linkedin, Mail, Terminal, Youtube } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { MagneticPull } from '../ui/MagneticPull';
import { REVEAL_EASE } from '../ui/Reveal';

interface HeroSectionProps {
  ready: boolean;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onNotify?: (msg: string) => void;
}

const ROLES = [
  'AI/ML Engineer',
  'RAG & LLM Systems Builder',
  'Data Science & Analytics',
  'Creator @ Learn with Rishi',
];

function getMumbaiTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function HeroSection({
  ready,
  onOpenResume,
  onOpenTerminal,
  onNotify,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [istTime, setIstTime] = useState(getMumbaiTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getMumbaiTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  // Scroll-linked subtle parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);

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
      onNotify?.('Email copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      className="pt-8 sm:pt-14 pb-10 sm:pb-12 border-b border-[var(--border)]"
    >
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="max-w-2xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.4, delay: 0.05, ease: REVEAL_EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] sm:text-xs text-[var(--text-muted)] mb-5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
          <span>
            {PROFILE.location}
            {istTime ? ` · ${istTime} IST` : ''} · Open to AI/ML &amp; SWE internships
          </span>
        </motion.div>

        {/* Clean circular avatar + identity header (consistent on mobile & desktop) */}
        <div className="flex items-center gap-4 sm:gap-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.45, delay: 0.1, ease: REVEAL_EASE }}
            whileHover={{ scale: 1.04 }}
            className="group relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full ring-1 ring-[var(--border-strong)] ring-offset-2 ring-offset-[var(--bg)] bg-[var(--bg-subtle)] overflow-hidden transition-shadow hover:ring-[var(--accent)]/70"
          >
            <img
              src="/rishi-portrait.jpg"
              alt="Rishi Phadale"
              className="h-full w-full object-cover object-[50%_17%] scale-[1.42] origin-[50%_18%] dark:brightness-[0.94] dark:contrast-[1.04] transition-transform duration-300 group-hover:scale-[1.48]"
              draggable={false}
            />
          </motion.div>

          <div className="min-w-0">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.45, delay: 0.12, ease: REVEAL_EASE }}
              className="text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--text)] flex flex-wrap gap-x-2"
            >
              {PROFILE.fullName.split(' ').map((word, wIdx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 10 }}
                  animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12 + wIdx * 0.08,
                    ease: REVEAL_EASE,
                  }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.45, delay: 0.18, ease: REVEAL_EASE }}
              className="mt-1 sm:mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs sm:text-sm text-[var(--text-muted)]"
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
              <span className="hidden sm:inline text-[var(--text-faint)]">·</span>
              <span className="text-[11px] sm:text-sm">{PROFILE.college}</span>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.48, delay: 0.24, ease: REVEAL_EASE }}
          className="mt-5 space-y-3 text-[15px] leading-relaxed text-[var(--text-muted)]"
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
          <MagneticPull strength={0.14}>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--text)] px-3.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </motion.a>
          </MagneticPull>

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

          <MagneticPull strength={0.14}>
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
          </MagneticPull>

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

        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-faint)]"
        >
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Terminal className="h-3 w-3 text-[var(--accent)]" />
            <span>open shell (try &quot;cat sarvboli&quot;)</span>
          </button>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">press ? for shortcuts</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
