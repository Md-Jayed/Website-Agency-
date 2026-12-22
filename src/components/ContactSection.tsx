import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG } from '../data/siteContent';
import { ActionButton } from './ActionButton';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedPlanId: string;
  onPlanChange: (planId: string) => void;
  wantsDemo?: boolean;
  onWantsDemoChange?: (checked: boolean) => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  business: string;
  planId: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  business?: string;
  message?: string;
}

const BANGLA_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function toEnglishDigits(input: string): string {
  return input.replace(/[০-৯]/g, (digit) => BANGLA_DIGITS[digit] ?? digit);
}

function normalizePhone(input: string): string {
  return toEnglishDigits(input).replace(/[\s-]/g, '');
}

function isValidBangladeshPhone(normalized: string): boolean {
  return /^01\d{9}$/.test(normalized) || /^\+880\d{10}$/.test(normalized);
}

const KNOWN_PAGE_KEYWORDS =
  /(facebook|fb\.com|fb\.me|instagram|youtube|youtu\.be|tiktok|linkedin|whatsapp|wa\.me|twitter|x\.com|behance|dribbble)/i;

function isValidPageLink(input: string): boolean {
  const trimmed = input.trim();
  if (trimmed.length < 4) return false;
  const hasDot = trimmed.includes('.') && !trimmed.startsWith('.') && !trimmed.endsWith('.');
  if (hasDot && !/\s/.test(trimmed)) return true;
  if (KNOWN_PAGE_KEYWORDS.test(trimmed)) return true;
  return false;
}

function normalizePageLink(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

function CopyChip({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
        copied
          ? 'border-[#34D399]/50 bg-[#10B981]/15 text-[#34D399]'
          : 'border-white/12 bg-white/5 text-[#C8D4CD] hover:border-[#34D399]/40 hover:text-white'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" aria-hidden="true" />
          Copy
        </>
      )}
    </button>
  );
}

export function ContactSection({
  selectedPlanId,
  onPlanChange,
  wantsDemo: controlledWantsDemo,
  onWantsDemoChange,
}: ContactSectionProps) {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].contact;
  const pricingTiers = CONTENT[lang].pricing.tiers;
  const whatsappCopy = CONTENT[lang].whatsapp;

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    business: '',
    planId: selectedPlanId || 'business',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [internalWantsDemo, setInternalWantsDemo] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    planLabel: string;
    message: string;
    wantsDemo: boolean;
  } | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownLeft]);

  const wantsDemo =
    controlledWantsDemo !== undefined ? controlledWantsDemo : internalWantsDemo;
  const setWantsDemo = (next: boolean) => {
    setInternalWantsDemo(next);
    onWantsDemoChange?.(next);
  };

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const businessRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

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

    const cleanedPhone = normalizePhone(values.phone);
    if (!cleanedPhone) {
      next.phone = copy.errors.phoneRequired;
    } else if (!isValidBangladeshPhone(cleanedPhone)) {
      next.phone = copy.errors.phoneInvalid;
    }

    if (!values.email.trim()) {
      next.email = copy.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = copy.errors.emailInvalid;
    }

    if (!isValidPageLink(values.business)) {
      next.business = copy.errors.businessRequired;
    }

    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = copy.errors.message;
    }
    return next;
  };

  const focusFirstInvalid = (validation: FormErrors) => {
    if (validation.name) {
      nameRef.current?.focus();
    } else if (validation.phone) {
      phoneRef.current?.focus();
    } else if (validation.email) {
      emailRef.current?.focus();
    } else if (validation.business) {
      businessRef.current?.focus();
    } else if (validation.message) {
      messageRef.current?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSending || cooldownLeft > 0) return;

    setSendError(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      focusFirstInvalid(validation);
      return;
    }

    const sheetsUrl = import.meta.env.VITE_SHEETS_URL?.trim();
    if (!sheetsUrl) {
      setSendError(
        lang === 'bn'
          ? 'ফর্মটি এখন সাময়িকভাবে কাজ করছে না। দয়া করে সরাসরি হোয়াটসঅ্যাপে মেসেজ করুন।'
          : 'The form is temporarily unavailable. Please message us directly on WhatsApp.'
      );
      return;
    }

    const cleanName = values.name.trim();
    const cleanPhone = normalizePhone(values.phone);
    const cleanEmail = values.email.trim();
    const cleanBusiness = normalizePageLink(values.business);
    const cleanMessage = values.message.trim();
    const demoFlag = wantsDemo;

    const payload = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      business: cleanBusiness,
      service: selectedTierLabel,
      message: cleanMessage,
      wantsDemo: demoFlag ? 'yes' : 'no',
      language: lang,
      page: window.location.pathname,
      website: honeypot,
    };

    submittingRef.current = true;
    setIsSending(true);
    try {
      await fetch(sheetsUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
    } catch {
      submittingRef.current = false;
      setIsSending(false);
      setSendError(
        lang === 'bn'
          ? 'মেসেজ পাঠাতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন অথবা নিচের হোয়াটসঅ্যাপ বাটনে মেসেজ করুন।'
          : 'Could not send your message right now. Please try again or reach us on WhatsApp below.'
      );
      return;
    }

    submittingRef.current = false;
    setIsSending(false);
    setSubmittedSnapshot({
      name: cleanName,
      planLabel: selectedTierLabel,
      message: cleanMessage,
      wantsDemo: demoFlag,
    });
    setValues({
      name: '',
      phone: '',
      email: '',
      business: '',
      planId: selectedPlanId || 'business',
      message: '',
    });
    setHoneypot('');
    setWantsDemo(false);
    setErrors({});
    setCooldownLeft(30);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedSnapshot(null);
    setSendError(null);
    setErrors({});
  };

  const directWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDirectMessage
  )}`;

  const displayName = submittedSnapshot?.name ?? values.name;
  const displayPlan = submittedSnapshot?.planLabel ?? selectedTierLabel;
  const displayMessage = submittedSnapshot?.message ?? values.message;
  const displayWantsDemo = submittedSnapshot?.wantsDemo ?? wantsDemo;

  const demoWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi Zairasoft, I paid ৳500 for my website demo. My name is ${displayName.trim() || ''}`.trim()
  )}`;

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    displayName
      ? whatsappCopy.dynamicPrefill(displayName, displayPlan, displayMessage)
      : SITE_CONFIG.whatsappDirectMessage
  )}`;

  const inputClasses =
    'w-full rounded-lg border border-white/12 bg-[#070A09] px-4 py-3 text-sm text-[#F2F6F4] placeholder-[#5F7268] transition-colors focus:border-[#34D399] focus:outline-none';
  const invalidInputClasses =
    'border-rose-400/75 focus:border-rose-400';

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

            <div className="space-y-3.5 border-t border-white/10 pt-8">
              {/* WhatsApp Card */}
              <div className="rounded-xl border border-white/10 bg-[#0D1210] p-5 transition-colors hover:border-[#25D366]/45">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#25D366]/30 bg-[#25D366]/12">
                    <MessageCircle
                      className="h-4 w-4 text-[#25D366]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6E8177]">
                      হোয়াটসঅ্যাপ · WhatsApp
                    </p>
                    <p className="mt-0.5 text-xs text-[#9EB0A6]">
                      সরাসরি কথা বলতে মেসেজ করুন · Message us directly
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <a
                        href={directWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#F2F6F4] hover:text-[#25D366] transition-colors tabular-nums"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <CopyChip
                        value={SITE_CONFIG.phoneDisplay}
                        label="Copy WhatsApp number"
                      />
                    </div>
                  </div>
                </div>
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#04140B] transition-colors hover:bg-[#1EBE5D]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp-এ মেসেজ করুন / Message on WhatsApp</span>
                </a>
              </div>

              {/* Phone Card */}
              <div className="rounded-xl border border-white/10 bg-[#0D1210] px-5 py-4 transition-colors hover:border-[#34D399]/40">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#34D399]/25 bg-[#10B981]/10">
                    <Phone className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6E8177]">ফোন · Phone</p>
                    <p className="mt-0.5 text-xs text-[#9EB0A6]">
                      ফোনে কথা বলতে চাইলে কল করুন · Prefer a quick call?
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`tel:${SITE_CONFIG.phoneHref}`}
                          className="text-sm font-semibold text-[#F2F6F4] hover:text-[#34D399] transition-colors tabular-nums"
                        >
                          {SITE_CONFIG.phoneDisplay}
                        </a>
                        <CopyChip
                          value={SITE_CONFIG.phoneDisplay}
                          label="Copy phone number"
                        />
                      </div>
                      <a
                        href={`tel:${SITE_CONFIG.phoneHref}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#34D399] hover:text-[#6EE7B7] transition-colors"
                      >
                        কল করুন / Call us
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="rounded-xl border border-white/10 bg-[#0D1210] px-5 py-4 transition-colors hover:border-[#34D399]/40">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#34D399]/25 bg-[#10B981]/10">
                    <Mail className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#6E8177]">ইমেইল · Email</p>
                    <p className="mt-0.5 text-xs text-[#9EB0A6]">
                      কাজের বিস্তারিত লিখতে ইমেইল করুন · Send us your details
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="break-all text-sm font-semibold text-[#F2F6F4] hover:text-[#34D399] transition-colors"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      <CopyChip
                        value={SITE_CONFIG.email}
                        label="Copy email address"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Reply time note */}
              <div className="flex items-start gap-2.5 px-1 pt-2 text-xs leading-relaxed text-[#9EB0A6]">
                <Clock
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34D399]"
                  aria-hidden="true"
                />
                <p>
                  <span className="text-[#C8D4CD]">
                    কয়েক ঘণ্টার মধ্যেই আমরা উত্তর দিই।
                  </span>{' '}
                  <span className="text-[#6E8177]">· We reply within a few hours.</span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0D1210] p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  displayWantsDemo ? (
                    <motion.div
                      key="submitted-demo"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-start gap-5 py-4"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#34D399]/40 bg-[#10B981]/15">
                        <CheckCircle2 className="h-6 w-6 text-[#34D399]" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[#F2F6F4]">
                          ধন্যবাদ {displayName.split(' ')[0]}! ডেমো পেমেন্টের ধাপগুলো নিচে দেখুন
                        </h3>
                        <p className="mt-1.5 text-sm text-[#9EB0A6]">
                          Thanks, {displayName.split(' ')[0]}! Complete these quick manual steps to start your ৳500 sample design.
                        </p>
                      </div>

                      <ol className="w-full space-y-3">
                        <li className="rounded-xl border border-white/10 bg-[#070A09] p-4">
                          <div className="flex items-start gap-3">
                            <span className="font-mono text-xs font-semibold text-[#34D399] pt-0.5">
                              01
                            </span>
                            <div className="min-w-0 flex-1 space-y-3">
                              <div>
                                <p className="text-sm font-medium text-[#F2F6F4]">
                                  ৳৫০০ বিকাশ করুন (সেন্ড মানি): {SITE_CONFIG.demoOfferPaymentNumber}
                                </p>
                                <p className="mt-0.5 text-xs text-[#8C9E94]">
                                  Send ৳500 by bKash (Send Money) to{' '}
                                  {SITE_CONFIG.demoOfferPaymentNumber}
                                </p>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#34D399]/35 bg-[#10B981]/10 px-4 py-3">
                                <div>
                                  <p className="text-[11px] font-medium text-[#A7F3D0]">
                                    বিকাশ (সেন্ড মানি) / bKash (Send Money)
                                  </p>
                                  <p className="mt-0.5 font-mono text-xl sm:text-2xl font-semibold tracking-wide text-[#ECFDF5] tabular-nums">
                                    {SITE_CONFIG.demoOfferPaymentNumber}
                                  </p>
                                </div>
                                <CopyChip
                                  value={SITE_CONFIG.demoOfferPaymentNumber}
                                  label="Copy bKash number"
                                />
                              </div>
                            </div>
                          </div>
                        </li>

                        <li className="rounded-xl border border-white/10 bg-[#070A09] p-4">
                          <div className="flex items-start gap-3">
                            <span className="font-mono text-xs font-semibold text-[#34D399] pt-0.5">
                              02
                            </span>
                            <div className="min-w-0 flex-1 space-y-3">
                              <div>
                                <p className="text-sm font-medium text-[#F2F6F4]">
                                  পেমেন্টের স্ক্রিনশট ও আপনার নাম হোয়াটসঅ্যাপে পাঠান
                                </p>
                                <p className="mt-0.5 text-xs text-[#8C9E94]">
                                  Send the payment screenshot and your name on WhatsApp
                                </p>
                              </div>
                              <a
                                href={demoWhatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#04140B] transition-colors hover:bg-[#1EBE5D]"
                              >
                                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                                <span>WhatsApp-এ স্ক্রিনশট পাঠান / Send on WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        </li>

                        <li className="rounded-xl border border-white/10 bg-[#070A09] p-4">
                          <div className="flex items-start gap-3">
                            <span className="font-mono text-xs font-semibold text-[#34D399] pt-0.5">
                              03
                            </span>
                            <div>
                              <p className="text-sm font-medium text-[#F2F6F4]">
                                পেমেন্ট নিশ্চিত হলে আমরা কাজ শুরু করব
                              </p>
                              <p className="mt-0.5 text-xs text-[#8C9E94]">
                                We start after we confirm your payment
                              </p>
                            </div>
                          </div>
                        </li>
                      </ol>

                      <div className="pt-2">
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
                          {copy.successTitle(displayName.split(' ')[0])}
                        </h3>
                        <p className="mt-2 max-w-[52ch] text-sm sm:text-base leading-relaxed text-[#9EB0A6]">
                          {copy.successBody(displayPlan)}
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
                  )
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
                          {copy.nameLabel}{' '}
                          <span className="text-rose-400" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          ref={nameRef}
                          id="contact-name"
                          type="text"
                          required
                          aria-invalid={Boolean(errors.name)}
                          value={values.name}
                          onChange={(e) => {
                            setValues({ ...values, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder={copy.namePlaceholder}
                          className={`${inputClasses} ${errors.name ? invalidInputClasses : ''}`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                        >
                          {copy.phoneLabel}{' '}
                          <span className="text-rose-400" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          ref={phoneRef}
                          id="contact-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          aria-invalid={Boolean(errors.phone)}
                          value={values.phone}
                          onChange={(e) => {
                            setValues({ ...values, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder={copy.phonePlaceholder}
                          className={`${inputClasses} ${errors.phone ? invalidInputClasses : ''}`}
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                        >
                          {copy.emailInputLabel}
                        </label>
                        <input
                          ref={emailRef}
                          id="contact-email"
                          type="email"
                          aria-invalid={Boolean(errors.email)}
                          value={values.email}
                          onChange={(e) => {
                            setValues({ ...values, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder={copy.emailPlaceholder}
                          className={`${inputClasses} ${errors.email ? invalidInputClasses : ''}`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-rose-400" role="alert">
                            {errors.email}
                          </p>
                        )}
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
                        htmlFor="contact-business"
                        className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                      >
                        {copy.businessLabel}{' '}
                        <span className="text-rose-400" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        ref={businessRef}
                        id="contact-business"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.business)}
                        aria-describedby="contact-business-helper"
                        value={values.business}
                        onChange={(e) => {
                          setValues({ ...values, business: e.target.value });
                          if (errors.business)
                            setErrors({ ...errors, business: undefined });
                        }}
                        placeholder={copy.businessPlaceholder}
                        className={`${inputClasses} ${errors.business ? invalidInputClasses : ''}`}
                      />
                      <p
                        id="contact-business-helper"
                        className="mt-1.5 text-xs text-[#6E8177]"
                      >
                        {copy.businessHelper}
                      </p>
                      {errors.business && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.business}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium text-[#C8D4CD]"
                      >
                        {copy.messageLabel}
                      </label>
                      <textarea
                        ref={messageRef}
                        id="contact-message"
                        rows={4}
                        aria-invalid={Boolean(errors.message)}
                        value={values.message}
                        onChange={(e) => {
                          setValues({ ...values, message: e.target.value });
                          if (errors.message)
                            setErrors({ ...errors, message: undefined });
                        }}
                        placeholder={copy.messagePlaceholder}
                        className={`${inputClasses} resize-y ${errors.message ? invalidInputClasses : ''}`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-rose-400" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {sendError && (
                      <div
                        role="alert"
                        className="flex flex-col gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3.5 text-xs text-rose-300 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <p>{sendError}</p>
                        <a
                          href={directWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-[#04140B] transition-colors hover:bg-[#1EBE5D]"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    )}

                    {/* Hidden spam-trap honeypot field (must remain empty for real users) */}
                    <div aria-hidden="true" className="hidden">
                      <label htmlFor="contact-website-trap">Website</label>
                      <input
                        id="contact-website-trap"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    <label
                      htmlFor="contact-wants-demo"
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-colors ${
                        wantsDemo
                          ? 'border-[#34D399]/50 bg-[#10B981]/10'
                          : 'border-white/12 bg-[#070A09] hover:border-white/25'
                      }`}
                    >
                      <input
                        id="contact-wants-demo"
                        type="checkbox"
                        checked={wantsDemo}
                        onChange={(e) => setWantsDemo(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#10B981] cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm leading-relaxed">
                        <span className="block font-medium text-[#F2F6F4]">
                          আমি ৳500 দিয়ে আমার ওয়েবসাইটের নমুনা ডিজাইন দেখতে চাই
                        </span>
                        <span className="mt-0.5 block text-xs text-[#8C9E94]">
                          I want to see a sample design of my website for ৳500
                        </span>
                      </span>
                    </label>

                    <div className="pt-2">
                      <ActionButton
                        type="submit"
                        variant="primary"
                        fullWidth
                        className="py-3 disabled:opacity-60 disabled:cursor-not-allowed"
                        disabled={isSending || cooldownLeft > 0}
                      >
                        {isSending ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            <span>
                              {lang === 'bn' ? 'পাঠানো হচ্ছে...' : 'Sending...'}
                            </span>
                          </>
                        ) : cooldownLeft > 0 ? (
                          lang === 'bn' ? (
                            `অপেক্ষা করুন (${cooldownLeft} সেকেন্ড)`
                          ) : (
                            `Please wait (${cooldownLeft}s)`
                          )
                        ) : (
                          copy.submitLabel
                        )}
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
