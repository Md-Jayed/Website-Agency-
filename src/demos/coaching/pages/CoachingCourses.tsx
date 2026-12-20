import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Info } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import {
  COACHING_COPY,
  COACHING_COURSES,
  formatCoachingTaka,
} from '../coachingData';
import { CoachingLayout } from '../components/CoachingLayout';

export function CoachingCourses() {
  const { lang } = useLanguage();
  const copy = COACHING_COPY[lang].coursesPage;
  const reduced = useReducedMotion();

  return (
    <CoachingLayout>
      <section className="bg-gradient-to-b from-[#EEF6F0] to-[#FBFDF9] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-bold text-[#1B5E3C]">{copy.kicker}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14261C] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#455A4E] sm:text-lg">
              {copy.subtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COACHING_COURSES.map((course, idx) => (
              <motion.article
                key={course.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#1B5E3C]/12 bg-white shadow-[0_14px_30px_-24px_rgba(27,94,60,0.3)]"
              >
                <div className="h-2 w-full" style={{ backgroundColor: course.accent }} />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-[#FFF7D6] px-2.5 py-1 text-xs font-bold text-[#8A5A00]">
                        {course.code}
                      </span>
                      <span className="text-xs font-semibold text-[#587062]">
                        {course.feeNote[lang]}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold text-[#14261C]">
                      {course.title[lang]}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#455A4E]">
                      {course.shortDesc[lang]}
                    </p>

                    <div className="mt-5 space-y-2.5 border-t border-[#1B5E3C]/10 pt-4 text-sm text-[#455A4E]">
                      <p className="flex items-center gap-2">
                        <Clock className="h-4 w-4 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
                        <span>
                          <span className="font-semibold text-[#14261C]">
                            {copy.durationLabel}:{' '}
                          </span>
                          {course.duration[lang]}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
                        <span>
                          <span className="font-semibold text-[#14261C]">
                            {copy.scheduleLabel}:{' '}
                          </span>
                          {course.schedule[lang]}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#1B5E3C]/10 pt-5">
                    <div>
                      <p className="text-xs text-[#587062]">{copy.feeLabel}</p>
                      <p className="text-xl font-bold text-[#1B5E3C]">
                        {formatCoachingTaka(course.fee, lang)}
                      </p>
                    </div>
                    <Link
                      to={`/demo/coaching/admission?course=${course.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B700] px-5 py-2.5 text-sm font-bold text-[#14261C] hover:bg-[#E0A700] transition-colors whitespace-nowrap"
                    >
                      <span>{copy.applyCta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#1B5E3C]/18 bg-[#EEF6F0] p-5 text-sm text-[#1F4230]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1B5E3C]" aria-hidden="true" />
            <p>{copy.sampleNote}</p>
          </div>
        </div>
      </section>
    </CoachingLayout>
  );
}
