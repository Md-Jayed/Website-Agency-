import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  Calendar,
  Clock,
  FlaskConical,
  Heart,
  ShieldPlus,
  Smile,
  Stethoscope,
} from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { CLINIC_DOCTOR_IMAGE_MAP } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import {
  CLINIC_COPY,
  CLINIC_DOCTORS,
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

export function ClinicHome() {
  const { lang } = useLanguage();
  const copy = CLINIC_COPY[lang];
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
    <ClinicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F1F7FE] via-[#F8FBFF] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold tracking-wide text-[#1463C9]">
              {copy.hero.kicker}
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[#0F2942] sm:text-5xl lg:text-[3.25rem]">
              {copy.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#415B76] sm:text-lg">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/demo/clinic/appointment"
                className="inline-flex items-center gap-2 rounded-full bg-[#1463C9] px-7 py-3.5 text-base font-semibold text-white shadow-[0_14px_30px_-14px_rgba(20,99,201,0.55)] hover:bg-[#0F4FA3] transition-colors"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/demo/clinic/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#0F2942]/18 bg-white px-6 py-3.5 text-base font-semibold text-[#0F2942] hover:border-[#1463C9]/50 hover:text-[#1463C9] transition-colors"
              >
                {copy.hero.secondaryCta}
              </Link>
            </div>

            <p className="mt-6 text-sm text-[#55708A]">{copy.hero.note}</p>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.97 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <DemoImage
              imageKey="clinicHero"
              alt={copy.hero.title}
              aspectClass="aspect-[4/3]"
              eager
              className="w-full rounded-3xl border border-[#1463C9]/15 shadow-[0_24px_48px_-24px_rgba(20,99,201,0.28)]"
              placeholderClassName="from-[#FFFFFF] via-[#E7F2FD] to-[#CFE4FA]"
            />
          </motion.div>
        </div>
      </section>

      {/* Services summary */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...reveal()}>
              <p className="text-sm font-semibold text-[#1463C9]">
                {copy.servicesSummary.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                {copy.servicesSummary.title}
              </h2>
              <p className="mt-3 max-w-xl text-base text-[#415B76]">
                {copy.servicesSummary.subtitle}
              </p>
            </motion.div>
            <Link
              to="/demo/clinic/services"
              className="inline-flex items-center gap-1.5 text-base font-semibold text-[#1463C9] hover:text-[#0F4FA3] transition-colors shrink-0"
            >
              <span>{copy.servicesSummary.seeAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CLINIC_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] ?? Stethoscope;
              return (
                <motion.div
                  key={service.id}
                  {...reveal(idx * 0.04)}
                  className="group flex flex-col justify-between rounded-2xl border border-[#0F2942]/10 bg-white p-6 transition-colors hover:border-[#1463C9]/40 hover:bg-[#F8FBFF]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F2FD] text-[#1463C9]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-[#6F8AA6]">
                        {service.index}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-[#0F2942]">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-[#415B76]">
                      {service.shortDesc[lang]}
                    </p>
                  </div>

                  {service.sampleFee !== undefined && (
                    <p className="mt-5 border-t border-[#0F2942]/8 pt-4 text-sm font-semibold text-[#1463C9]">
                      {copy.servicesPage.feeLabel}:{' '}
                      {formatClinicTaka(service.sampleFee, lang)}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why patients trust us */}
      <section className="bg-[#F1F7FE] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1463C9]">
              {copy.trust.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
              {copy.trust.title}
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.trust.items.map((item, idx) => (
              <motion.div
                key={item.num}
                {...reveal(idx * 0.05)}
                className="rounded-2xl border border-[#1463C9]/12 bg-white p-6"
              >
                <span className="text-sm font-bold text-[#1463C9]">
                  {item.num}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0F2942]">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#415B76]">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor highlights */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...reveal()}>
              <p className="text-sm font-semibold text-[#1463C9]">
                {copy.doctorsHighlight.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
                {copy.doctorsHighlight.title}
              </h2>
              <p className="mt-3 text-base text-[#415B76]">
                {copy.doctorsHighlight.subtitle}
              </p>
            </motion.div>
            <Link
              to="/demo/clinic/doctors"
              className="inline-flex items-center gap-1.5 text-base font-semibold text-[#1463C9] hover:text-[#0F4FA3] transition-colors shrink-0"
            >
              <span>{copy.doctorsHighlight.seeAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_DOCTORS.map((doctor, idx) => (
              <motion.article
                key={doctor.id}
                {...reveal(idx * 0.05)}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#0F2942]/10 bg-white"
              >
                <DemoImage
                  imageKey={CLINIC_DOCTOR_IMAGE_MAP[doctor.id] ?? 'clinicDoctor1'}
                  alt={doctor.name[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full border-b border-[#0F2942]/8"
                  placeholderClassName="from-[#FFFFFF] via-[#EEF5FD] to-[#CFE4FA]"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F2942]">
                      {doctor.name[lang]}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1463C9]">
                      {doctor.specialty[lang]}
                    </p>
                    <p className="mt-3 flex items-center gap-2 text-sm text-[#415B76]">
                      <Calendar className="h-4 w-4 shrink-0 text-[#1463C9]" aria-hidden="true" />
                      <span>{doctor.visitingDays[lang]}</span>
                    </p>
                  </div>

                  <Link
                    to={`/demo/clinic/appointment?doctor=${doctor.id}`}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#F1F7FE] px-4 py-2.5 text-sm font-semibold text-[#1463C9] hover:bg-[#1463C9] hover:text-white transition-colors"
                  >
                    {copy.doctorsHighlight.bookShort}
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Working hours */}
      <section className="bg-[#0F2942] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <motion.div {...reveal()} className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#8DC2FA]">
              {copy.hours.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              {copy.hours.title}
            </h2>
            <Link
              to="/demo/clinic/appointment"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1463C9] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#1E75E6] transition-colors"
            >
              <span>{copy.hours.cta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div {...reveal(0.08)} className="lg:col-span-7">
            <div className="divide-y divide-white/12 rounded-2xl border border-white/12 bg-white/5 px-6 sm:px-8">
              {copy.hours.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-2.5 text-base font-medium text-[#E6F1FC]">
                    <Clock className="h-4 w-4 text-[#8DC2FA] shrink-0" aria-hidden="true" />
                    <span>{row.label}</span>
                  </span>
                  <span className="text-base font-semibold text-white sm:text-right">
                    {row.time}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </ClinicLayout>
  );
}
