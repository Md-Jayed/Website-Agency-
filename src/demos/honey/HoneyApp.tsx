import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Minus,
  Plus,
} from 'lucide-react';
import { DemoImage } from '../../components/DemoImage';
import { useLanguage } from '../../context/LanguageContext';
import {
  HONEY_BRAND,
  HONEY_COPY,
  HONEY_SIZES,
  formatHoneyTaka,
  type JarSizeId,
} from './honeyData';

export function HoneyApp() {
  const { lang, setLang } = useLanguage();
  const copy = HONEY_COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  const [selectedSizeId, setSelectedSizeId] = useState<JarSizeId>('1kg');
  const [quantity, setQuantity] = useState(1);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    copy.faq.items[0]?.id ?? null
  );

  // Order form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    address?: string;
  }>({});
  const [demoRef, setDemoRef] = useState<string | null>(null);

  const selectedSize =
    HONEY_SIZES.find((s) => s.id === selectedSizeId) ?? HONEY_SIZES[0];
  const orderTotal = selectedSize.price * quantity;

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Fraunces',Georgia,serif]";

  const whatsappUrl = `https://wa.me/${HONEY_BRAND.whatsappNumber}?text=${encodeURIComponent(
    copy.whatsapp.prefill
  )}`;

  const scrollToOrder = (sizeId?: JarSizeId) => {
    if (sizeId) setSelectedSizeId(sizeId);
    const el = document.getElementById('honey-order');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; phone?: string; address?: string } = {};
    if (!name.trim()) next.name = copy.form.errors.name;
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      next.phone = copy.form.errors.phone;
    }
    if (!address.trim() || address.trim().length < 5) {
      next.address = copy.form.errors.address;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setDemoRef(`HONEY-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const resetForm = () => {
    setDemoRef(null);
    setName('');
    setPhone('');
    setAddress('');
    setQuantity(1);
    setErrors({});
  };

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.16 as const },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
      };

  const inputClass =
    'w-full rounded-xl border border-[#2B180A]/18 bg-[#FFFBF2] px-4 py-3 text-sm text-[#2B180A] placeholder-[#947657] focus:border-[#B57007] focus:bg-white focus:outline-none transition-colors';

  return (
    <div
      className="min-h-screen bg-[#FFF8EC] text-[#2B180A] pb-20 md:pb-0"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'DM Sans', system-ui, sans-serif"
            : "'DM Sans', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Thin persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] bg-[#241307] text-[#F9EBD0] border-b border-white/10">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <span className="truncate text-[11px] font-medium tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F5C451] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Bonofota minimal own header */}
      <header className="sticky top-9 z-50 border-b border-[#2B180A]/10 bg-[#FFF8EC]/92 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="#honey-top"
            className={`${serifClass} text-2xl font-semibold tracking-tight text-[#2B180A] whitespace-nowrap`}
          >
            {HONEY_BRAND.name[lang]}
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-full border border-[#2B180A]/15 bg-white/80 p-0.5 text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => setLang('bn')}
                aria-pressed={lang === 'bn'}
                className={`rounded-full px-2.5 py-1 cursor-pointer transition-colors ${
                  lang === 'bn'
                    ? 'bg-[#2B180A] text-[#FFF8EC]'
                    : 'text-[#664324] hover:text-[#2B180A]'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-full px-2.5 py-1 cursor-pointer transition-colors ${
                  lang === 'en'
                    ? 'bg-[#2B180A] text-[#FFF8EC]'
                    : 'text-[#664324] hover:text-[#2B180A]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => scrollToOrder()}
              className="hidden sm:inline-flex items-center rounded-full bg-[#D98F0E] px-4 py-2 text-xs font-semibold text-[#2B180A] hover:bg-[#E7A324] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copy.orderNow}
            </button>
          </div>
        </div>
      </header>

      <main id="honey-top">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
                {copy.hero.kicker}
              </p>
              <h1
                className={`${serifClass} mt-3 font-semibold text-[#2B180A] leading-[1.12] tracking-tight`}
                style={{
                  fontSize: 'clamp(2.15rem, 4.3vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                {copy.hero.title}
              </h1>
              <p className="mt-5 max-w-[48ch] text-base sm:text-lg leading-relaxed text-[#664324]">
                {copy.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToOrder()}
                  className="inline-flex items-center justify-center rounded-full bg-[#2B180A] px-7 py-3.5 text-sm font-semibold text-[#FFF8EC] hover:bg-[#4A2911] transition-colors cursor-pointer shadow-[0_10px_24px_-12px_rgba(43,24,10,0.65)]"
                >
                  {copy.hero.cta}
                </button>
                <a
                  href="#honey-sizes"
                  className="inline-flex items-center justify-center rounded-full border border-[#2B180A]/22 bg-[#FFFBF2] px-6 py-3.5 text-sm font-medium text-[#2B180A] hover:border-[#B57007] transition-colors"
                >
                  {copy.hero.secondary}
                </a>
              </div>

              <p className="mt-6 text-xs text-[#7D5734]">{copy.hero.quickNote}</p>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <DemoImage
                imageKey="honeyHero"
                alt={HONEY_BRAND.name[lang]}
                aspectClass="aspect-[5/4]"
                eager
                className="rounded-3xl border border-[#2B180A]/12 shadow-[0_24px_48px_-24px_rgba(91,52,22,0.38)]"
                placeholderClassName="from-[#FFFDF7] via-[#FBE3A0] to-[#E6B34B]"
              />
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="border-y border-[#2B180A]/10 bg-[#FAEBD0]/75 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...revealProps} className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
                {copy.benefits.kicker}
              </p>
              <h2
                className={`${serifClass} mt-1.5 text-3xl sm:text-4xl font-semibold text-[#2B180A]`}
              >
                {copy.benefits.title}
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {copy.benefits.items.map((item, idx) => (
                <motion.div
                  key={item.title}
                  {...revealProps}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-2xl border border-[#2B180A]/10 bg-[#FFF8EC] p-6 sm:p-7"
                >
                  <span className="inline-block h-2 w-8 rounded-full bg-[#D98F0E]" />
                  <h3 className={`${serifClass} mt-4 text-xl font-semibold text-[#2B180A]`}>
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#664324]">
                    {item.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How it is collected */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <motion.div {...revealProps} className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
              {copy.process.kicker}
            </p>
            <h2
              className={`${serifClass} mt-1.5 text-3xl sm:text-4xl font-semibold text-[#2B180A]`}
            >
              {copy.process.title}
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {copy.process.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                {...revealProps}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-t border-[#2B180A]/15 pt-5"
              >
                <span className="text-xs font-semibold tabular-nums text-[#B57007]">
                  {step.num}.
                </span>
                <h3 className={`${serifClass} mt-2 text-xl font-semibold text-[#2B180A]`}>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#664324]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Row */}
        <section className="bg-[#2B180A] text-[#FFF8EC] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-semibold tracking-wide text-[#F5C451]">
              {copy.whyUs.kicker}
            </p>
            <h2 className={`${serifClass} mt-1.5 text-2xl sm:text-3xl font-semibold`}>
              {copy.whyUs.title}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.whyUs.items.map((item) => (
                <div key={item.title} className="border-t border-white/15 pt-4">
                  <h3 className="text-base font-semibold text-[#FFE8A3]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E3CFB2]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Size and Price Options */}
        <section id="honey-sizes" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <motion.div {...revealProps} className="text-center max-w-xl mx-auto">
            <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
              {copy.sizes.kicker}
            </p>
            <h2
              className={`${serifClass} mt-1.5 text-3xl sm:text-4xl font-semibold text-[#2B180A]`}
            >
              {copy.sizes.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#664324]">
              {copy.sizes.subtitle}
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {HONEY_SIZES.map((size) => {
              const active = selectedSizeId === size.id;
              return (
                <div
                  key={size.id}
                  className={`flex flex-col justify-between rounded-2xl border-2 p-6 sm:p-7 transition-all duration-200 ${
                    active
                      ? 'border-[#B57007] bg-[#FFFBF2] shadow-[0_14px_34px_-18px_rgba(181,112,7,0.45)]'
                      : 'border-[#2B180A]/12 bg-white/70 hover:border-[#D98F0E]/60'
                  }`}
                >
                  <div>
                    <DemoImage
                      imageKey={size.id === '500g' ? 'honeyJar500g' : 'honeyJar1kg'}
                      alt={`${HONEY_BRAND.name[lang]} ${size.weight[lang]}`}
                      aspectClass="aspect-[5/4]"
                      className="rounded-2xl border border-[#2B180A]/10"
                      placeholderClassName="from-[#FFFDF7] via-[#FDE9B4] to-[#EAB855]"
                    />
                    <div className="mt-5 flex items-start justify-between gap-3">
                      <div>
                        <h3 className={`${serifClass} text-2xl font-semibold text-[#2B180A]`}>
                          {size.weight[lang]}
                        </h3>
                        <p className="text-xs text-[#7D5734]">{size.label[lang]}</p>
                      </div>
                      {size.savingsLabel && (
                        <span className="rounded-full bg-[#FAEBD0] px-2.5 py-0.5 text-xs font-semibold text-[#8C5205]">
                          {size.savingsLabel[lang]}
                        </span>
                      )}
                    </div>
                    <p className="mt-4 text-3xl font-semibold tabular-nums text-[#2B180A]">
                      {formatHoneyTaka(size.price, lang)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToOrder(size.id)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#2B180A] text-[#FFF8EC] hover:bg-[#4A2911]'
                        : 'bg-[#FAEBD0] text-[#2B180A] hover:bg-[#D98F0E]'
                    }`}
                  >
                    {active && <Check className="h-4 w-4" />}
                    <span>{copy.sizes.orderThisCta}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Clearly Marked Sample Reviews */}
        <section className="border-y border-[#2B180A]/10 bg-[#FAEBD0]/55 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div {...revealProps} className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
                {copy.reviews.kicker}
              </p>
              <h2
                className={`${serifClass} mt-1.5 text-3xl sm:text-4xl font-semibold text-[#2B180A]`}
              >
                {copy.reviews.title}
              </h2>
              <p className="mt-2 text-xs font-medium text-[#7D5734]">
                {copy.reviews.note}
              </p>
            </motion.div>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {copy.reviews.items.map((review) => (
                <figure
                  key={review.author}
                  className="flex flex-col justify-between rounded-2xl border border-dashed border-[#2B180A]/22 bg-[#FFF8EC] p-6"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#9A5B06]">
                      {review.label}
                    </p>
                    <blockquote className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#4A2D15]">
                      {review.text}
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 border-t border-[#2B180A]/10 pt-3 text-xs font-medium text-[#664324]">
                    {review.author}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Short FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <motion.div {...revealProps} className="text-center">
            <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
              {copy.faq.kicker}
            </p>
            <h2
              className={`${serifClass} mt-1.5 text-3xl sm:text-4xl font-semibold text-[#2B180A]`}
            >
              {copy.faq.title}
            </h2>
          </motion.div>

          <div className="mt-9 border-t border-[#2B180A]/15">
            {copy.faq.items.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="border-b border-[#2B180A]/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                  >
                    <span className="text-base font-semibold text-[#2B180A] group-hover:text-[#9A5B06] transition-colors">
                      {item.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                      className="shrink-0 text-[#7D5734]"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[#664324]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Order Form */}
        <section
          id="honey-order"
          className="border-t border-[#2B180A]/10 bg-[#FAEBD0]/75 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <div className="rounded-3xl border border-[#2B180A]/15 bg-[#FFF8EC] p-6 sm:p-9 shadow-[0_18px_48px_-28px_rgba(43,24,10,0.45)]">
              <p className="text-xs font-semibold tracking-wide text-[#9A5B06]">
                {copy.form.kicker}
              </p>
              <h2
                className={`${serifClass} mt-1 text-3xl sm:text-4xl font-semibold text-[#2B180A]`}
              >
                {copy.form.title}
              </h2>
              <p className="mt-2 text-sm text-[#664324]">{copy.form.subtitle}</p>
              <p className="mt-3 rounded-lg bg-[#FAEBD0] px-3.5 py-2 text-xs font-medium text-[#7A4707]">
                {copy.form.sampleNotice}
              </p>

              <AnimatePresence mode="wait">
                {demoRef ? (
                  <motion.div
                    key="honey-success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-2xl border border-[#B57007]/35 bg-[#FFFBF2] p-6 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-11 w-11 text-[#B57007]" />
                    <h3 className={`${serifClass} mt-3 text-2xl font-semibold text-[#2B180A]`}>
                      {copy.form.successTitle}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#664324]">
                      {copy.form.successBody}
                    </p>
                    <p className="mt-3 inline-flex rounded-full bg-[#FAEBD0] px-3 py-1 text-xs font-semibold text-[#7A4707]">
                      {copy.form.successDisclaimer}
                    </p>
                    <p className="mt-4 text-xs text-[#664324]">
                      {copy.form.successRefLabel}:{' '}
                      <span className="font-mono font-semibold text-[#2B180A]">
                        {demoRef}
                      </span>{' '}
                      · {formatHoneyTaka(orderTotal, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-6 rounded-full bg-[#2B180A] px-6 py-2.5 text-sm font-medium text-[#FFF8EC] cursor-pointer"
                    >
                      {copy.form.successAgain}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="honey-form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-6 space-y-5"
                  >
                    {/* Size Selector */}
                    <div>
                      <p className="mb-2 text-xs font-semibold text-[#2B180A]">
                        {copy.form.sizeLabel}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {HONEY_SIZES.map((s) => {
                          const active = selectedSizeId === s.id;
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setSelectedSizeId(s.id)}
                              className={`rounded-xl border-2 px-4 py-3 text-left cursor-pointer transition-colors ${
                                active
                                  ? 'border-[#2B180A] bg-[#2B180A] text-[#FFF8EC]'
                                  : 'border-[#2B180A]/15 bg-[#FFFBF2] text-[#2B180A] hover:border-[#B57007]'
                              }`}
                            >
                              <p className="text-sm font-semibold">{s.weight[lang]}</p>
                              <p
                                className={`text-xs tabular-nums ${
                                  active ? 'text-[#F5C451]' : 'text-[#7D5734]'
                                }`}
                              >
                                {formatHoneyTaka(s.price, lang)}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center justify-between rounded-xl border border-[#2B180A]/12 bg-[#FFFBF2] px-4 py-3">
                      <span className="text-sm font-medium text-[#2B180A]">
                        {copy.form.qtyLabel}
                      </span>
                      <div className="inline-flex items-center rounded-full border border-[#2B180A]/20 bg-white">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity"
                          className="inline-flex h-9 w-9 items-center justify-center text-[#2B180A] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                          aria-label="Increase quantity"
                          className="inline-flex h-9 w-9 items-center justify-center text-[#2B180A] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="honey-name"
                          className="mb-1.5 block text-xs font-semibold text-[#2B180A]"
                        >
                          {copy.form.nameLabel}
                        </label>
                        <input
                          id="honey-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder={copy.form.namePlaceholder}
                          className={inputClass}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-rose-700" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="honey-phone"
                          className="mb-1.5 block text-xs font-semibold text-[#2B180A]"
                        >
                          {copy.form.phoneLabel}
                        </label>
                        <input
                          id="honey-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone)
                              setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder={copy.form.phonePlaceholder}
                          className={inputClass}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-rose-700" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="honey-address"
                        className="mb-1.5 block text-xs font-semibold text-[#2B180A]"
                      >
                        {copy.form.addressLabel}
                      </label>
                      <textarea
                        id="honey-address"
                        rows={3}
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value);
                          if (errors.address)
                            setErrors({ ...errors, address: undefined });
                        }}
                        placeholder={copy.form.addressPlaceholder}
                        className={`${inputClass} resize-y`}
                      />
                      {errors.address && (
                        <p className="mt-1 text-xs text-rose-700" role="alert">
                          {errors.address}
                        </p>
                      )}
                    </div>

                    {/* Cash on Delivery summary */}
                    <div className="flex items-center justify-between rounded-xl border border-[#2B180A]/12 bg-[#FFFBF2] px-4 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-[#2B180A]">
                          {copy.form.codLabel}
                        </p>
                        <p className="text-xs text-[#7D5734]">{copy.form.codNote}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-[#7D5734]">
                          {copy.form.totalLabel}
                        </p>
                        <p className="text-lg font-semibold tabular-nums text-[#2B180A]">
                          {formatHoneyTaka(orderTotal, lang)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#D98F0E] px-6 py-3.5 text-sm font-semibold text-[#2B180A] hover:bg-[#E7A324] transition-colors cursor-pointer shadow-[0_10px_24px_-12px_rgba(181,112,7,0.65)]"
                    >
                      {copy.form.submitLabel} · {formatHoneyTaka(orderTotal, lang)}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#241307] py-10 text-[#E6D4B8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-center text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-left">
          <p className="font-semibold text-[#FFF8EC]">{copy.footer.rights}</p>
          <p>{copy.footer.note}</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button (positioned above mobile sticky bar on small screens) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={copy.whatsapp.label}
        className="fixed bottom-20 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-[#052312] shadow-[0_12px_28px_-8px_rgba(37,211,102,0.55)] hover:scale-105 transition-transform md:bottom-6 md:right-6 md:h-13 md:w-13"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Sticky Order Now bar strictly on mobile */}
      <div className="fixed bottom-0 inset-x-0 z-40 border-t border-[#2B180A]/15 bg-[#FFF8EC]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-[#7D5734]">{selectedSize.weight[lang]}</p>
            <p className="text-base font-semibold tabular-nums text-[#2B180A] leading-tight">
              {formatHoneyTaka(orderTotal, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToOrder()}
            className="flex-1 max-w-[200px] rounded-full bg-[#2B180A] px-5 py-2.5 text-sm font-semibold text-[#FFF8EC] cursor-pointer"
          >
            {copy.orderNow}
          </button>
        </div>
      </div>
    </div>
  );
}
