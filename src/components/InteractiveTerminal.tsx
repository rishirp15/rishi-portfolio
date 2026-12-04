import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import {
  CREDENTIALS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS_MATRIX,
} from '../data/portfolio';
import { REVEAL_EASE } from './ui/Reveal';

interface TerminalLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

interface InteractiveTerminalProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onToggleTheme: (mode?: 'dark' | 'light') => void;
}

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'ls projects',
  'cat sarvboli',
  'experience',
  'skills ml',
];

const ALL_COMMANDS = [
  'help',
  'whoami',
  'experience',
  'ls projects',
  'cat sarvboli',
  'cat querymind',
  'cat mahacrop',
  'skills',
  'education',
  'open github',
  'open linkedin',
  'open youtube',
  'open resume',
  'goto labs',
  'goto projects',
  'goto stack',
  'theme dark',
  'theme light',
  'clear',
  'exit',
];

export function InteractiveTerminal({
  open,
  onClose,
  onOpenResume,
  onToggleTheme,
}: InteractiveTerminalProps) {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      kind: 'accent',
      text: `rishi-shell v1.0 · type "help" or click a command below`,
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextIdRef = useRef(2);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, open]);

  const appendLines = (items: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...items.map((item) => ({ ...item, id: nextIdRef.current++ })),
    ]);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    appendLines([{ kind: 'cmd', text: `$ ${cmd}` }]);

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(' ');

    if (base === 'clear') {
      setLines([]);
      return;
    }

    if (base === 'exit' || base === 'quit') {
      onClose();
      return;
    }

    if (base === 'help') {
      appendLines([
        { kind: 'accent', text: 'Available commands:' },
        { kind: 'out', text: '  whoami              -> bio, college & status' },
        { kind: 'out', text: '  experience          -> internship history' },
        { kind: 'out', text: '  ls projects         -> list featured projects' },
        { kind: 'out', text: '  cat <project>       -> inspect sarvboli | querymind | mahacrop' },
        { kind: 'out', text: '  skills [filter]     -> list technical stack' },
        { kind: 'out', text: '  education           -> academic record' },
        { kind: 'out', text: '  goto <section>      -> scroll to experience|projects|labs|stack|youtube|contact' },
        { kind: 'out', text: '  open <target>       -> github | linkedin | youtube | resume' },
        { kind: 'out', text: '  theme <dark|light>  -> switch color mode' },
        { kind: 'out', text: '  clear / exit        -> clear output or close terminal' },
      ]);
      return;
    }

    if (base === 'whoami') {
      appendLines([
        { kind: 'accent', text: `${PROFILE.fullName} (${PROFILE.handle})` },
        { kind: 'out', text: `Role    : ${PROFILE.role}` },
        { kind: 'out', text: `College : ${PROFILE.college} (${PROFILE.cgpa} CGPA)` },
        { kind: 'out', text: `Location: ${PROFILE.location}` },
        { kind: 'out', text: `Email   : ${PROFILE.email}` },
      ]);
      return;
    }

    if (base === 'experience') {
      EXPERIENCE.forEach((e) => {
        appendLines([
          { kind: 'accent', text: `${e.role} @ ${e.company} (${e.period})` },
          ...e.points.map((p) => ({ kind: 'out' as const, text: `  - ${p}` })),
        ]);
      });
      return;
    }

    if (base === 'ls' || (base === 'projects' && !arg)) {
      appendLines([
        { kind: 'accent', text: 'Featured Projects:' },
        ...PROJECTS.map((p) => ({
          kind: 'out' as const,
          text: `  ${p.id.padEnd(15)} [${p.domain}]  ${p.metrics.join(' · ')}`,
        })),
        { kind: 'out', text: 'Tip: run "cat sarvboli" to inspect details.' },
      ]);
      return;
    }

    if (base === 'cat') {
      const match = PROJECTS.find(
        (p) => p.id.includes(arg) || p.title.toLowerCase().includes(arg)
      );
      if (!match || !arg) {
        appendLines([
          { kind: 'error', text: `cat: specify sarvboli, querymind, or mahacrop` },
        ]);
        return;
      }
      appendLines([
        { kind: 'accent', text: `${match.title} (${match.date}) — ${match.domain}` },
        { kind: 'out', text: match.summary },
        ...match.highlights.map((h) => ({ kind: 'out' as const, text: `  * ${h}` })),
        { kind: 'out', text: `Stack: ${match.stack.join(', ')}` },
        { kind: 'out', text: `Repo : ${match.repoUrl}` },
      ]);
      return;
    }

    if (base === 'skills') {
      const filtered = arg
        ? SKILLS_MATRIX.filter(
            (g) =>
              g.category.toLowerCase().includes(arg) ||
              g.items.some((i) => i.toLowerCase().includes(arg))
          )
        : SKILLS_MATRIX;
      if (filtered.length === 0) {
        appendLines([{ kind: 'error', text: `No skills matching "${arg}"` }]);
        return;
      }
      appendLines(
        filtered.map((g) => ({
          kind: 'out' as const,
          text: `${g.category.padEnd(13)}: ${g.items.join(', ')}`,
        }))
      );
      return;
    }

    if (base === 'education') {
      appendLines(
        CREDENTIALS.education.map((edu) => ({
          kind: 'out' as const,
          text: `${edu.score.padEnd(10)} | ${edu.degree} — ${edu.school}`,
        }))
      );
      return;
    }

    if (base === 'goto') {
      const target = document.getElementById(arg);
      if (!target) {
        appendLines([{ kind: 'error', text: `Unknown section "${arg}"` }]);
        return;
      }
      target.scrollIntoView({ behavior: 'smooth' });
      appendLines([{ kind: 'accent', text: `Scrolled to #${arg}` }]);
      return;
    }

    if (base === 'open') {
      if (arg === 'resume') {
        onClose();
        onOpenResume();
        return;
      }
      const urls: Record<string, string> = {
        github: PROFILE.github,
        linkedin: PROFILE.linkedin,
        youtube: PROFILE.youtube,
      };
      if (urls[arg]) {
        window.open(urls[arg], '_blank', 'noopener,noreferrer');
        appendLines([{ kind: 'accent', text: `Opened ${arg}` }]);
      } else {
        appendLines([
          { kind: 'error', text: `Unknown target "${arg}". Try github|linkedin|youtube|resume` },
        ]);
      }
      return;
    }

    if (base === 'theme') {
      if (arg === 'dark' || arg === 'light') {
        onToggleTheme(arg);
        appendLines([{ kind: 'accent', text: `Theme set to ${arg}` }]);
      } else {
        onToggleTheme();
        appendLines([{ kind: 'accent', text: 'Toggled theme' }]);
      }
      return;
    }

    appendLines([
      { kind: 'error', text: `command not found: ${cmd}. Type "help" for commands.` },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
      setInput('');
    } else if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!history.length) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const hit = ALL_COMMANDS.find((c) => c.startsWith(q));
      if (hit) setInput(hit);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.24, ease: REVEAL_EASE }}
          className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-2xl max-h-[75dvh] flex flex-col rounded-xl border border-[var(--border-strong)] bg-[var(--surface)]/95 backdrop-blur-md shadow-2xl overflow-hidden"
          role="dialog"
          aria-label="Interactive portfolio terminal"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--text)]">
              <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>rishi@vit-mumbai:~</span>
              <span className="hidden sm:inline text-[var(--text-faint)]">
                (Tab autocomplete · ↑↓ history)
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="inline-flex h-6 w-6 items-center justify-center rounded border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick command chips */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-[var(--border)] px-3.5 py-2 shrink-0">
            {QUICK_COMMANDS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => runCommand(c)}
                className="shrink-0 rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer"
              >
                {c}
              </button>
            ))}
          </div>

          {/* Output */}
          <div
            ref={scrollRef}
            onClick={() => inputRef.current?.focus()}
            className="h-48 sm:h-60 overflow-y-auto px-4 py-3 font-mono text-xs space-y-1 cursor-text"
          >
            {lines.map((line) => (
              <div
                key={line.id}
                className={`whitespace-pre-wrap break-words ${
                  line.kind === 'cmd'
                    ? 'text-[var(--text)] font-medium pt-1'
                    : line.kind === 'accent'
                      ? 'text-[var(--accent)]'
                      : line.kind === 'error'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-[var(--text-muted)]'
                }`}
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* Prompt */}
          <div className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 font-mono text-xs shrink-0">
            <span className="text-[var(--accent)]">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='type a command (e.g. "help", "cat sarvboli")...'
              className="w-full bg-transparent text-base sm:text-xs text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
