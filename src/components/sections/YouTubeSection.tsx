import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, Youtube } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { ContactButton } from '../ui/ContactButton';
import { LiveProjectButton } from '../ui/LiveProjectButton';
import { PROFILE, YOUTUBE_TRACKS } from '../../data/portfolio';

export function YouTubeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTrack = YOUTUBE_TRACKS[activeIndex];

  return (
    <section
      id="youtube"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-20"
            style={{ fontSize: 'clamp(3rem, 11vw, 150px)' }}
          >
            YouTube
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} y={30}>
          <div className="relative overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-10 md:p-14">
            <div
              className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, #B600A8 0%, #7621B0 45%, transparent 75%)',
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              {/* Interactive Studio Preview */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D7E2EA]/30 bg-[#141418] px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]">
                    <Youtube className="w-4 h-4 text-[#FF4D6D]" />
                    <span>{PROFILE.youtubeHandle}</span>
                  </div>

                  <h3 className="mt-6 hero-heading font-black uppercase tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl">
                    {PROFILE.youtubeName}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base font-light text-[#D7E2EA]/80 leading-relaxed">
                    Technical Content Creator making Artificial Intelligence,
                    Data Science, Machine Learning, and Programming approachable
                    through practical builds.
                  </p>

                  {/* Dynamic Spotlight Box for Selected Track */}
                  <div className="mt-6 rounded-[28px] border border-[#D7E2EA]/20 bg-[#121216] p-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTrack.num}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#BBCCD7]/70">
                          <span>Track {activeTrack.num} Spotlight</span>
                          <span>{activeTrack.subtitle}</span>
                        </div>
                        <div className="mt-2 rounded-xl border border-[#D7E2EA]/10 bg-[#0C0C0C] px-3.5 py-2.5 font-mono text-xs text-[#BBCCD7] overflow-x-auto whitespace-nowrap">
                          {activeTrack.codeSnippet}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {activeTrack.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded-full border border-[#D7E2EA]/20 px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-[#D7E2EA]/85"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <ContactButton
                    href={PROFILE.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    label="Visit Channel"
                  />
                  <LiveProjectButton href={PROFILE.youtube} label="Subscribe" />
                </div>
              </div>

              {/* Selectable Content Pillars */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {YOUTUBE_TRACKS.map((track, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={track.num}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group text-left h-full rounded-[28px] border p-6 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#D7E2EA] bg-[#181820]'
                          : 'border-[#D7E2EA]/20 bg-[#121216] hover:border-[#D7E2EA]/55 hover:bg-[#16161C]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-black text-2xl text-[#BBCCD7]/80">
                            {track.num}
                          </span>
                          <span
                            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'border-[#D7E2EA] bg-[#D7E2EA] text-[#0C0C0C]'
                                : 'border-[#D7E2EA]/25 text-[#D7E2EA] group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C]'
                            }`}
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </span>
                        </div>
                        <h4 className="mt-4 text-lg font-semibold uppercase tracking-tight text-[#D7E2EA]">
                          {track.title}
                        </h4>
                        <p className="mt-2 text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                          {track.detail}
                        </p>
                      </div>
                      <div className="mt-4 text-[11px] uppercase tracking-widest text-[#BBCCD7]/60">
                        {isSelected ? 'Selected Track' : 'Click to preview'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
