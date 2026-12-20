import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { AGENCY_WORK_IMAGE_MAP } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import {
  AGENCY_COPY,
  AGENCY_PROJECTS,
  AGENCY_SERVICES,
  formatAgencyTaka,
} from '../agencyData';
import { AgencyLayout } from '../components/AgencyLayout';

export function AgencyHome() {
  const { lang } = useLanguage();
  const copy = AGENCY_COPY[lang];
  const reduced = useReducedMotion();

  const headingClass =
    lang === 'bn'
      ? 'font-semibold tracking-normal leading-[1.2]'
      : "font-['Instrument_Serif',serif] font-normal tracking-tight leading-[1.06]";

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <AgencyLayout>
      {/* Hero — deep navy with refined teal accent & generous breathing room */}
      <section className="relative overflow-hidden bg-[#0B172A] py-18 text-white sm:py-24 lg:py-28">
        <div
          className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#14B8A6]/12 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
              {copy.hero.kicker}
            </p>
            <h1
              className={`${headingClass} mt-5 text-4xl text-white sm:text-5xl lg:text-[3.9rem]`}
            >
              {copy.hero.title}{' '}
              <span className={lang === 'bn' ? 'text-[#5EEAD4]' : 'italic text-[#5EEAD4]'}>
                {copy.hero.titleAccent}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {copy.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/demo/agency/work"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#14B8A6] transition-colors"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/demo/agency/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:border-[#5EEAD4] hover:text-[#5EEAD4] transition-colors"
              >
                {copy.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-7 text-xs text-[#94A3B8]">{copy.hero.note}</p>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <DemoImage
              imageKey="agencyHero"
              alt={copy.hero.title}
              aspectClass="aspect-[4/3]"
              eager
              className="w-full rounded-3xl border border-white/12 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.6)]"
              placeholderClassName="from-[#173252] via-[#0E2038] to-[#0B172A]"
            />
          </motion.div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-white py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...reveal()}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
                {copy.servicesOverview.kicker}
              </p>
              <h2
                className={`${headingClass} mt-3 text-3xl text-[#0B172A] sm:text-5xl`}
              >
                {copy.servicesOverview.title}
              </h2>
              <p className="mt-3 max-w-xl text-base text-[#475569]">
                {copy.servicesOverview.subtitle}
              </p>
            </motion.div>

            <Link
              to="/demo/agency/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] hover:text-[#0D9488] transition-colors shrink-0"
            >
              <span>{copy.servicesOverview.seeAll}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 divide-y divide-[#0B172A]/10 border-t border-b border-[#0B172A]/10">
            {AGENCY_SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                {...reveal(idx * 0.04)}
                className="grid gap-4 py-7 md:grid-cols-12 md:items-center md:gap-8"
              >
                <span className="text-sm font-semibold text-[#0D9488] md:col-span-1">
                  {service.index}
                </span>
                <h3
                  className={`${
                    lang === 'bn'
                      ? 'text-xl font-semibold'
                      : "font-['Instrument_Serif',serif] text-3xl font-normal"
                  } text-[#0B172A] md:col-span-4`}
                >
                  {service.title[lang]}
                </h3>
                <p className="text-base leading-relaxed text-[#475569] md:col-span-5">
                  {service.shortDesc[lang]}
                </p>
                <p className="text-sm font-semibold text-[#0B172A] md:col-span-2 md:text-right">
                  {formatAgencyTaka(service.startingPrice, lang)}+
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section className="bg-[#F6F8FB] py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...reveal()}>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
                {copy.featuredWork.kicker}
              </p>
              <h2
                className={`${headingClass} mt-3 text-3xl text-[#0B172A] sm:text-5xl`}
              >
                {copy.featuredWork.title}
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                {copy.featuredWork.subtitle}
              </p>
            </motion.div>

            <Link
              to="/demo/agency/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] hover:text-[#0D9488] transition-colors shrink-0"
            >
              <span>{copy.featuredWork.seeAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {AGENCY_PROJECTS.slice(0, 3).map((project, idx) => (
              <motion.article
                key={project.id}
                {...reveal(idx * 0.06)}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#0B172A]/8 bg-white"
              >
                <DemoImage
                  imageKey={AGENCY_WORK_IMAGE_MAP[project.id] ?? 'agencyWork1'}
                  alt={project.title[lang]}
                  aspectClass="aspect-[16/10]"
                  className="w-full border-b border-[#0B172A]/8"
                  placeholderClassName="from-[#173252] via-[#0E2038] to-[#0B172A]"
                />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0D9488]">
                      {project.categoryLabel[lang]}
                    </span>
                    <span>{project.year[lang]}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-[#0B172A]">
                    {project.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {project.summary[lang]}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 sm:py-26">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
              {copy.process.kicker}
            </p>
            <h2
              className={`${headingClass} mt-3 text-3xl text-[#0B172A] sm:text-5xl`}
            >
              {copy.process.title}
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {copy.process.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                {...reveal(idx * 0.05)}
                className="border-t-2 border-[#0D9488]/30 pt-6"
              >
                <span className="text-sm font-semibold text-[#0D9488]">
                  {step.num}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#0B172A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#475569]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#F0FDFA] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <motion.div {...reveal()}>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
              {copy.homeCta.kicker}
            </p>
            <h2
              className={`${headingClass} mt-4 text-3xl text-[#0B172A] sm:text-5xl`}
            >
              {copy.homeCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#475569]">
              {copy.homeCta.body}
            </p>
            <Link
              to="/demo/agency/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0B172A] px-8 py-4 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors"
            >
              <span>{copy.homeCta.button}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </AgencyLayout>
  );
}
