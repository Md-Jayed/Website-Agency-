import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Info,
  Menu,
  X,
} from 'lucide-react';
import { DemoImage } from '../../components/DemoImage';
import { PERSONAL_WORK_IMAGE_MAP } from '../../data/demoImages';
import { useLanguage } from '../../context/LanguageContext';
import {
  PERSONAL_BRAND,
  PERSONAL_COPY,
  PERSONAL_FAQS,
  PERSONAL_SAMPLE_WORK,
  PERSONAL_SERVICES,
  PERSONAL_SKILLS,
  PERSONAL_TESTIMONIALS,
  formatPersonalTaka,
} from './personalData';

export function PersonalApp() {
  const { lang, setLang } = useLanguage();
  const copy = PERSONAL_COPY[lang];
  const reduced = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(PERSONAL_FAQS[0].id);

  // Contact form state
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const headingClass =
    lang === 'bn'
      ? 'font-bold tracking-normal leading-[1.22]'
      : "font-['Space_Grotesk',sans-serif] font-bold tracking-tight leading-[1.08]";

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChooseService = (index: number) => {
    setTopicIndex(index);
    scrollToSection('contact');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: { name?: string; contact?: string } = {};
    if (!name.trim()) next.name = copy.contact.errors.name;
    if (!contact.trim() || contact.trim().length < 5) {
      next.contact = copy.contact.errors.contact;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContact('');
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-[#6D28D9]/18 bg-[#F4F0FF] p-0.5 text-xs font-semibold shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#6D28D9] text-white'
            : 'text-[#5B5270] hover:text-[#1E1338]'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'en'
            ? 'bg-[#6D28D9] text-white'
            : 'text-[#5B5270] hover:text-[#1E1338]'
        }`}
      >
        EN
      </button>
    </div>
  );

  const navItems = [
    { id: 'about', label: copy.nav.about },
    { id: 'services', label: copy.nav.services },
    { id: 'work', label: copy.nav.work },
    { id: 'faq', label: copy.nav.faq },
  ];

  const inputClass =
    'mt-2 w-full rounded-xl border border-[#1E1338]/15 bg-white px-4 py-3.5 text-base text-[#1E1338] placeholder:text-[#948AA8] focus:border-[#6D28D9] focus:outline-none focus:ring-3 focus:ring-[#6D28D9]/15';

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FCFBFF] pb-20 text-[#1E1338] md:pb-0"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'Space Grotesk', system-ui, sans-serif"
            : "'Space Grotesk', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Thin persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] bg-[#1E1338] text-[#EDE9FE]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-medium tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#C4B5FD] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Personal brand header */}
      <header className="sticky top-9 z-50 border-b border-[#6D28D9]/10 bg-[#FCFBFF]/92 backdrop-blur-md">
        <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-2xl font-bold tracking-tight text-[#1E1338] whitespace-nowrap shrink-0"
          >
            <span>{PERSONAL_BRAND.shortName[lang].replace(/[।.]$/, '')}</span>
            <span className="text-[#6D28D9]">
              {lang === 'bn' ? '।' : '.'}
            </span>
          </a>

          <nav
            aria-label="Personal brand navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5B5270]"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-[#6D28D9] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">{langToggle}</div>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#6D28D9] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.bookBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#6D28D9]/20 bg-white text-[#1E1338] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="personal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-[#1E1338]/45 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="personal-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(300px,84vw)] flex-col justify-between bg-white p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#6D28D9]/12">
                  <span className="text-xl font-bold text-[#1E1338]">
                    {PERSONAL_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#6D28D9]/20 text-[#1E1338] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-medium text-[#5B5270]">
                    {lang === 'bn' ? 'ভাষা' : 'Language'}
                  </span>
                  {langToggle}
                </div>

                <nav className="mt-4 flex flex-col gap-1">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="rounded-xl px-3 py-3 text-left text-base font-medium text-[#1E1338] hover:bg-[#F4F0FF] hover:text-[#6D28D9] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#6D28D9]/12 pt-5">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.bookBtn}</span>
                </button>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#5B5270] hover:text-[#1E1338]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{copy.backToZairasoft}</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F0FF] via-[#F9F7FF] to-[#FCFBFF] py-14 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 20 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.hero.kicker}
              </p>
              <h1
                className={`${headingClass} mt-4 text-4xl text-[#1E1338] sm:text-5xl lg:text-[3.75rem]`}
              >
                {copy.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5B5270] sm:text-lg">
                {copy.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#6D28D9] px-7 py-3.5 text-base font-semibold text-white shadow-[0_14px_30px_-14px_rgba(109,40,217,0.55)] hover:bg-[#5B21B6] transition-colors cursor-pointer"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.hero.primaryCta}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6D28D9]/25 bg-white px-6 py-3.5 text-base font-semibold text-[#5B21B6] hover:border-[#6D28D9] transition-colors cursor-pointer"
                >
                  <span>{copy.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-6 text-sm text-[#766B8E]">{copy.hero.note}</p>
            </motion.div>

            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              animate={reduced ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto w-full max-w-[390px]">
                <DemoImage
                  imageKey="personalAvatar"
                  alt={PERSONAL_BRAND.name[lang]}
                  aspectClass="aspect-[4/5]"
                  eager
                  className="w-full rounded-[2.25rem] border border-[#6D28D9]/15 shadow-[0_24px_48px_-24px_rgba(109,40,217,0.28)]"
                  placeholderClassName="from-[#FFFFFF] via-[#EDE9FE] to-[#DDD6FE]"
                />
                <span className="absolute bottom-5 right-5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold tracking-wide text-[#5B21B6] shadow-sm">
                  {lang === 'bn' ? 'নমুনা অবতার' : 'Sample Avatar'}
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About me */}
        <section id="about" className="scroll-mt-28 bg-white py-18 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
            <motion.div {...reveal()} className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.about.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.about.title}
              </h2>
            </motion.div>

            <motion.div {...reveal(0.06)} className="lg:col-span-7">
              <div className="space-y-4 text-base leading-relaxed text-[#5B5270] sm:text-lg">
                {copy.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-8 grid gap-4 border-t border-[#6D28D9]/12 pt-7 sm:grid-cols-3">
                {copy.about.points.map((point) => (
                  <div key={point.label}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9]">
                      {point.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#1E1338]">
                      {point.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services (3) */}
        <section
          id="services"
          className="scroll-mt-28 bg-[#F4F0FF] py-18 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <motion.div {...reveal()} className="max-w-2xl">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.services.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.services.title}
              </h2>
              <p className="mt-3 text-base text-[#5B5270]">
                {copy.services.subtitle}
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {PERSONAL_SERVICES.map((service, idx) => (
                <motion.article
                  key={service.id}
                  {...reveal(idx * 0.05)}
                  className={`flex flex-col justify-between rounded-3xl p-7 ${
                    service.featured
                      ? 'border-2 border-[#6D28D9] bg-white shadow-[0_22px_44px_-24px_rgba(109,40,217,0.38)]'
                      : 'border border-[#6D28D9]/14 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#6D28D9]">
                        {service.index}
                      </span>
                      {service.featured && (
                        <span className="rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-semibold text-[#5B21B6]">
                          {copy.services.popularLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-2xl font-bold text-[#1E1338]">
                      {service.title[lang]}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="text-3xl font-bold text-[#1E1338]">
                        {formatPersonalTaka(service.price, lang)}
                      </span>
                      <span className="text-sm text-[#5B5270]">
                        / {service.cadence[lang]}
                      </span>
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-[#5B5270]">
                      {service.description[lang]}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#6D28D9]/10 pt-5 text-sm text-[#1E1338]">
                      {service.points[lang].map((point) => (
                        <li key={point} className="flex items-center gap-2.5">
                          <Check
                            className="h-4 w-4 shrink-0 text-[#6D28D9]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChooseService(idx)}
                    className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors cursor-pointer ${
                      service.featured
                        ? 'bg-[#6D28D9] text-white hover:bg-[#5B21B6]'
                        : 'bg-[#F4F0FF] text-[#5B21B6] hover:bg-[#6D28D9] hover:text-white'
                    }`}
                  >
                    {copy.services.chooseBtn}
                  </button>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Simple process + Skills & tools row */}
        <section className="bg-white py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <motion.div {...reveal()} className="max-w-2xl">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.process.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.process.title}
              </h2>
            </motion.div>

            <div className="mt-10 grid gap-7 md:grid-cols-3">
              {copy.process.steps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  {...reveal(idx * 0.05)}
                  className="border-t-2 border-[#6D28D9]/25 pt-5"
                >
                  <span className="text-sm font-bold text-[#6D28D9]">
                    {step.num}
                  </span>
                  <h3 className="mt-2.5 text-xl font-bold text-[#1E1338]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#5B5270]">
                    {step.body}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Skills & tools row */}
            <div className="mt-14 border-t border-[#6D28D9]/12 pt-10">
              <p className="text-sm font-semibold text-[#5B5270]">
                {copy.skillsTitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PERSONAL_SKILLS[lang].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-[#6D28D9]/15 bg-[#F9F7FF] px-4 py-2 text-sm font-medium text-[#3B2667]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sample work or results */}
        <section
          id="work"
          className="scroll-mt-28 bg-[#F9F7FF] py-18 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <motion.div {...reveal()} className="max-w-2xl">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.work.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.work.title}
              </h2>
              <p className="mt-3 text-base text-[#5B5270]">
                {copy.work.subtitle}
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PERSONAL_SAMPLE_WORK.map((item, idx) => (
                <motion.article
                  key={item.id}
                  {...reveal(idx * 0.05)}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#6D28D9]/12 bg-white"
                >
                  <DemoImage
                    imageKey={PERSONAL_WORK_IMAGE_MAP[item.id] ?? 'personalWork1'}
                    alt={item.title[lang]}
                    aspectClass="aspect-[16/10]"
                    className="w-full border-b border-[#6D28D9]/10"
                    placeholderClassName="from-[#F5F3FF] via-[#EDE9FE] to-[#E0E7FF]"
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                        {item.tag[lang]}
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-[#1E1338]">
                        {item.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5B5270]">
                        {item.summary[lang]}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-[#6D28D9]/10 pt-3.5 text-sm font-medium text-[#5B21B6]">
                      {item.outcome[lang]}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Sample testimonials (explicitly labeled "sample") */}
        <section className="bg-white py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <motion.div {...reveal()} className="max-w-2xl">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.testimonials.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.testimonials.title}
              </h2>
              <p className="mt-2.5 text-sm text-[#766B8E]">
                {copy.testimonials.subtitle}
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {PERSONAL_TESTIMONIALS.map((item, idx) => (
                <motion.figure
                  key={item.id}
                  {...reveal(idx * 0.05)}
                  className="flex flex-col justify-between rounded-3xl border border-[#6D28D9]/12 bg-[#FCFBFF] p-6"
                >
                  <div>
                    <span className="inline-block rounded-md bg-[#EDE9FE] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#5B21B6]">
                      {copy.testimonials.sampleTag}
                    </span>
                    <blockquote className="mt-4 text-base leading-relaxed text-[#1E1338]">
                      {item.quote[lang]}
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 border-t border-[#6D28D9]/10 pt-4">
                    <p className="text-sm font-bold text-[#1E1338]">
                      {item.author[lang]}
                    </p>
                    <p className="text-xs text-[#5B5270]">
                      {item.role[lang]}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 bg-[#F4F0FF] py-18 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.div {...reveal()} className="text-center">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.faq.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.faq.title}
              </h2>
            </motion.div>

            <div className="mt-10 space-y-3">
              {PERSONAL_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-[#6D28D9]/14 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-[#1E1338] cursor-pointer"
                    >
                      <span>{faq.question[lang]}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#6D28D9] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduced ? undefined : { height: 0, opacity: 0 }}
                          animate={reduced ? undefined : { height: 'auto', opacity: 1 }}
                          exit={reduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-base leading-relaxed text-[#5B5270]">
                            {faq.answer[lang]}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact / Book a Call */}
        <section
          id="contact"
          className="scroll-mt-28 bg-white py-18 sm:py-24"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.div {...reveal()} className="text-center">
              <p className="text-sm font-semibold text-[#6D28D9]">
                {copy.contact.kicker}
              </p>
              <h2
                className={`${headingClass} mt-2.5 text-3xl text-[#1E1338] sm:text-4xl`}
              >
                {copy.contact.title}
              </h2>
              <p className="mt-3 text-base text-[#5B5270]">
                {copy.contact.subtitle}
              </p>
            </motion.div>

            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#6D28D9]/20 bg-[#F4F0FF] p-4 text-sm font-medium text-[#4C1D95]">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#6D28D9]" aria-hidden="true" />
              <p>{copy.contact.sampleBanner}</p>
            </div>

            <div className="mt-7 rounded-3xl border border-[#6D28D9]/15 bg-[#FCFBFF] p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="personal-success"
                    initial={reduced ? undefined : { opacity: 0, y: 10 }}
                    animate={reduced ? undefined : { opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -10 }}
                    className="py-6 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE9FE] text-[#6D28D9]">
                      <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-2xl font-bold text-[#1E1338]">
                      {copy.contact.successTitle}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-base text-[#5B5270]">
                      {copy.contact.successBody}
                    </p>
                    <p className="mt-4 inline-block rounded-lg border border-[#6D28D9]/25 bg-[#F4F0FF] px-4 py-2 text-sm font-semibold text-[#6D28D9]">
                      {copy.contact.successDisclaimer}
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-full bg-[#6D28D9] px-6 py-3 text-sm font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer"
                      >
                        {copy.contact.tryAgain}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="personal-form"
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
                          htmlFor="personal-name"
                          className="block text-sm font-semibold text-[#1E1338]"
                        >
                          {copy.contact.nameLabel}
                        </label>
                        <input
                          id="personal-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: undefined }));
                            }
                          }}
                          placeholder={copy.contact.namePlaceholder}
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
                          htmlFor="personal-contact"
                          className="block text-sm font-semibold text-[#1E1338]"
                        >
                          {copy.contact.contactLabel}
                        </label>
                        <input
                          id="personal-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => {
                            setContact(e.target.value);
                            if (errors.contact) {
                              setErrors((prev) => ({ ...prev, contact: undefined }));
                            }
                          }}
                          placeholder={copy.contact.contactPlaceholder}
                          className={inputClass}
                        />
                        {errors.contact && (
                          <p className="mt-1.5 text-sm text-[#B42318]">
                            {errors.contact}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="personal-topic"
                        className="block text-sm font-semibold text-[#1E1338]"
                      >
                        {copy.contact.topicLabel}
                      </label>
                      <select
                        id="personal-topic"
                        value={topicIndex}
                        onChange={(e) => setTopicIndex(Number(e.target.value))}
                        className={inputClass}
                      >
                        {copy.contact.topics.map((topic, idx) => (
                          <option key={topic} value={idx}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="personal-message"
                        className="block text-sm font-semibold text-[#1E1338]"
                      >
                        {copy.contact.messageLabel}
                      </label>
                      <textarea
                        id="personal-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={copy.contact.messagePlaceholder}
                        className={inputClass}
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-full bg-[#6D28D9] px-7 py-4 text-base font-semibold text-white hover:bg-[#5B21B6] transition-colors cursor-pointer sm:w-auto"
                    >
                      {copy.contact.submitLabel}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#6D28D9]/12 bg-[#F4F0FF] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-xs text-[#5B5270] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p className="font-semibold text-[#1E1338]">{copy.footer.rights}</p>
          <p>{copy.footer.sampleNotice}</p>
        </div>
      </footer>

      {/* Sticky mobile "Book a Call" button */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#6D28D9]/15 bg-white/95 px-4 py-3 backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6D28D9] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(109,40,217,0.55)] cursor-pointer"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>{copy.bookBtn}</span>
        </button>
      </div>
    </div>
  );
}
