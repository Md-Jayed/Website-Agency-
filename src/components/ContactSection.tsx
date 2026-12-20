import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG } from '../data/siteContent';
import { ActionButton } from './ActionButton';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedPlanId: string;
  onPlanChange: (planId: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  business: string;
  planId: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ selectedPlanId, onPlanChange }: ContactSectionProps) {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].contact;
  const pricingTiers = CONTENT[lang].pricing.tiers;
  const whatsappCopy = CONTENT[lang].whatsapp;

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    business: '',
    planId: selectedPlanId || 'business',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPlanId) {
      setValues((prev) => ({ ...prev, planId: selectedPlanId }));
    }
  }, [selectedPlanId]);

  const selectedTierLabel =
    pricingTiers.find((t) => t.id === values.planId)?.name ?? copy.customOption;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = copy.errors.name;
    }
    if (!values.email.trim()) {
      next.email = copy.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = copy.errors.emailInvalid;
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = copy.errors.message;
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrors({});
    setValues({
      name: '',
      email: '',
      business: '',
      planId: selectedPlanId || 'business',
      message: '',
    });
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    values.name
      ? whatsappCopy.dynamicPrefill(values.name, selectedTierLabel, values.message)
      : whatsappCopy.prefill
  )}`;

  const inputClasses =
    'w-full rounded-lg border border-white/12 bg-[#070A09] px-4 py-3 text-sm text-[#F2F6F4] placeholder-[#5F7268] transition-colors focus:border-[#34D399] focus:outline-none';

  return (
    <section id="contact" className="border-t border-white/8 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Context & Direct Channels */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#34D399]">
                {copy.kicker}
              </p>
              <h2
                className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F6F4] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {copy.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#9EB0A6]">
                {copy.subtitle}
              </p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-8">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0D1210] px-5 py-4 transition-colors hover:border-[#34D399]/40"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#6E8177]">{copy.emailLabel}</p>
                    <p className="text-sm font-medium text-[#F2F6F4]">
                      {SITE_CONFIG.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6E8177] group-hover:text-[#34D399] transition-colors" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0D1210] px-5 py-4 transition-colors hover:border-[#34D399]/40"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle
                    className="h-4 w-4 text-[#34D399]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#6E8177]">{copy.whatsappLabel}</p>
                    <p className="text-sm font-medium text-[#F2F6F4]">
                      {copy.whatsappTitle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6E8177] group-hover:text-[#34D399] transition-colors" />
              </a>

              <p className="pt-2 text-xs text-[#6E8177]">{copy.responseNote}</p>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0D1210] p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-start gap-5 py-6"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#34D399]/40 bg-[#10B981]/15">
                      <CheckCircle2 className="h-6 w-6 text-[#34D399]" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#F2F6F4]">
                        {copy.successTitle(values.name.split(' ')[0])}
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-sm sm:text-base leading-relaxed text-[#9EB0A6]">
                        {copy.successBody(selectedTierLabel)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <ActionButton href={whatsappUrl} variant="primary">
                        {copy.sendWhatsAppCta}
                      </ActionButton>
                      <ActionButton
                        type="button"
                        variant="secondary"
                        onClick={handleReset}
                      >
                        {copy.sendAnotherCta}
                      </ActionButton>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="flex items-baseline justify-between border-b border-white/8 pb-4">
                      <h3 className="font-display text-lg font-semibold text-[#F2F6F4]">
                        {copy.formHeading}
                      </h3>
                      <span className="text-xs text-[#6E8177]">
                        {copy.noObligation}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                        >
                          {copy.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={values.name}
                          onChange={(e) => {
                            setValues({ ...values, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder={copy.namePlaceholder}
                          className={inputClasses}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                        >
                          {copy.emailInputLabel}
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => {
                            setValues({ ...values, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder={copy.emailPlaceholder}
                          className={inputClasses}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-business"
                          className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                        >
                          {copy.businessLabel}
                        </label>
                        <input
                          id="contact-business"
                          type="text"
                          value={values.business}
                          onChange={(e) =>
                            setValues({ ...values, business: e.target.value })
                          }
                          placeholder={copy.businessPlaceholder}
                          className={inputClasses}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-plan"
                          className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                        >
                          {copy.packageLabel}
                        </label>
                        <select
                          id="contact-plan"
                          value={values.planId}
                          onChange={(e) => {
                            setValues({ ...values, planId: e.target.value });
                            onPlanChange(e.target.value);
                          }}
                          className={inputClasses}
                        >
                          {pricingTiers.map((tier) => (
                            <option key={tier.id} value={tier.id}>
                              {tier.name} ({tier.price})
                            </option>
                          ))}
                          <option value="custom">{copy.customOption}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                      >
                        {copy.messageLabel}
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={values.message}
                        onChange={(e) => {
                          setValues({ ...values, message: e.target.value });
                          if (errors.message)
                            setErrors({ ...errors, message: undefined });
                        }}
                        placeholder={copy.messagePlaceholder}
                        className={`${inputClasses} resize-y`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <ActionButton type="submit" variant="primary" fullWidth className="py-3">
                        {copy.submitLabel}
                      </ActionButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
