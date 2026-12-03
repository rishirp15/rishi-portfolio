import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { LiveProjectButton } from '../ui/LiveProjectButton';
import {
  PROJECTS,
  SECONDARY_WORK,
  type ProjectItem,
  type ProjectVisualPanel,
} from '../../data/portfolio';

function VisualPanel({
  panel,
  className = '',
  style,
}: {
  panel: ProjectVisualPanel;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[32px] sm:rounded-[44px] md:rounded-[52px] border border-[#D7E2EA]/20 p-5 sm:p-7 flex flex-col justify-between ${className}`}
      style={{
        background: `radial-gradient(circle at 85% 15%, ${panel.accentTo}44 0%, transparent 55%), linear-gradient(145deg, ${panel.accentFrom}, #0C0C0C)`,
        ...style,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/80">
          {panel.badge}
        </span>
        {panel.stat ? (
          <span className="rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/60 px-3 py-0.5 text-[11px] font-medium uppercase tracking-wider text-white">
            {panel.stat}
          </span>
        ) : null}
      </div>

      <div className="my-auto py-2">
        <h4 className="hero-heading font-bold uppercase tracking-tight leading-tight text-xl sm:text-2xl md:text-3xl">
          {panel.headline}
        </h4>
        <p className="mt-1.5 text-xs sm:text-sm font-light text-[#D7E2EA]/80 leading-relaxed">
          {panel.detail}
        </p>

        {panel.codeLines ? (
          <div className="mt-4 rounded-2xl border border-[#D7E2EA]/15 bg-[#0C0C0C]/85 p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs text-[#BBCCD7] space-y-1 overflow-x-auto">
            {panel.codeLines.map((line, i) => (
              <div key={i} className="whitespace-nowrap">
                {line}
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {panel.pills ? (
        <div className="flex flex-wrap gap-1.5 pt-2">
          {panel.pills.map((pill) => (
            <span
              key={pill}
              className="rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C]/65 px-3 py-1 text-[11px] uppercase tracking-wider text-[#D7E2EA]/90"
            >
              {pill}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  totalCards: number;
  onInspect: (project: ProjectItem) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[820px] md:min-h-0 md:h-[85vh] flex items-start justify-center mb-10 md:mb-0"
    >
      <motion.article
        style={{
          scale,
          top: `calc(6rem + ${index * 28}px)`,
        }}
        className="sticky top-24 md:top-32 w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 shadow-[0_-18px_60px_rgba(0,0,0,0.8)]"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black leading-none text-[#D7E2EA] select-none"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 76px)' }}
            >
              {project.number}
            </span>
            <div>
              <div className="text-xs sm:text-sm font-normal uppercase tracking-widest text-[#BBCCD7]/70">
                {project.category}
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/35 bg-[#15151B] px-5 py-3 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA] hover:border-[#D7E2EA] transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4" />
              <span>Specs</span>
            </button>
            <LiveProjectButton href={project.liveUrl} label={project.buttonLabel} />
          </div>
        </div>

        {/* Bottom 2-column Image/Visual Grid (40% / 60%) */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4">
          <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
            <VisualPanel
              panel={project.col1Top}
              style={{ minHeight: 'clamp(130px, 16vw, 220px)' }}
            />
            <VisualPanel
              panel={project.col1Bottom}
              style={{ minHeight: 'clamp(150px, 20vw, 270px)' }}
            />
          </div>

          <div className="md:col-span-6 flex">
            <VisualPanel panel={project.col2Main} className="w-full h-full" />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-14 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="relative">
        {PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            onInspect={setSelectedProject}
          />
        ))}
      </div>

      {/* Research, Publications & Engineering */}
      <div className="max-w-6xl mx-auto mt-12 sm:mt-20">
        <FadeIn delay={0.1} y={20}>
          <div className="text-xs font-medium uppercase tracking-widest text-[#BBCCD7]/60 mb-5">
            Research, Publications & Systems
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECONDARY_WORK.map((item) => (
              <div
                key={item.title}
                className="rounded-[30px] border border-[#D7E2EA]/20 bg-[#121216] p-6 flex flex-col justify-between hover:border-[#D7E2EA]/45 transition-colors"
              >
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-widest text-[#BBCCD7]/70">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold uppercase tracking-tight text-[#D7E2EA]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-light text-[#D7E2EA]/75 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {item.metrics.map((m) => (
                      <span
                        key={m}
                        className="rounded-full border border-[#D7E2EA]/15 bg-[#0C0C0C]/70 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#BBCCD7]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] hover:underline"
                    >
                      <span>Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Project Specs Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[36px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-9 text-[#D7E2EA] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[#BBCCD7]/70">
                    {selectedProject.category}
                  </div>
                  <h3 className="mt-1 hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="w-10 h-10 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base font-light text-[#D7E2EA]/85 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="mt-6 space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-widest text-[#BBCCD7]/65">
                  Key Engineering Highlights
                </div>
                <ul className="space-y-2 text-sm font-light text-[#D7E2EA]/85 list-disc pl-5">
                  {selectedProject.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#D7E2EA]/25 bg-[#15151B] px-3.5 py-1 text-xs uppercase tracking-wider text-[#D7E2EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <LiveProjectButton
                  href={selectedProject.liveUrl}
                  label={selectedProject.buttonLabel}
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
