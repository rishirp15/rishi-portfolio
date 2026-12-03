import { useEffect, useRef, useState } from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2, type MarqueeTile } from '../../data/portfolio';

function MarqueeCard({ tile }: { tile: MarqueeTile }) {
  return (
    <div className="relative w-[320px] sm:w-[420px] h-[220px] sm:h-[270px] shrink-0 rounded-2xl border border-[#D7E2EA]/15 bg-[#121216] p-6 flex flex-col justify-between overflow-hidden group">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${tile.accent} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/70 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-[#D7E2EA]">
          {tile.tag}
        </span>
        <span className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/70">
          {tile.title}
        </span>
      </div>

      <div className="relative z-10 my-auto">
        <div className="hero-heading font-black uppercase tracking-tight leading-none text-3xl sm:text-4xl">
          {tile.metric}
        </div>
        <p className="mt-2 text-xs sm:text-sm font-light text-[#D7E2EA]/80 leading-snug line-clamp-2">
          {tile.subtitle}
        </p>
      </div>

      {tile.codePreview ? (
        <div className="relative z-10 rounded-xl border border-[#D7E2EA]/10 bg-[#0C0C0C]/80 px-3 py-2 font-mono text-[11px] text-[#BBCCD7]/85 truncate">
          {tile.codePreview}
        </div>
      ) : null}
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const row1 = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2 = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <section
      ref={sectionRef}
      aria-label="Highlights showcase"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {row1.map((tile, idx) => (
            <MarqueeCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {row2.map((tile, idx) => (
            <MarqueeCard key={`${tile.id}-${idx}`} tile={tile} />
          ))}
        </div>
      </div>
    </section>
  );
}
