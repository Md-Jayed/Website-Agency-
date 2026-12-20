import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  FlaskConical,
  Heart,
  Info,
  ShieldPlus,
  Smile,
  Stethoscope,
} from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import {
  CLINIC_COPY,
  CLINIC_SERVICES,
  formatClinicTaka,
} from '../clinicData';
import { ClinicLayout } from '../components/ClinicLayout';

const SERVICE_ICONS: Record<string, typeof Stethoscope> = {
  general: Stethoscope,
  child: Baby,
  womens: Heart,
  diagnostics: FlaskConical,
  dental: Smile,
  emergency: ShieldPlus,
};

export function ClinicServices() {
  const { lang } = useLanguage();
  const copy = CLINIC_COPY[lang];
  const reduced = useReducedMotion();

  return (
    <ClinicLayout>
      <section className="bg-gradient-to-b from-[#F1F7FE] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-[#1463C9]">
              {copy.servicesPage.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-5xl">
              {copy.servicesPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#415B76] sm:text-lg">
              {copy.servicesPage.subtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLINIC_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] ?? Stethoscope;
              return (
                <motion.article
                  key={service.id}
                  initial={reduced ? undefined : { opacity: 0, y: 18 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between rounded-2xl border border-[#0F2942]/10 bg-white p-7 shadow-[0_12px_32px_-24px_rgba(15,41,66,0.28)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#E8F2FD] text-[#1463C9]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-bold text-[#6F8AA6]">
                        {service.index}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-[#0F2942]">
                      {service.title[lang]}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#415B76]">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#0F2942]/10 pt-5">
                    {service.sampleFee !== undefined && (
                      <p className="mb-4 flex items-baseline justify-between text-base">
                        <span className="text-[#415B76]">
                          {copy.servicesPage.feeLabel}
                        </span>
                        <span className="text-lg font-bold text-[#0F2942]">
                          {formatClinicTaka(service.sampleFee, lang)}
                        </span>
                      </p>
                    )}

                    <Link
                      to="/demo/clinic/appointment"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1463C9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F4FA3] transition-colors"
                    >
                      <span>{copy.servicesPage.bookService}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#1463C9]/20 bg-[#F1F7FE] p-5 text-sm leading-relaxed text-[#2A4663]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1463C9]" aria-hidden="true" />
            <p>{copy.servicesPage.sampleNote}</p>
          </div>
        </div>
      </section>
    </ClinicLayout>
  );
}
