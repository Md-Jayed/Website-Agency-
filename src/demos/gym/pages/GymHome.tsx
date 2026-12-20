import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { GymLayout } from '../components/GymLayout';
import { DemoImage } from '../../../components/DemoImage';
import { GYM_TRAINER_IMAGE_KEYS } from '../../../data/demoImages';
import {
  GYM_CLASSES,
  GYM_COPY,
  GYM_PLANS,
  GYM_TRAINERS,
  formatGymTaka,
} from '../gymData';

export function GymHome() {
  const { lang } = useLanguage();
  const copy = GYM_COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  const headingClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Barlow_Condensed',sans-serif] uppercase tracking-wide";

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 as const },
        transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <GymLayout>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-22">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-bold tracking-wider text-[#FF7442]">
              {copy.hero.kicker}
            </p>
            <h1
              className={`${headingClass} mt-3 font-extrabold text-white leading-[1.04]`}
              style={{
                fontSize:
                  lang === 'bn'
                    ? 'clamp(2.3rem, 4.4vw, 3.8rem)'
                    : 'clamp(2.9rem, 5.8vw, 4.9rem)',
                textWrap: 'balance',
              }}
            >
              {copy.hero.title}
            </h1>
            <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#A1A7B3]">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/demo/gym/contact"
                className="inline-flex items-center gap-2 rounded-md bg-[#FF5A1F] px-7 py-3.5 text-sm font-bold text-[#140904] hover:bg-[#FF7442] transition-colors whitespace-nowrap"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/demo/gym/plans"
                className="inline-flex items-center rounded-md border border-white/18 bg-[#171A20] px-6 py-3.5 text-sm font-semibold text-white hover:border-[#FF5A1F]/60 transition-colors whitespace-nowrap"
              >
                {copy.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-6 text-xs text-[#7D8491]">{copy.hero.note}</p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <DemoImage
              imageKey="gymHero"
              alt={copy.hero.title}
              aspectClass="aspect-[4/3] sm:aspect-[5/4]"
              eager
              className="rounded-2xl border border-white/10 shadow-[0_24px_56px_-22px_rgba(0,0,0,0.85)]"
              placeholderClassName="from-[#232832] via-[#171A20] to-[#0E1013]"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-white/10 bg-[#14171D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...revealProps} className="max-w-xl">
            <p className="text-xs font-bold tracking-wider text-[#FF7442]">
              {copy.whyUs.kicker}
            </p>
            <h2
              className={`${headingClass} mt-1.5 text-3xl sm:text-4xl font-bold text-white`}
            >
              {copy.whyUs.title}
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.whyUs.items.map((item) => (
              <div
                key={item.num}
                className="rounded-xl border border-white/10 bg-[#0E1013] p-6"
              >
                <span className="text-xs font-bold tabular-nums text-[#FF5A1F]">
                  {item.num}.
                </span>
                <h3 className="mt-2.5 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Types */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <motion.div {...revealProps} className="max-w-xl">
          <p className="text-xs font-bold tracking-wider text-[#FF7442]">
            {copy.classes.kicker}
          </p>
          <h2
            className={`${headingClass} mt-1.5 text-3xl sm:text-4xl font-bold text-white`}
          >
            {copy.classes.title}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#A1A7B3]">
            {copy.classes.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GYM_CLASSES.map((cls) => (
            <div
              key={cls.index}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#171A20] p-6 hover:border-[#FF5A1F]/50 transition-colors"
            >
              <div>
                <p className="text-xs font-bold tabular-nums text-[#FF7442]">
                  {cls.index}.
                </p>
                <h3 className={`${headingClass} mt-2 text-2xl font-bold text-white`}>
                  {cls.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                  {cls.description[lang]}
                </p>
              </div>
              <p className="mt-5 border-t border-white/10 pt-3 text-xs font-medium text-[#D1D5DB]">
                {cls.level[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Membership Preview */}
      <section className="border-y border-white/10 bg-[#14171D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#FF7442]">
                {copy.plansPreview.kicker}
              </p>
              <h2
                className={`${headingClass} mt-1.5 text-3xl sm:text-4xl font-bold text-white`}
              >
                {copy.plansPreview.title}
              </h2>
            </div>
            <Link
              to="/demo/gym/plans"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF7442] hover:text-white transition-colors"
            >
              <span>{copy.plansPreview.seeAllPlans}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {GYM_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${
                  plan.popular
                    ? 'border-[#FF5A1F] bg-[#1B1615]'
                    : 'border-white/10 bg-[#0E1013]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className={`${headingClass} text-2xl font-bold text-white`}>
                      {plan.name[lang]}
                    </h3>
                    {plan.popular && (
                      <span className="text-xs font-bold text-[#FF7442]">
                        {copy.plansPreview.popularLabel}
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-bold tabular-nums text-white">
                      {formatGymTaka(plan.price, lang)}
                    </span>
                    <span className="text-xs text-[#8F96A3]">
                      {plan.duration[lang]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#A1A7B3]">
                    {plan.summary[lang]}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-[#E5E7EB]">
                    {plan.features[lang].slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/demo/gym/contact?plan=${plan.id}`}
                  className={`mt-7 inline-flex w-full items-center justify-center rounded-md px-5 py-2.5 text-sm font-bold transition-colors ${
                    plan.popular
                      ? 'bg-[#FF5A1F] text-[#140904] hover:bg-[#FF7442]'
                      : 'border border-white/15 bg-[#171A20] text-white hover:border-[#FF5A1F]/60'
                  }`}
                >
                  {copy.plansPreview.choosePlan}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#FF7442]">
              {copy.trainersPreview.kicker}
            </p>
            <h2
              className={`${headingClass} mt-1.5 text-3xl sm:text-4xl font-bold text-white`}
            >
              {copy.trainersPreview.title}
            </h2>
            <p className="mt-1 text-xs text-[#7D8491]">
              {copy.trainersPreview.subtitle}
            </p>
          </div>
          <Link
            to="/demo/gym/trainers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF7442] hover:text-white transition-colors"
          >
            <span>{copy.trainersPreview.meetAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GYM_TRAINERS.map((trainer, idx) => (
            <div
              key={trainer.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#171A20]"
            >
              <DemoImage
                imageKey={GYM_TRAINER_IMAGE_KEYS[idx % GYM_TRAINER_IMAGE_KEYS.length]}
                alt={trainer.name[lang]}
                aspectClass="aspect-[4/3]"
                className="w-full border-b border-white/8"
                placeholderClassName="from-[#232832] via-[#171A20] to-[#111318]"
              />
              <div className="p-5">
                <h3 className="text-base font-semibold text-white">
                  {trainer.name[lang]}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#FF7442]">
                  {trainer.focus[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-[#FF5A1F] p-8 text-[#140904] sm:p-10 md:flex-row md:items-center">
          <div>
            <h2
              className={`${headingClass} text-3xl sm:text-4xl font-extrabold leading-tight`}
            >
              {copy.ctaBanner.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#2A1006]">
              {copy.ctaBanner.body}
            </p>
          </div>
          <Link
            to="/demo/gym/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#0E1013] px-7 py-3.5 text-sm font-bold text-white hover:bg-[#1F242D] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{copy.ctaBanner.button}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </GymLayout>
  );
}
