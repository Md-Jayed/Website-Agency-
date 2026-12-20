import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../../context/LanguageContext';
import { GymLayout } from '../components/GymLayout';
import { TrainerAvatar } from '../components/GymVisuals';
import { GYM_COPY, GYM_TRAINERS } from '../gymData';

export function GymTrainers() {
  const { lang } = useLanguage();
  const copy = GYM_COPY[lang].trainersPage;
  const prefersReducedMotion = useReducedMotion();

  const headingClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Barlow_Condensed',sans-serif] uppercase tracking-wide";

  return (
    <GymLayout>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#FF7442]">
            {copy.kicker}
          </p>
          <h1
            className={`${headingClass} mt-1.5 text-4xl sm:text-5xl font-extrabold text-white`}
          >
            {copy.title}
          </h1>
          <p className="mt-3 text-base text-[#A1A7B3]">{copy.subtitle}</p>
          <p className="mt-2 text-xs text-[#7D8491]">{copy.sampleNote}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GYM_TRAINERS.map((trainer, idx) => (
            <motion.article
              key={trainer.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171A20] hover:border-[#FF5A1F]/45 transition-colors"
            >
              <TrainerAvatar initials={trainer.initials} accent={trainer.accent} />
              <div className="flex flex-1 flex-col p-6">
                <h2 className={`${headingClass} text-2xl font-bold text-white`}>
                  {trainer.name[lang]}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#FF7442]">
                  {trainer.focus[lang]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A1A7B3]">
                  {trainer.bio[lang]}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </GymLayout>
  );
}
