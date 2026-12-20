import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, Clock, Info } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { CLINIC_DOCTOR_IMAGE_MAP } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import { CLINIC_COPY, CLINIC_DOCTORS } from '../clinicData';
import { ClinicLayout } from '../components/ClinicLayout';

export function ClinicDoctors() {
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
              {copy.doctorsPage.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-5xl">
              {copy.doctorsPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#415B76] sm:text-lg">
              {copy.doctorsPage.subtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_DOCTORS.map((doctor, idx) => (
              <motion.article
                key={doctor.id}
                initial={reduced ? undefined : { opacity: 0, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#0F2942]/10 bg-white shadow-[0_12px_32px_-24px_rgba(15,41,66,0.28)]"
              >
                <DemoImage
                  imageKey={CLINIC_DOCTOR_IMAGE_MAP[doctor.id] ?? 'clinicDoctor1'}
                  alt={doctor.name[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full border-b border-[#0F2942]/8"
                  placeholderClassName="from-[#FFFFFF] via-[#EEF5FD] to-[#CFE4FA]"
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-xl font-bold text-[#0F2942]">
                      {doctor.name[lang]}
                    </h2>
                    <p className="mt-1 text-base font-medium text-[#1463C9]">
                      {doctor.specialty[lang]}
                    </p>

                    <div className="mt-5 space-y-2.5 border-t border-[#0F2942]/10 pt-4 text-sm text-[#415B76]">
                      <p className="flex items-start gap-2.5">
                        <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#1463C9]" aria-hidden="true" />
                        <span>
                          <span className="font-semibold text-[#0F2942]">
                            {copy.doctorsPage.daysLabel}:{' '}
                          </span>
                          {doctor.visitingDays[lang]}
                        </span>
                      </p>
                      <p className="flex items-start gap-2.5">
                        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1463C9]" aria-hidden="true" />
                        <span>
                          <span className="font-semibold text-[#0F2942]">
                            {copy.doctorsPage.timeLabel}:{' '}
                          </span>
                          {doctor.hours[lang]}
                        </span>
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/demo/clinic/appointment?doctor=${doctor.id}`}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1463C9] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0F4FA3] transition-colors"
                  >
                    <span>{copy.doctorsPage.bookCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#1463C9]/20 bg-[#F1F7FE] p-5 text-sm leading-relaxed text-[#2A4663]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1463C9]" aria-hidden="true" />
            <p>{copy.doctorsPage.sampleNote}</p>
          </div>
        </div>
      </section>
    </ClinicLayout>
  );
}
