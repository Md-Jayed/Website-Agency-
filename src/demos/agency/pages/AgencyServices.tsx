import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Info } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import {
  AGENCY_COPY,
  AGENCY_SERVICES,
  formatAgencyTaka,
} from '../agencyData';
import { AgencyLayout } from '../components/AgencyLayout';

export function AgencyServices() {
  const { lang } = useLanguage();
  const copy = AGENCY_COPY[lang];
  const reduced = useReducedMotion();

  const headingClass =
    lang === 'bn'
      ? 'font-semibold tracking-normal leading-[1.2]'
      : "font-['Instrument_Serif',serif] font-normal tracking-tight leading-[1.08]";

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
              {copy.servicesPage.kicker}
            </p>
            <h1 className={`${headingClass} mt-4 text-4xl sm:text-6xl`}>
              {copy.servicesPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {copy.servicesPage.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="space-y-8">
            {AGENCY_SERVICES.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid gap-6 rounded-3xl border border-[#0B172A]/10 bg-[#FAFBFD] p-7 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className="lg:col-span-6">
                  <span className="text-sm font-semibold text-[#0D9488]">
                    {service.index}
                  </span>
                  <h2
                    className={`${headingClass} mt-2 text-2xl text-[#0B172A] sm:text-4xl`}
                  >
                    {service.title[lang]}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    {service.description[lang]}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {copy.servicesPage.deliverablesLabel}
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#0B172A]">
                    {service.deliverables[lang].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <Check
                          className="h-4 w-4 shrink-0 text-[#0D9488]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col items-start gap-4 border-t border-[#0B172A]/10 pt-5 lg:col-span-2 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <div className="lg:text-right">
                    <p className="text-xs text-[#64748B]">
                      {copy.servicesPage.startingLabel}
                    </p>
                    <p className="mt-1 text-xl font-bold text-[#0B172A]">
                      {formatAgencyTaka(service.startingPrice, lang)}
                    </p>
                  </div>
                  <Link
                    to="/demo/agency/contact"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0B172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors whitespace-nowrap"
                  >
                    <span>{copy.servicesPage.inquireBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#0D9488]/20 bg-[#F0FDFA] p-5 text-sm text-[#134E4A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
            <p>{copy.servicesPage.sampleNote}</p>
          </div>
        </div>
      </section>
    </AgencyLayout>
  );
}
