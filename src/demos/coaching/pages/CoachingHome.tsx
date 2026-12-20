import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { useLanguage } from '../../../context/LanguageContext';
import {
  COACHING_COPY,
  COACHING_COURSES,
  formatCoachingTaka,
} from '../coachingData';
import { CoachingLayout } from '../components/CoachingLayout';

export function CoachingHome() {
  const { lang } = useLanguage();
  const copy = COACHING_COPY[lang];
  const reduced = useReducedMotion();

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <CoachingLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF6F0] via-[#F7FBF8] to-[#FBFDF9] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="inline-block rounded-lg bg-[#FFF7D6] px-3 py-1 text-xs font-bold tracking-wide text-[#8A5A00]">
              {copy.hero.kicker}
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[#14261C] sm:text-5xl lg:text-[3.3rem]">
              {copy.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#455A4E] sm:text-lg">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/demo/coaching/admission"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5B700] px-7 py-3.5 text-base font-bold text-[#14261C] shadow-[0_14px_28px_-14px_rgba(245,183,0,0.65)] hover:bg-[#E0A700] transition-colors"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/demo/coaching/courses"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#1B5E3C]/22 bg-white px-6 py-3.5 text-base font-bold text-[#1B5E3C] hover:border-[#1B5E3C] transition-colors"
              >
                {copy.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-6 text-sm text-[#587062]">{copy.hero.note}</p>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <DemoImage
              imageKey="coachingHero"
              alt={copy.hero.title}
              aspectClass="aspect-[4/3]"
              eager
              className="w-full rounded-[2rem] border border-[#1B5E3C]/15 shadow-[0_24px_48px_-24px_rgba(27,94,60,0.28)]"
              placeholderClassName="from-[#FFFBEB] via-[#EEF6F0] to-[#D8ECDF]"
            />
          </motion.div>
        </div>
      </section>

      {/* Courses preview */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...reveal()}>
              <p className="text-sm font-bold text-[#1B5E3C]">
                {copy.coursesPreview.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-4xl">
                {copy.coursesPreview.title}
              </h2>
              <p className="mt-2.5 max-w-xl text-base text-[#455A4E]">
                {copy.coursesPreview.subtitle}
              </p>
            </motion.div>

            <Link
              to="/demo/coaching/courses"
              className="inline-flex items-center gap-1.5 text-base font-bold text-[#1B5E3C] hover:text-[#124029] transition-colors shrink-0"
            >
              <span>{copy.coursesPreview.seeAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COACHING_COURSES.map((course, idx) => (
              <motion.article
                key={course.id}
                {...reveal(idx * 0.04)}
                className="flex flex-col justify-between rounded-2xl border border-[#1B5E3C]/12 bg-[#FBFDF9] p-6 transition-colors hover:border-[#1B5E3C]/38"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6F0] text-[#1B5E3C]">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#587062]">
                      {course.code}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#14261C]">
                    {course.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#455A4E]">
                    {course.shortDesc[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1B5E3C]/10 pt-4 text-xs text-[#455A4E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#1B5E3C]" aria-hidden="true" />
                    {course.duration[lang]}
                  </span>
                  <span className="text-sm font-bold text-[#1B5E3C]">
                    {formatCoachingTaka(course.fee, lang)}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-[#EEF6F0] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="max-w-2xl">
            <p className="text-sm font-bold text-[#1B5E3C]">
              {copy.whyUs.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14261C] sm:text-4xl">
              {copy.whyUs.title}
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.whyUs.items.map((item, idx) => (
              <motion.div
                key={item.num}
                {...reveal(idx * 0.05)}
                className="rounded-2xl border border-[#1B5E3C]/12 bg-white p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF7D6] text-xs font-bold text-[#8A5A00]">
                  {item.num}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#14261C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#455A4E]">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Result highlights (explicitly labeled "sample numbers") */}
      <section className="bg-[#1B5E3C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold text-[#FDE047]">
                {copy.results.kicker}
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-4xl">
                {copy.results.title}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#D6EBDD]">
                {copy.results.subtitle}
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-md bg-[#F5B700] px-3 py-1 text-xs font-bold text-[#14261C]">
              {copy.results.sampleTag}
            </span>
          </motion.div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.results.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                {...reveal(idx * 0.05)}
                className="rounded-2xl border border-white/15 bg-white/8 p-6"
              >
                <p className="text-3xl font-bold text-[#FDE047] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-[#E6F4EC]">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="bg-[#FFFDF2] py-16 sm:py-22">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div {...reveal()}>
            <Calendar className="mx-auto h-10 w-10 text-[#1B5E3C]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#14261C] sm:text-4xl">
              {copy.homeCta.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-base text-[#455A4E]">
              {copy.homeCta.body}
            </p>
            <Link
              to="/demo/coaching/admission"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1B5E3C] px-8 py-4 text-base font-bold text-white hover:bg-[#14472D] transition-colors"
            >
              <span>{copy.homeCta.button}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </CoachingLayout>
  );
}
