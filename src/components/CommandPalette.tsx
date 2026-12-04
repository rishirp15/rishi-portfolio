import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  RotateCcw,
  Search,
  Sun,
  Terminal,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

interface CommandAction {
  id: string;
  group: 'Navigate' | 'Actions' | 'Links';
  label: string;
  hint?: string;
  icon: 'hash' | 'file' | 'copy' | 'theme' | 'project' | 'link' | 'term' | 'replay';
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  dark: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onReplayIntro: () => void;
}

export function CommandPalette({
  open,
  dark,
  onClose,
  onToggleTheme,
  onOpenResume,
  onOpenTerminal,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const jumpTo = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        id: 'act-terminal',
        group: 'Actions',
        label: 'Open Interactive Terminal',
        hint: 'Ctrl + `',
        icon: 'term',
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume Summary',
        hint: 'modal',
        icon: 'file',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email Copied!' : 'Copy Email Address',
        hint: PROFILE.email,
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 650);
          } catch {
            window.location.href = `mailto:${PROFILE.email}`;
            onClose();
          }
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: dark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'theme',
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-replay',
        group: 'Actions',
        label: 'Replay Boot Intro',
        hint: 'loader',
        icon: 'replay',
        run: () => {
          onClose();
          onReplayIntro();
        },
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Experience',
        hint: '#experience',
        icon: 'hash',
        run: () => jumpTo('experience'),
      },
      {
        id: 'nav-proj',
        group: 'Navigate',
        label: 'Selected Projects',
        hint: '#projects',
        icon: 'hash',
        run: () => jumpTo('projects'),
      },
      {
        id: 'nav-labs',
        group: 'Navigate',
        label: 'Interactive AI Labs',
        hint: '#labs',
        icon: 'hash',
        run: () => jumpTo('labs'),
      },
      {
        id: 'nav-stack',
        group: 'Navigate',
        label: 'Technical Stack & Credentials',
        hint: '#stack',
        icon: 'hash',
        run: () => jumpTo('stack'),
      },
      {
        id: 'nav-yt',
        group: 'Navigate',
        label: 'YouTube — Learn with Rishi',
        hint: '#youtube',
        icon: 'hash',
        run: () => jumpTo('youtube'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact',
        hint: '#contact',
        icon: 'hash',
        run: () => jumpTo('contact'),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Links' as const,
        label: `Open ${p.title}`,
        hint: p.domain,
        icon: 'project' as const,
        run: () => {
          window.open(p.repoUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      })),
      {
        id: 'link-gh',
        group: 'Links',
        label: 'GitHub Profile',
        hint: '@rishirp15',
        icon: 'link',
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-li',
        group: 'Links',
        label: 'LinkedIn Profile',
        hint: 'Rishi Phadale',
        icon: 'link',
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [
    copiedEmail,
    dark,
    onClose,
    onOpenResume,
    onOpenTerminal,
    onReplayIntro,
    onToggleTheme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIdx]);

  const renderIcon = (icon: CommandAction['icon']) => {
    switch (icon) {
      case 'hash':
        return <Hash className="h-3.5 w-3.5" />;
      case 'file':
        return <FileText className="h-3.5 w-3.5" />;
      case 'term':
        return <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />;
      case 'replay':
        return <RotateCcw className="h-3.5 w-3.5" />;
      case 'copy':
        return copiedEmail ? (
          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        );
      case 'theme':
        return dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />;
      case 'project':
        return <FolderGit2 className="h-3.5 w-3.5" />;
      case 'link':
        return <ArrowUpRight className="h-3.5 w-3.5" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[8vh] sm:pt-[14vh] px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-3.5 py-3">
              <Search className="h-4 w-4 text-[var(--text-faint)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open terminal, run action..."
                className="w-full bg-transparent text-base sm:text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-faint)]">
                esc
              </kbd>
            </div>

            <div className="max-h-72 overflow-y-auto p-1.5">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-[var(--text-faint)]">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--bg-subtle)] text-[var(--text)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-[var(--text-faint)]">
                          {renderIcon(item.icon)}
                        </span>
                        <span className="font-medium">{item.label}</span>
                      </span>
                      {item.hint && (
                        <span className="font-mono text-[10.5px] text-[var(--text-faint)] truncate max-w-[180px]">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2 font-mono text-[10.5px] text-[var(--text-faint)]">
              <span>↑↓ navigate · ↵ select · Ctrl+` terminal</span>
              <span>~/rishi-phadale</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
