import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Info } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { AGENCY_WORK_IMAGE_MAP } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import {
  AGENCY_COPY,
  AGENCY_PROJECTS,
  AGENCY_WORK_FILTERS,
  type AgencyWorkCategory,
} from '../agencyData';
import { AgencyLayout } from '../components/AgencyLayout';

export function AgencyWork() {
  const { lang } = useLanguage();
  const copy = AGENCY_COPY[lang];
  const reduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<AgencyWorkCategory>('all');

  const headingClass =
    lang === 'bn'
      ? 'font-semibold tracking-normal leading-[1.2]'
      : "font-['Instrument_Serif',serif] font-normal tracking-tight leading-[1.08]";

  const filteredProjects =
    activeFilter === 'all'
      ? AGENCY_PROJECTS
      : AGENCY_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <AgencyLayout>
      <section className="bg-[#0B172A] py-16 text-white sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5EEAD4]">
              {copy.workPage.kicker}
            </p>
            <h1 className={`${headingClass} mt-4 text-4xl sm:text-6xl`}>
              {copy.workPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {copy.workPage.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Simple animated filter */}
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2.5"
          >
            {AGENCY_WORK_FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#0B172A] text-white'
                      : 'border border-[#0B172A]/12 bg-white text-[#475569] hover:border-[#0D9488] hover:text-[#0D9488]'
                  }`}
                >
                  {filter.label[lang]}
                </button>
              );
            })}
          </div>

          <motion.div
            layout={!reduced}
            className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout={!reduced}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#0B172A]/10 bg-white"
                >
                  <DemoImage
                    imageKey={AGENCY_WORK_IMAGE_MAP[project.id] ?? 'agencyWork1'}
                    alt={project.title[lang]}
                    aspectClass="aspect-[16/10]"
                    className="w-full border-b border-[#0B172A]/8"
                    placeholderClassName="from-[#173252] via-[#0E2038] to-[#0B172A]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#64748B]">
                        <span className="font-semibold text-[#0D9488]">
                          {project.categoryLabel[lang]}
                        </span>
                        <span>{project.year[lang]}</span>
                      </div>
                      <h2 className="mt-3 text-xl font-semibold text-[#0B172A]">
                        {project.title[lang]}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {project.summary[lang]}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#0B172A]/8 pt-3.5 text-xs font-medium text-[#64748B]">
                      {copy.workPage.sampleBadge}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <p className="mt-10 text-center text-base text-[#475569]">
              {copy.workPage.emptyText}
            </p>
          )}

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#0D9488]/20 bg-[#F0FDFA] p-5 text-sm text-[#134E4A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
            <p>{copy.workPage.sampleNote}</p>
          </div>
        </div>
      </section>
    </AgencyLayout>
  );
}
