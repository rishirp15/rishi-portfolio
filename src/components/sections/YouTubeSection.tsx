import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Youtube } from 'lucide-react';
import { PROFILE, YOUTUBE_TRACKS } from '../../data/portfolio';
import { REVEAL_EASE, Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { SpotlightCard } from '../ui/SpotlightCard';

function MiniEqualizer() {
  return (
    <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
      {[0, 1, 2].map((bar) => (
        <motion.span
          key={bar}
          animate={{ height: ['35%', '100%', '45%', '85%', '35%'] }}
          transition={{
            duration: 1.1,
            repeat: Infinity,
            delay: bar * 0.18,
            ease: 'easeInOut',
          }}
          className="w-[2px] rounded-full bg-[var(--accent)]"
        />
      ))}
    </span>
  );
}

export function YouTubeSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const track = YOUTUBE_TRACKS[selectedIdx];

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(track.snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1600);
    } catch {
      // ignore clipboard error
    }
  };

  return (
    <section
      id="youtube"
      className="scroll-mt-28 sm:scroll-mt-20 py-10 sm:py-12 border-b border-[var(--border)]"
    >
      <SectionHeader
        index="05"
        title={`YouTube · ${PROFILE.youtubeHandle}`}
        subtitle={`${PROFILE.youtubeName} — ML, Data Science & Python tutorials`}
        right={
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href={PROFILE.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
          >
            <Youtube className="h-3.5 w-3.5 text-red-500" />
            <span>Channel</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        }
      />

      <Reveal delay={0.06}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 space-y-2">
            {YOUTUBE_TRACKS.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    setSelectedIdx(idx);
                    setCopiedCode(false);
                  }}
                  className={`relative w-full text-left rounded-lg border px-3.5 py-2.5 transition-colors cursor-pointer overflow-hidden ${
                    active
                      ? 'border-[var(--border-strong)] bg-[var(--surface)]'
                      : 'border-[var(--border)] bg-transparent hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="yt-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 top-1.5 bottom-1.5 w-[2.5px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 pl-1">
                    <span className="text-sm font-medium text-[var(--text)] flex items-center gap-2">
                      <span>{item.title}</span>
                      {active && <MiniEqualizer />}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-faint)]">
                      {item.id}
                    </span>
                  </div>
                  <div className="mt-0.5 pl-1 text-xs text-[var(--text-muted)]">
                    {item.subtitle}
                  </div>
                </motion.button>
              );
            })}
          </div>

          <SpotlightCard className="md:col-span-7 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: REVEAL_EASE }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-faint)]">
                    Track {track.id} · {track.subtitle}
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-[var(--text)]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {track.detail}
                  </p>

                  <div className="mt-4 relative group">
                    <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 pr-10 font-mono text-xs text-[var(--text)]">
                      <code>{track.snippet}</code>
                    </pre>
                    <button
                      type="button"
                      onClick={handleCopySnippet}
                      aria-label="Copy code snippet"
                      className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                    >
                      {copiedCode ? (
                        <Check className="h-3 w-3 text-[var(--accent-secondary)]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
                  {track.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>
      </Reveal>
    </section>
  );
}
