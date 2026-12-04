import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Command, Moon, Sun, Terminal } from 'lucide-react';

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
}

export function Navbar({
  dark,
  onToggleTheme,
  onOpenCommand,
  onToggleTerminal,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActive = () => {
      // Keep intro clean at the top of the page
      if (window.scrollY < 160) {
        setActiveId('');
        return;
      }

      // If near the very bottom of the page, highlight contact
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
          className="min-w-0 font-mono text-xs sm:text-sm font-medium tracking-tight text-[var(--text)] hover:opacity-75 transition-opacity flex items-center gap-1.5"
        >
          <span className="truncate">~/rishi-phadale</span>
          {activeId && (
            <span className="hidden md:inline shrink-0 text-[11px] text-[var(--accent)]">
              /{activeId}
            </span>
          )}
        </a>

        <div className="flex items-center gap-2 sm:gap-3.5">
          <nav aria-label="Primary" className="hidden sm:flex items-center gap-4">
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

          <button
            type="button"
            onClick={onToggleTerminal}
            aria-label="Toggle interactive terminal"
            title="Toggle terminal (Ctrl+`)"
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" />
          </button>

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick command palette"
            title="Command palette (Ctrl+K)"
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Command className="h-3 w-3" />
            <span className="hidden sm:inline">K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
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
        className="h-[1.5px] w-full origin-left bg-[var(--accent)]/85"
      />
    </header>
  );
}
