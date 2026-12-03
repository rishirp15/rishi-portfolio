import { ScrollProgress } from './components/ui/ScrollProgress';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeSection } from './components/sections/MarqueeSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { YouTubeSection } from './components/sections/YouTubeSection';
import { ContactSection } from './components/sections/ContactSection';

export function App() {
  return (
    <main
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip' }}
    >
      <ScrollProgress />
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <YouTubeSection />
      <ContactSection />
    </main>
  );
}

export default App;
