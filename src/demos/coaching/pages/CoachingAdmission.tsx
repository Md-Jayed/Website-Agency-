import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { COACHING_COPY, COACHING_COURSES } from '../coachingData';
import { CoachingLayout } from '../components/CoachingLayout';

export function CoachingAdmission() {
  const { lang } = useLanguage();
  const copy = COACHING_COPY[lang].admissionPage;
  const reduced = useReducedMotion();
  const [searchParams] = useSearchParams();

  const courseFromUrl = searchParams.get('course');
  const initialCourseId = COACHING_COURSES.some((c) => c.id === courseFromUrl)
    ? (courseFromUrl as string)
    : COACHING_COURSES[0].id;

  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseId, setCourseId] = useState(initialCourseId);
  const [levelIndex, setLevelIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (courseFromUrl && COACHING_COURSES.some((c) => c.id === courseFromUrl)) {
      setCourseId(courseFromUrl);
    }
  }, [courseFromUrl]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; phone?: string } = {};
    if (!studentName.trim()) next.name = copy.errors.name;
    if (phone.replace(/\D/g, '').length < 8) next.phone = copy.errors.phone;
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setStudentName('');
    setPhone('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#1B5E3C]/18 bg-white px-4 py-3.5 text-base text-[#14261C] placeholder:text-[#7D9386] focus:border-[#1B5E3C] focus:outline-none focus:ring-3 focus:ring-[#1B5E3C]/15';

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

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Admission form */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#F5B700]/45 bg-[#FFF7D6] p-4 text-sm font-medium text-[#5C3D00]">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                <p>{copy.sampleBanner}</p>
              </div>

              <div className="rounded-3xl border border-[#1B5E3C]/12 bg-white p-6 shadow-[0_18px_40px_-28px_rgba(27,94,60,0.3)] sm:p-9">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="coach-success"
                      initial={reduced ? undefined : { opacity: 0, y: 10 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -10 }}
                      className="py-6 text-center"
                    >
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF6F0] text-[#1B5E3C]">
                        <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                      </div>
                      <h2 className="mt-5 text-2xl font-bold text-[#14261C]">
                        {copy.successTitle}
                      </h2>
                      <p className="mx-auto mt-2 max-w-md text-base text-[#455A4E]">
                        {copy.successBody}
                      </p>
                      <p className="mt-4 inline-block rounded-lg border border-[#1B5E3C]/20 bg-[#EEF6F0] px-4 py-2 text-sm font-bold text-[#1B5E3C]">
                        {copy.successDisclaimer}
                      </p>
                      <div className="mt-7">
                        <button
                          type="button"
                          onClick={handleReset}
                          className="rounded-full bg-[#1B5E3C] px-6 py-3 text-sm font-bold text-white hover:bg-[#14472D] transition-colors cursor-pointer"
                        >
                          {copy.tryAgain}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="coach-form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={reduced ? undefined : { opacity: 0 }}
                      animate={reduced ? undefined : { opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="coach-name"
                            className="block text-sm font-semibold text-[#14261C]"
                          >
                            {copy.studentNameLabel}
                          </label>
                          <input
                            id="coach-name"
                            type="text"
                            value={studentName}
                            onChange={(e) => {
                              setStudentName(e.target.value);
                              if (errors.name) {
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }
                            }}
                            placeholder={copy.studentNamePlaceholder}
                            className={inputClass}
                          />
                          {errors.name && (
                            <p className="mt-1.5 text-sm text-[#B42318]">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="coach-phone"
                            className="block text-sm font-semibold text-[#14261C]"
                          >
                            {copy.phoneLabel}
                          </label>
                          <input
                            id="coach-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              if (errors.phone) {
                                setErrors((prev) => ({ ...prev, phone: undefined }));
                              }
                            }}
                            placeholder={copy.phonePlaceholder}
                            className={inputClass}
                          />
                          {errors.phone && (
                            <p className="mt-1.5 text-sm text-[#B42318]">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="coach-course"
                            className="block text-sm font-semibold text-[#14261C]"
                          >
                            {copy.courseLabel}
                          </label>
                          <select
                            id="coach-course"
                            value={courseId}
                            onChange={(e) => setCourseId(e.target.value)}
                            className={inputClass}
                          >
                            {COACHING_COURSES.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.title[lang]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="coach-level"
                            className="block text-sm font-semibold text-[#14261C]"
                          >
                            {copy.levelLabel}
                          </label>
                          <select
                            id="coach-level"
                            value={levelIndex}
                            onChange={(e) => setLevelIndex(Number(e.target.value))}
                            className={inputClass}
                          >
                            {copy.levels.map((lvl, idx) => (
                              <option key={lvl} value={idx}>
                                {lvl}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="coach-msg"
                          className="block text-sm font-semibold text-[#14261C]"
                        >
                          {copy.messageLabel}
                        </label>
                        <textarea
                          id="coach-msg"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={copy.messagePlaceholder}
                          className={inputClass}
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center rounded-full bg-[#1B5E3C] px-7 py-4 text-base font-bold text-white hover:bg-[#14472D] transition-colors cursor-pointer sm:w-auto"
                      >
                        {copy.submitLabel}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Admission steps guide */}
            <aside className="lg:col-span-5">
              <div className="rounded-3xl bg-[#1B5E3C] p-7 text-white sm:p-8">
                <h2 className="text-2xl font-bold text-[#FDE047]">
                  {copy.stepsTitle}
                </h2>
                <ol className="mt-6 space-y-5">
                  {copy.steps.map((step) => (
                    <li key={step.num} className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5B700] text-sm font-bold text-[#14261C]">
                        {step.num}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#D6EBDD]">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </CoachingLayout>
  );
}
