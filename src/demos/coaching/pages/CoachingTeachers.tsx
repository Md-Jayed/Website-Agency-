import { motion, useReducedMotion } from 'framer-motion';
import { Award, Info } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { COACHING_TEACHER_IMAGE_MAP } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import { COACHING_COPY, COACHING_TEACHERS } from '../coachingData';
import { CoachingLayout } from '../components/CoachingLayout';

export function CoachingTeachers() {
  const { lang } = useLanguage();
  const copy = COACHING_COPY[lang].teachersPage;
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

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COACHING_TEACHERS.map((teacher, idx) => (
              <motion.article
                key={teacher.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="overflow-hidden rounded-3xl border border-[#1B5E3C]/12 bg-white shadow-[0_14px_30px_-24px_rgba(27,94,60,0.28)]"
              >
                <DemoImage
                  imageKey={COACHING_TEACHER_IMAGE_MAP[teacher.id] ?? 'coachingTeacher1'}
                  alt={teacher.name[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full border-b border-[#1B5E3C]/10"
                  placeholderClassName="from-[#FFFDF5] via-[#EEF6F0] to-[#D8ECDF]"
                />
                <div className="p-6">
                  <h2 className="text-xl font-bold text-[#14261C]">
                    {teacher.name[lang]}
                  </h2>
                  <p className="mt-1 text-base font-semibold text-[#1B5E3C]">
                    {teacher.subject[lang]}
                  </p>
                  <p className="mt-3 flex items-center gap-2 border-t border-[#1B5E3C]/10 pt-3.5 text-sm text-[#455A4E]">
                    <Award className="h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                    <span>{teacher.experience[lang]}</span>
                  </p>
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
