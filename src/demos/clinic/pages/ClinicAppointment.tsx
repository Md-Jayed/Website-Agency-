import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Calendar, CheckCircle2, Info, UserCheck } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { CLINIC_COPY, CLINIC_DOCTORS } from '../clinicData';
import { ClinicLayout } from '../components/ClinicLayout';

export function ClinicAppointment() {
  const { lang } = useLanguage();
  const copy = CLINIC_COPY[lang];
  const formCopy = copy.appointmentPage;
  const reduced = useReducedMotion();
  const [searchParams] = useSearchParams();

  const doctorFromUrl = searchParams.get('doctor');
  const initialDoctorId = CLINIC_DOCTORS.some((d) => d.id === doctorFromUrl)
    ? (doctorFromUrl as string)
    : CLINIC_DOCTORS[0].id;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [dayIndex, setDayIndex] = useState(0);
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (doctorFromUrl && CLINIC_DOCTORS.some((d) => d.id === doctorFromUrl)) {
      setDoctorId(doctorFromUrl);
    }
  }, [doctorFromUrl]);

  const selectedDoctor =
    CLINIC_DOCTORS.find((d) => d.id === doctorId) ?? CLINIC_DOCTORS[0];
  const selectedDay = formCopy.days[dayIndex] ?? formCopy.days[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (!name.trim()) {
      nextErrors.name = formCopy.errors.name;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      nextErrors.phone = formCopy.errors.phone;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setNote('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <ClinicLayout>
      <section className="bg-gradient-to-b from-[#F1F7FE] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm font-semibold text-[#1463C9]">
              {formCopy.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F2942] sm:text-5xl">
              {formCopy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#415B76] sm:text-lg">
              {formCopy.subtitle}
            </p>
          </motion.div>

          <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#1463C9]/25 bg-[#EBF4FE] p-4 text-sm font-medium leading-relaxed text-[#0F3F7A]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1463C9]" aria-hidden="true" />
            <p>{formCopy.sampleBanner}</p>
          </div>

          <div className="mt-7 overflow-hidden rounded-3xl border border-[#0F2942]/10 bg-white p-6 shadow-[0_20px_48px_-28px_rgba(15,41,66,0.28)] sm:p-9">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="clinic-success"
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="py-4 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E8F2FD] text-[#1463C9]">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>

                  <h2 className="mt-5 text-2xl font-bold text-[#0F2942]">
                    {formCopy.successTitle}
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#415B76]">
                    {formCopy.successBody}
                  </p>

                  <p className="mt-4 inline-block rounded-lg border border-[#1463C9]/25 bg-[#F1F7FE] px-4 py-2 text-sm font-semibold text-[#1463C9]">
                    {formCopy.successDisclaimer}
                  </p>

                  <div className="mx-auto mt-7 grid max-w-md gap-3 rounded-2xl border border-[#0F2942]/10 bg-[#F8FBFF] p-5 text-left text-sm sm:grid-cols-2">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#55708A]">
                        <UserCheck className="h-3.5 w-3.5 text-[#1463C9]" aria-hidden="true" />
                        {formCopy.doctorSummary}
                      </p>
                      <p className="mt-1 font-bold text-[#0F2942]">
                        {selectedDoctor.name[lang]}
                      </p>
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#55708A]">
                        <Calendar className="h-3.5 w-3.5 text-[#1463C9]" aria-hidden="true" />
                        {formCopy.daySummary}
                      </p>
                      <p className="mt-1 font-bold text-[#0F2942]">
                        {selectedDay}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center justify-center rounded-full border border-[#0F2942]/18 px-6 py-3 text-sm font-semibold text-[#0F2942] hover:border-[#1463C9] hover:text-[#1463C9] transition-colors cursor-pointer"
                  >
                    {formCopy.tryAgain}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="clinic-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={reduced ? undefined : { opacity: 0 }}
                  animate={reduced ? undefined : { opacity: 1 }}
                  exit={reduced ? undefined : { opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="clinic-name"
                        className="block text-sm font-semibold text-[#0F2942]"
                      >
                        {formCopy.nameLabel}
                      </label>
                      <input
                        id="clinic-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={formCopy.namePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#0F2942]/18 bg-white px-4 py-3.5 text-base text-[#0F2942] placeholder:text-[#7D95AE] focus:border-[#1463C9] focus:outline-none focus:ring-3 focus:ring-[#1463C9]/15"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-sm font-medium text-[#B42318]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="clinic-phone"
                        className="block text-sm font-semibold text-[#0F2942]"
                      >
                        {formCopy.phoneLabel}
                      </label>
                      <input
                        id="clinic-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder={formCopy.phonePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#0F2942]/18 bg-white px-4 py-3.5 text-base text-[#0F2942] placeholder:text-[#7D95AE] focus:border-[#1463C9] focus:outline-none focus:ring-3 focus:ring-[#1463C9]/15"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-sm font-medium text-[#B42318]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="clinic-doctor"
                        className="block text-sm font-semibold text-[#0F2942]"
                      >
                        {formCopy.doctorLabel}
                      </label>
                      <select
                        id="clinic-doctor"
                        value={doctorId}
                        onChange={(e) => setDoctorId(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#0F2942]/18 bg-white px-4 py-3.5 text-base text-[#0F2942] focus:border-[#1463C9] focus:outline-none focus:ring-3 focus:ring-[#1463C9]/15"
                      >
                        {CLINIC_DOCTORS.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name[lang]} — {doc.specialty[lang]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="clinic-day"
                        className="block text-sm font-semibold text-[#0F2942]"
                      >
                        {formCopy.dayLabel}
                      </label>
                      <select
                        id="clinic-day"
                        value={dayIndex}
                        onChange={(e) => setDayIndex(Number(e.target.value))}
                        className="mt-2 w-full rounded-xl border border-[#0F2942]/18 bg-white px-4 py-3.5 text-base text-[#0F2942] focus:border-[#1463C9] focus:outline-none focus:ring-3 focus:ring-[#1463C9]/15"
                      >
                        {formCopy.days.map((day, index) => (
                          <option key={day} value={index}>
                            {day}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="clinic-note"
                      className="block text-sm font-semibold text-[#0F2942]"
                    >
                      {formCopy.noteLabel}
                    </label>
                    <textarea
                      id="clinic-note"
                      rows={4}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={formCopy.notePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#0F2942]/18 bg-white px-4 py-3.5 text-base text-[#0F2942] placeholder:text-[#7D95AE] focus:border-[#1463C9] focus:outline-none focus:ring-3 focus:ring-[#1463C9]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#1463C9] px-7 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-14px_rgba(20,99,201,0.55)] hover:bg-[#0F4FA3] transition-colors cursor-pointer sm:w-auto"
                  >
                    {formCopy.submitLabel}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </ClinicLayout>
  );
}
