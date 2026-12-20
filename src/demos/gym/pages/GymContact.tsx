import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { GymLayout } from '../components/GymLayout';
import {
  GYM_BRAND,
  GYM_COPY,
  GYM_PLANS,
  GYM_TIMETABLE,
  formatGymTaka,
  type GymPlanId,
} from '../gymData';

export function GymContact() {
  const { lang } = useLanguage();
  const copy = GYM_COPY[lang].contactPage;
  const [searchParams] = useSearchParams();

  const paramPlan = searchParams.get('plan') as GymPlanId | null;
  const initialPlan: GymPlanId = GYM_PLANS.some((p) => p.id === paramPlan)
    ? (paramPlan as GymPlanId)
    : 'quarterly';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [planId, setPlanId] = useState<GymPlanId>(initialPlan);
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (paramPlan && GYM_PLANS.some((p) => p.id === paramPlan)) {
      setPlanId(paramPlan);
    }
  }, [paramPlan]);

  const headingClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Barlow_Condensed',sans-serif] uppercase tracking-wide";

  const whatsappUrl = `https://wa.me/${GYM_BRAND.whatsappNumber}?text=${encodeURIComponent(
    copy.whatsappPrefill
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; phone?: string } = {};
    if (!name.trim()) next.name = copy.errors.name;
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      next.phone = copy.errors.phone;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setErrors({});
  };

  const inputClass =
    'w-full rounded-lg border border-white/15 bg-[#0E1013] px-4 py-3 text-sm text-white placeholder-[#6B7280] focus:border-[#FF5A1F] focus:outline-none transition-colors';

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
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Join Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#171A20] p-6 sm:p-8">
              <p className="mb-5 rounded-lg border border-[#FF5A1F]/30 bg-[#FF5A1F]/10 px-3.5 py-2 text-xs font-medium text-[#FFB499]">
                {copy.sampleNotice}
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="gym-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-6 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-11 w-11 text-[#FF5A1F]" />
                    <h2 className={`${headingClass} mt-3 text-2xl font-bold text-white`}>
                      {copy.successTitle}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A1A7B3]">
                      {copy.successBody}
                    </p>
                    <p className="mt-3 inline-flex rounded-sm bg-[#FF5A1F]/15 px-3 py-1 text-xs font-semibold text-[#FF7442]">
                      {copy.successDisclaimer}
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={resetForm}
                        className="rounded-md bg-[#FF5A1F] px-6 py-2.5 text-sm font-bold text-[#140904] cursor-pointer"
                      >
                        {copy.tryAgain}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="gym-form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div>
                      <label
                        htmlFor="gym-name"
                        className="mb-1.5 block text-xs font-semibold text-[#D1D5DB]"
                      >
                        {copy.nameLabel}
                      </label>
                      <input
                        id="gym-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder={copy.namePlaceholder}
                        className={inputClass}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="gym-phone"
                        className="mb-1.5 block text-xs font-semibold text-[#D1D5DB]"
                      >
                        {copy.phoneLabel}
                      </label>
                      <input
                        id="gym-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone)
                            setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder={copy.phonePlaceholder}
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-400" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="gym-plan"
                        className="mb-1.5 block text-xs font-semibold text-[#D1D5DB]"
                      >
                        {copy.planLabel}
                      </label>
                      <select
                        id="gym-plan"
                        value={planId}
                        onChange={(e) => setPlanId(e.target.value as GymPlanId)}
                        className={inputClass}
                      >
                        {GYM_PLANS.map((plan) => (
                          <option key={plan.id} value={plan.id}>
                            {plan.name[lang]} — {formatGymTaka(plan.price, lang)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full rounded-md bg-[#FF5A1F] px-6 py-3.5 text-sm font-bold text-[#140904] hover:bg-[#FF7442] transition-colors cursor-pointer"
                    >
                      {copy.submitLabel}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Timetable + Opening Hours + WhatsApp */}
          <div className="lg:col-span-7 space-y-6">
            {/* Weekly Class Timetable */}
            <div className="rounded-2xl border border-white/10 bg-[#171A20] p-6 sm:p-7">
              <h2 className={`${headingClass} text-2xl font-bold text-white`}>
                {copy.timetableHeading}
              </h2>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/12 text-xs font-semibold text-[#FF7442]">
                      <th className="py-2.5 pr-4">{copy.dayCol}</th>
                      <th className="py-2.5 pr-4">{copy.morningCol}</th>
                      <th className="py-2.5 pr-4">{copy.eveningCol}</th>
                      <th className="py-2.5">{copy.nightCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8 text-[#D1D5DB]">
                    {GYM_TIMETABLE.map((row) => (
                      <tr key={row.day.en}>
                        <td className="py-3.5 pr-4 font-semibold text-white whitespace-nowrap">
                          {row.day[lang]}
                        </td>
                        <td className="py-3.5 pr-4">{row.morning[lang]}</td>
                        <td className="py-3.5 pr-4">{row.evening[lang]}</td>
                        <td className="py-3.5">{row.night[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Opening Hours + WhatsApp */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#171A20] p-6">
                <div className="flex items-center gap-2 text-[#FF7442]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <h3 className="text-sm font-bold text-white">
                    {copy.hoursHeading}
                  </h3>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-[#A1A7B3]">
                  {copy.hoursLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#25D366]/35 bg-[#102116] p-6 hover:border-[#25D366] transition-colors"
              >
                <div className="flex items-center gap-2 text-[#25D366]">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    {copy.whatsappLabel}
                  </span>
                </div>
                <p className="mt-4 text-base font-semibold text-white">
                  {copy.whatsappTitle}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </GymLayout>
  );
}
