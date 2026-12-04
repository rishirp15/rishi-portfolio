import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SECTIONS = [
  { id: 'top', label: 'Intro' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'labs', label: 'AI Labs' },
  { id: 'stack', label: 'Stack' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'contact', label: 'Contact' },
];

export function SectionRail() {
  const [active, setActive] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 160) {
        setActive('top');
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActive('contact');
        return;
      }
      const triggerY = 180;
      let current = 'top';
      for (const sec of SECTIONS) {
        if (sec.id === 'top') continue;
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = sec.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section progress rail"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {SECTIONS.map((sec) => {
        const isActive = active === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            className="group flex items-center gap-2.5 cursor-pointer py-0.5"
          >
            <span
              className={`font-mono text-[10.5px] transition-all ${
                isActive
                  ? 'opacity-100 text-[var(--text)] translate-x-0'
                  : 'opacity-0 translate-x-1 text-[var(--text-faint)] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>

            <span className="relative flex h-3 w-3 items-center justify-center">
              {isActive ? (
                <motion.span
                  layoutId="rail-active-dot"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="h-2.5 w-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--accent-soft)]"
                />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)] group-hover:bg-[var(--text-muted)] transition-colors" />
              )}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
