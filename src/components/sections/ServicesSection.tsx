import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap, ShieldCheck } from 'lucide-react';
import { FadeIn } from '../ui/FadeIn';
import { CREDENTIALS, SERVICES } from '../../data/portfolio';

type TabKey = 'experience' | 'skills' | 'education' | 'certifications' | 'achievements';

const TABS: { key: TabKey; label: string; icon: typeof Briefcase }[] = [
  { key: 'experience', label: 'Experience', icon: Briefcase },
  { key: 'skills', label: 'Skills Matrix', icon: Code2 },
  { key: 'education', label: 'Education', icon: GraduationCap },
  { key: 'certifications', label: 'Certifications', icon: ShieldCheck },
  { key: 'achievements', label: 'Achievements', icon: Award },
];

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('experience');

  return (
    <section
      id="skills"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={40}>
          <h2
            className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Expertise
          </h2>
        </FadeIn>

        <div className="divide-y divide-[#0C0C0C]/15 border-y border-[#0C0C0C]/15">
          {SERVICES.map((item, idx) => (
            <FadeIn key={item.number} delay={idx * 0.1} y={24}>
              <div className="py-8 sm:py-10 md:py-12 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-10 md:gap-14">
                <span
                  className="font-black leading-none text-[#0C0C0C] shrink-0 select-none"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {item.number}
                </span>

                <div className="flex-1 sm:pt-2">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C] tracking-tight leading-tight"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-3 font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
                    style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                  >
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#0C0C0C]/20 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#0C0C0C]/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Interactive Credentials Explorer */}
        <FadeIn delay={0.15} y={24} className="mt-16 sm:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#0C0C0C]/50">
                Full Profile & Credentials
              </div>
              <h3 className="mt-1 text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0C0C0C]">
                Background & Verified Track Record
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0C0C0C] text-white shadow-md'
                      : 'border border-[#0C0C0C]/20 text-[#0C0C0C]/70 hover:border-[#0C0C0C]/50 hover:text-[#0C0C0C]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-[32px] border border-[#0C0C0C]/15 bg-[#0C0C0C]/[0.02] p-6 sm:p-10 min-h-[260px]">
            <AnimatePresence mode="wait">
              {activeTab === 'experience' && (
                <motion.div
                  key="experience"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  {CREDENTIALS.experience.map((exp) => (
                    <div
                      key={exp.company}
                      className="flex flex-col md:flex-row md:items-start justify-between gap-6"
                    >
                      <div className="md:w-1/3">
                        <span className="inline-block rounded-full bg-[#0C0C0C] px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-white">
                          {exp.period}
                        </span>
                        <h4 className="mt-3 text-2xl font-bold uppercase tracking-tight text-[#0C0C0C]">
                          {exp.role}
                        </h4>
                        <div className="text-sm font-medium text-[#0C0C0C]/65 mt-1">
                          {exp.company}
                        </div>
                      </div>
                      <ul className="md:w-2/3 space-y-3 text-sm sm:text-base font-light text-[#0C0C0C]/80 leading-relaxed list-disc pl-5">
                        {exp.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'skills' && (
                <motion.div
                  key="skills"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                >
                  {CREDENTIALS.skillsMatrix.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-2xl border border-[#0C0C0C]/10 bg-white p-5"
                    >
                      <div className="text-xs font-semibold uppercase tracking-widest text-[#0C0C0C]/55 mb-3">
                        {group.category}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full border border-[#0C0C0C]/15 bg-[#0C0C0C]/[0.03] px-3 py-1 text-xs sm:text-sm font-medium text-[#0C0C0C]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'education' && (
                <motion.div
                  key="education"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-4"
                >
                  {CREDENTIALS.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#0C0C0C]/10 bg-white p-5"
                    >
                      <div>
                        <div className="font-semibold text-lg text-[#0C0C0C]">
                          {edu.degree}
                        </div>
                        <div className="text-sm font-light text-[#0C0C0C]/65">
                          {edu.school} · {edu.period}
                        </div>
                      </div>
                      <span className="self-start sm:self-center shrink-0 rounded-full bg-[#0C0C0C] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
                        {edu.score}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'certifications' && (
                <motion.div
                  key="certifications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {CREDENTIALS.certifications.map((cert) => (
                    <div
                      key={cert.name}
                      className="rounded-2xl border border-[#0C0C0C]/10 bg-white p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-widest text-[#0C0C0C]/50">
                          <span>{cert.issuer}</span>
                          <span>{cert.date}</span>
                        </div>
                        <h4 className="mt-1.5 font-semibold text-base text-[#0C0C0C]">
                          {cert.name}
                        </h4>
                        <p className="mt-1.5 text-xs sm:text-sm font-light text-[#0C0C0C]/70">
                          {cert.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'achievements' && (
                <motion.div
                  key="achievements"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                >
                  {CREDENTIALS.achievements.map((ach, i) => (
                    <div
                      key={ach}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#0C0C0C]/10 bg-white p-4"
                    >
                      <span className="font-black text-xl text-[#0C0C0C]/30">
                        0{i + 1}
                      </span>
                      <span className="text-sm sm:text-base font-normal text-[#0C0C0C]">
                        {ach}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
