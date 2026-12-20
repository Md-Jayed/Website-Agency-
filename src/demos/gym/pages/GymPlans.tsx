import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { GymLayout } from '../components/GymLayout';
import { GYM_COPY, GYM_PLANS, formatGymTaka } from '../gymData';

export function GymPlans() {
  const { lang } = useLanguage();
  const copy = GYM_COPY[lang];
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
            {copy.plansPage.kicker}
          </p>
          <h1
            className={`${headingClass} mt-1.5 text-4xl sm:text-5xl font-extrabold text-white`}
          >
            {copy.plansPage.title}
          </h1>
          <p className="mt-3 text-base text-[#A1A7B3]">
            {copy.plansPage.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {GYM_PLANS.map((plan, idx) => (
            <motion.article
              key={plan.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 ${
                plan.popular
                  ? 'border-[#FF5A1F] bg-[#1C1615] shadow-[0_0_0_1px_rgba(255,90,31,0.22),0_18px_42px_-20px_rgba(255,90,31,0.45)]'
                  : 'border-white/10 bg-[#171A20]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h2 className={`${headingClass} text-3xl font-bold text-white`}>
                    {plan.name[lang]}
                  </h2>
                  {plan.popular && (
                    <span className="rounded-sm bg-[#FF5A1F] px-2.5 py-0.5 text-xs font-bold text-[#140904] whitespace-nowrap">
                      {copy.plansPreview.popularLabel}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-baseline gap-2 border-b border-white/10 pb-6">
                  <span className="text-4xl font-bold tabular-nums text-white">
                    {formatGymTaka(plan.price, lang)}
                  </span>
                  <span className="text-xs text-[#9CA3AF]">
                    {plan.duration[lang]}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#A1A7B3]">
                  {plan.summary[lang]}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-[#E5E7EB]">
                  {plan.features[lang].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/demo/gym/contact?plan=${plan.id}`}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-md px-5 py-3 text-sm font-bold transition-colors ${
                  plan.popular
                    ? 'bg-[#FF5A1F] text-[#140904] hover:bg-[#FF7442]'
                    : 'border border-white/18 bg-[#0E1013] text-white hover:border-[#FF5A1F]'
                }`}
              >
                {copy.plansPreview.choosePlan}
              </Link>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#7D8491]">
          {copy.plansPage.sampleNote}
        </p>
      </section>
    </GymLayout>
  );
}
