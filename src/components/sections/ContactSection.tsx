import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

interface ContactSectionProps {
  onOpenResume: () => void;
  onReplayIntro: () => void;
  onNotify?: (msg: string) => void;
}

export function ContactSection({
  onOpenResume,
  onReplayIntro,
  onNotify,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12"
    >
      <SectionHeader index="06" title="Contact" />

      <Reveal>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div className="max-w-md">
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Open to AI/ML, Data Science, and Software Engineering internships
              or collaborations. Fastest way to reach me is by email.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--text)] px-3.5 py-2 sm:py-1.5 text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email me</span>
              </motion.a>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 sm:py-1.5 text-xs font-medium text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    <span>Copy email</span>
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 sm:py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Resume</span>
              </motion.button>
            </div>
          </div>

          <div className="space-y-2 text-xs font-mono text-[var(--text-muted)]">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 hover:text-[var(--text)] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--text-faint)]" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href="tel:+919322326129"
              className="flex items-center gap-2 hover:text-[var(--text)] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--text-faint)]" />
              <span>{PROFILE.phone}</span>
            </a>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PROFILE.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors"
              >
                <span>YouTube</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-faint)]">
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName}
        </span>

        <div className="flex flex-wrap items-center gap-4">
          <span>
            {PROFILE.college} · press ⌘K / Ctrl+K
          </span>
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>replay intro</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
