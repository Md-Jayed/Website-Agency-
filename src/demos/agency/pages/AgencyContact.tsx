import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Info, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { AGENCY_BRAND, AGENCY_COPY } from '../agencyData';
import { AgencyLayout } from '../components/AgencyLayout';

export function AgencyContact() {
  const { lang } = useLanguage();
  const copy = AGENCY_COPY[lang].contactPage;
  const reduced = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectIndex, setProjectIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  const headingClass =
    lang === 'bn'
      ? 'font-semibold tracking-normal leading-[1.2]'
      : "font-['Instrument_Serif',serif] font-normal tracking-tight leading-[1.08]";

  const whatsappUrl = `https://wa.me/${AGENCY_BRAND.whatsappNumber}?text=${encodeURIComponent(
    copy.whatsappPrefill
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) next.name = copy.errors.name;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = copy.errors.email;
    }
    if (!message.trim()) next.message = copy.errors.message;
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#0B172A]/16 bg-white px-4 py-3 text-base text-[#0B172A] placeholder:text-[#94A3B8] focus:border-[#0D9488] focus:outline-none focus:ring-3 focus:ring-[#0D9488]/15';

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
              {copy.kicker}
            </p>
            <h1 className={`${headingClass} mt-4 text-4xl sm:text-6xl`}>
              {copy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {copy.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#0D9488]/25 bg-[#F0FDFA] p-4 text-sm font-medium text-[#134E4A]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
              <p>{copy.sampleBanner}</p>
            </div>

            <div className="rounded-3xl border border-[#0B172A]/10 bg-white p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="agency-success"
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={reduced ? undefined : { opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -10 }}
                    className="py-8 text-center"
                  >
                    <div className="mx-auto flex h-15 w-15 items-center justify-center rounded-full bg-[#E6F7F5] text-[#0D9488]">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 text-2xl font-semibold text-[#0B172A]">
                      {copy.successTitle}
                    </h2>
                    <p className="mx-auto mt-2 max-w-md text-base text-[#475569]">
                      {copy.successBody}
                    </p>
                    <p className="mt-4 inline-block rounded-lg border border-[#0D9488]/25 bg-[#F0FDFA] px-4 py-2 text-sm font-semibold text-[#0D9488]">
                      {copy.successDisclaimer}
                    </p>
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-full bg-[#0B172A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors cursor-pointer"
                      >
                        {copy.tryAgain}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="agency-form"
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
                          htmlFor="agency-name"
                          className="block text-sm font-semibold text-[#0B172A]"
                        >
                          {copy.nameLabel}
                        </label>
                        <input
                          id="agency-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder={copy.namePlaceholder}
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
                          htmlFor="agency-email"
                          className="block text-sm font-semibold text-[#0B172A]"
                        >
                          {copy.emailLabel}
                        </label>
                        <input
                          id="agency-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder={copy.emailPlaceholder}
                          className={inputClass}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-sm text-[#B42318]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="agency-project"
                        className="block text-sm font-semibold text-[#0B172A]"
                      >
                        {copy.projectLabel}
                      </label>
                      <select
                        id="agency-project"
                        value={projectIndex}
                        onChange={(e) => setProjectIndex(Number(e.target.value))}
                        className={inputClass}
                      >
                        {copy.projects.map((proj, idx) => (
                          <option key={proj} value={idx}>
                            {proj}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="agency-message"
                        className="block text-sm font-semibold text-[#0B172A]"
                      >
                        {copy.messageLabel}
                      </label>
                      <textarea
                        id="agency-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder={copy.messagePlaceholder}
                        className={inputClass}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-sm text-[#B42318]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-full bg-[#0B172A] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors cursor-pointer sm:w-auto"
                    >
                      {copy.submitLabel}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Direct contact options: WhatsApp & sample email */}
          <div className="space-y-5 lg:col-span-5">
            <h2 className="text-lg font-semibold text-[#0B172A]">
              {copy.directTitle}
            </h2>

            <div className="rounded-2xl border border-[#0B172A]/10 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F7F5] text-[#0D9488]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#0B172A]">
                {copy.whatsappTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {copy.whatsappDesc}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{copy.whatsappBtn}</span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#0B172A]/10 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF2F7] text-[#0B172A]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#0B172A]">
                {copy.emailCardTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {copy.emailCardDesc}
              </p>
              <a
                href={`mailto:${AGENCY_BRAND.sampleEmail}`}
                className="mt-4 inline-block text-sm font-semibold text-[#0D9488] hover:underline"
              >
                {AGENCY_BRAND.sampleEmail}
              </a>
            </div>

            <p className="px-1 text-xs text-[#64748B]">{copy.sampleNote}</p>
          </div>
        </div>
      </section>
    </AgencyLayout>
  );
}
