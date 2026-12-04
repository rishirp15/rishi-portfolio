import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { SectionRail } from './components/SectionRail';
import { ScrollToTop } from './components/ScrollToTop';
import { HeroSection } from './components/sections/HeroSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { LabsSection } from './components/sections/LabsSection';
import { StackSection } from './components/sections/StackSection';
import { YouTubeSection } from './components/sections/YouTubeSection';
import { ContactSection } from './components/sections/ContactSection';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [dark, setDark] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const ambientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    const isDark = saved ? saved === 'dark' : true;
    setDark(isDark);
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#090A0D' : '#F8FAFC');
  }, []);

  const setThemeMode = useCallback((mode?: 'dark' | 'light') => {
    setDark((prev) => {
      const next = mode ? mode === 'dark' : !prev;
      document.documentElement.classList.toggle('dark', next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', next ? '#090A0D' : '#F8FAFC');
      return next;
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setCommandOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === '`') {
        e.preventDefault();
        setCommandOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
          onToggleTheme={() => setThemeMode()}
          onOpenCommand={() => setCommandOpen(true)}
          onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        />

        <main className="mx-auto max-w-4xl px-5 sm:px-8">
          <HeroSection
            ready={heroReady}
            onOpenResume={() => setResumeOpen(true)}
          />
          <ExperienceSection />
          <ProjectsSection />
          <LabsSection />
          <StackSection />
          <YouTubeSection />
          <ContactSection
            onOpenResume={() => setResumeOpen(true)}
            onReplayIntro={handleReplayIntro}
          />
        </main>
      </div>

      <SectionRail />
      <ScrollToTop hidden={terminalOpen || commandOpen || resumeOpen} />

      <InteractiveTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onToggleTheme={setThemeMode}
      />

      <CommandPalette
        open={commandOpen}
        dark={dark}
        onClose={() => setCommandOpen(false)}
        onToggleTheme={() => setThemeMode()}
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onReplayIntro={handleReplayIntro}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
    </MotionConfig>
  );
}

export default App;
