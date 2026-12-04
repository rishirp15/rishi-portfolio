import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, HelpCircle, Moon, Sun, Terminal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'labs', label: 'AI Labs', href: '#labs' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'youtube', label: 'YouTube', href: '#youtube' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
  onToggleTerminal: () => void;
  onOpenShortcuts: () => void;
}

export function Navbar({
  dark,
  onToggleTheme,
  onOpenCommand,
  onToggleTerminal,
  onOpenShortcuts,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('');
  const [showMiniAvatar, setShowMiniAvatar] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActive = () => {
      setShowMiniAvatar(window.scrollY > 200);

      if (window.scrollY < 160) {
        setActiveId('');
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId('contact');
        return;
      }

      const triggerY = 180;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 sm:px-8 py-3">
        <a
          href="#"
          className="min-w-0 font-mono text-xs sm:text-sm font-medium tracking-tight text-[var(--text)] hover:opacity-75 transition-opacity flex items-center gap-2"
        >
          <AnimatePresence>
            {showMiniAvatar && (
              <motion.span
                initial={{ opacity: 0, scale: 0.6, width: 0 }}
                animate={{ opacity: 1, scale: 1, width: 22 }}
                exit={{ opacity: 0, scale: 0.6, width: 0 }}
                transition={{ duration: 0.2 }}
                className="shrink-0 h-[22px] rounded-full overflow-hidden ring-1 ring-[var(--border-strong)] bg-[var(--bg-subtle)]"
              >
                <img
                  src={dark ? '/rishi-portrait-dark.jpg' : '/rishi-portrait.jpg'}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover object-top scale-[1.25] origin-[50%_15%]"
                  draggable={false}
                />
              </motion.span>
            )}
          </AnimatePresence>
          <span className="truncate">~/rishi-phadale</span>
          {activeId && (
            <motion.span
              key={activeId}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18 }}
              className="hidden md:inline shrink-0 text-[11px] text-[var(--accent)]"
            >
              /{activeId}
            </motion.span>
          )}
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <nav aria-label="Primary" className="hidden sm:flex items-center gap-4 mr-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={onToggleTerminal}
            aria-label="Toggle interactive terminal"
            title="Interactive terminal (Ctrl+`)"
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick command palette"
            title="Command palette (Ctrl+K)"
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Command className="h-3 w-3" />
            <span className="hidden sm:inline">K</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={onOpenShortcuts}
            aria-label="Keyboard shortcuts"
            title="Keyboard shortcuts (?)"
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title="Toggle theme (T)"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {dark ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  <Sun className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                >
                  <Moon className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Compact mobile nav */}
      <nav
        aria-label="Mobile navigation"
        className="no-scrollbar flex sm:hidden items-center gap-2 overflow-x-auto px-4 pb-2.5 text-xs text-[var(--text-muted)]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-md px-2 py-1 transition-colors ${
                isActive
                  ? 'bg-[var(--accent-soft)] text-[var(--text)] font-medium border border-[var(--accent)]/40'
                  : 'border border-transparent hover:text-[var(--text)]'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Subtle 1.5px scroll progress line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)]"
      />
    </header>
  );
}
