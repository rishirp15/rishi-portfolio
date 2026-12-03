import { useRef } from 'react';
import { Github, Linkedin, Youtube } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { Magnet } from '../ui/Magnet';
import { ContactButton } from '../ui/ContactButton';
import { PROFILE } from '../../data/portfolio';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'YouTube', href: '#youtube' },
  { label: 'Contact', href: '#contact' },
];

export function HeroSection() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!spotlightRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    spotlightRef.current.style.background = `radial-gradient(620px circle at ${x}% ${y}%, rgba(182, 0, 168, 0.12), rgba(118, 33, 176, 0.06) 40%, transparent 72%)`;
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[680px] flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle Ambient Cursor Spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(620px circle at 50% 45%, rgba(182, 0, 168, 0.12), rgba(118, 33, 176, 0.06) 40%, transparent 72%)',
        }}
      />

      {/* Top Navigation */}
      <FadeIn delay={0} y={-20} as="header" className="relative z-30">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Massive Hero Heading */}
      <div className="relative z-20 overflow-hidden px-3 sm:px-6 pointer-events-none select-none">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[12.5vw] sm:text-[13.5vw] md:text-[14.8vw] lg:text-[15.6vw] mt-6 sm:mt-4 md:-mt-5">
            Hi, i&apos;m {PROFILE.firstName}
          </h1>
        </FadeIn>
      </div>

      {/* Centered Magnetic Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[250px] sm:w-[340px] md:w-[410px] lg:w-[470px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <div className="relative mx-auto overflow-hidden rounded-t-[240px] border border-[#D7E2EA]/20 bg-[#121216] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
              <img
                src="/rishi-portrait.jpg"
                alt="Rishi Phadale portrait"
                className="w-full h-[320px] sm:h-[420px] md:h-[490px] lg:h-[540px] object-cover object-top select-none"
                draggable={false}
              />
              {/* Bottom and edge blend into #0C0C0C */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(12,12,12,0.14) 0%, rgba(12,12,12,0) 35%, rgba(12,12,12,0.74) 82%, #0C0C0C 100%)',
                }}
              />
              {/* Subtle badge over portrait */}
              <div className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/75 backdrop-blur-md px-4 py-1.5 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 mr-2 align-middle animate-pulse" />
                VIT Mumbai · {PROFILE.cgpa} CGPA
              </div>
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto gap-4">
        <FadeIn delay={0.35} y={20}>
          <div className="flex flex-col gap-3">
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[175px] sm:max-w-[240px] md:max-w-[300px]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.45rem)' }}
            >
              an ai/ml engineer driven by building intelligent and impactful systems
            </p>
            <div className="hidden sm:flex items-center gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/25 bg-[#121216]/80 flex items-center justify-center text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/25 bg-[#121216]/80 flex items-center justify-center text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-[#D7E2EA]/25 bg-[#121216]/80 flex items-center justify-center text-[#D7E2EA] hover:border-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact" label="Contact Me" />
        </FadeIn>
      </div>
    </section>
  );
}
