import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { SectionRail } from './components/SectionRail';
import { ScrollToTop } from './components/ScrollToTop';
import { Toast } from './components/Toast';
import { HeroSection } from './components/sections/HeroSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { LabsSection } from './components/sections/LabsSection';
import { StackSection } from './components/sections/StackSection';
import { YouTubeSection } from './components/sections/YouTubeSection';
import { ContactSection } from './components/sections/ContactSection';
import { ResumeModal } from './components/ResumeModal';

const SECTION_HOTKEYS: Record<string, string> = {
  '1': 'experience',
  '2': 'projects',
  '3': 'labs',
  '4': 'stack',
  '5': 'youtube',
  '6': 'contact',
};

export function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [dark, setDark] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);
  const ambientRef = useRef<HTMLDivElement>(null);

  const notify = useCallback((msg: string) => {
    window.clearTimeout(toastTimerRef.current);
    setToastMsg(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2000);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const isDark = saved ? saved === 'dark' : true;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#090A0D' : '#F8FAFC');
  }, []);

  const setThemeMode = useCallback(
    (mode?: 'dark' | 'light', announce = false) => {
      setDark((prev) => {
        const next = mode ? mode === 'dark' : !prev;
        document.documentElement.classList.toggle('dark', next);
        localStorage.setItem('theme', next ? 'dark' : 'light');
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', next ? '#090A0D' : '#F8FAFC');
        if (announce) notify(`Switched to ${next ? 'dark' : 'light'} mode`);
        return next;
      });
    },
    [notify]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        (e.target as HTMLElement | null)?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setShortcutsOpen(false);
        setCommandOpen((prev) => !prev);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === '`') {
        e.preventDefault();
        setCommandOpen(false);
        setShortcutsOpen(false);
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (inInput || e.metaKey || e.ctrlKey || e.altKey) return;
      if (commandOpen || terminalOpen || resumeOpen || shortcutsOpen) return;

      const lower = e.key.toLowerCase();
      if (lower === 't') {
        e.preventDefault();
        setThemeMode(undefined, true);
      } else if (lower === 'r') {
        e.preventDefault();
        setResumeOpen(true);
      } else if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen(true);
      } else if (SECTION_HOTKEYS[e.key]) {
        e.preventDefault();
        const id = SECTION_HOTKEYS[e.key];
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        notify(`Jumped to #${id}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [commandOpen, notify, resumeOpen, setThemeMode, shortcutsOpen, terminalOpen]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ambientRef.current) return;
      ambientRef.current.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, var(--spotlight), transparent 70%)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setHeroReady(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHeroReady(false);
    setShowLoader(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] overflow-x-clip">
        {/* Subtle engineering dot-grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-dot-grid"
        />

        {/* Ambient subtle cursor halo */}
        <div
          ref={ambientRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 transition-opacity duration-300"
        />

        <IntroLoader visible={showLoader} onComplete={handleLoaderComplete} />

        <div className="relative z-10">
          <Navbar
            dark={dark}
            onToggleTheme={() => setThemeMode(undefined, true)}
            onOpenCommand={() => setCommandOpen(true)}
            onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
            onOpenShortcuts={() => setShortcutsOpen(true)}
          />

          <main className="mx-auto max-w-4xl px-5 sm:px-8">
            <HeroSection
              ready={heroReady}
              onOpenResume={() => setResumeOpen(true)}
              onOpenTerminal={() => setTerminalOpen(true)}
              onNotify={notify}
            />
            <ExperienceSection />
            <ProjectsSection />
            <LabsSection onNotify={notify} />
            <StackSection />
            <YouTubeSection />
            <ContactSection
              onOpenResume={() => setResumeOpen(true)}
              onReplayIntro={handleReplayIntro}
              onNotify={notify}
            />
          </main>
        </div>

        <SectionRail />
        <ScrollToTop
          hidden={terminalOpen || commandOpen || resumeOpen || shortcutsOpen}
        />
        <Toast message={toastMsg} />

        <InteractiveTerminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          onToggleTheme={(mode) => setThemeMode(mode, true)}
        />

        <CommandPalette
          open={commandOpen}
          dark={dark}
          onClose={() => setCommandOpen(false)}
          onToggleTheme={() => setThemeMode(undefined, true)}
          onOpenResume={() => setResumeOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onReplayIntro={handleReplayIntro}
        />

        <ShortcutsModal
          open={shortcutsOpen}
          onClose={() => setShortcutsOpen(false)}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
