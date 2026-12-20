import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/siteContent';
import { ActionButton } from './ActionButton';
import { HeroAnimatedScene } from './HeroAnimatedScene';

export function Hero() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].hero;
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setWordIndex(0);
  }, [lang]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % copy.rotatingWords.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, copy.rotatingWords.length]);

  const currentWord = copy.rotatingWords[wordIndex % copy.rotatingWords.length];

  const baseTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      {/* Background: slowly drifting grid & soft animated emerald gradient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="hero-grid-pattern absolute -inset-12 opacity-90" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.18]"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1440 760"
          fill="none"
        >
          <path
            d="M0 190H240L290 240H520"
            stroke="#34D399"
            strokeWidth="1"
            strokeOpacity="0.6"
          />
          <path
            d="M1440 520H1180L1130 470H880"
            stroke="#10B981"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <path
            d="M960 0V140L1010 190V310"
            stroke="#34D399"
            strokeWidth="1"
            strokeOpacity="0.35"
          />
        </svg>
        <div
          className="hero-glow-orb absolute -top-24 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.22) 0%, rgba(16, 185, 129, 0.06) 42%, transparent 72%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070A09] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={baseTransition(0.02)}
              className="mb-5 flex flex-col items-start gap-2"
            >
              <a
                href="#demo-offer"
                className="demo-badge-glow group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#34D399]/40 bg-[#006A4E]/35 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#ECFDF5] backdrop-blur-sm transition-colors hover:border-[#34D399]/70 hover:bg-[#006A4E]/50"
              >
                <span
                  aria-hidden="true"
                  className="demo-badge-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-[#F42A41]"
                />
                <Zap
                  className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#34D399]"
                  aria-hidden="true"
                />
                <span className="relative z-10">
                  {lang === 'bn'
                    ? '২ ঘণ্টায় ডেমো · মাত্র ৳৫০০'
                    : 'Demo in 2 hours · only ৳500'}
                </span>
              </a>
              <p className="pl-1 text-[11px] leading-snug text-[#8C9E94]">
                {lang === 'bn'
                  ? 'পেমেন্ট নিশ্চিত হওয়ার পর, কাজের সময়ের মধ্যে'
                  : 'After payment is confirmed, within working hours.'}
              </p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={baseTransition(0.05)}
              className="mb-5 text-xs font-medium tracking-wide text-[#34D399]"
            >
              {copy.kicker}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={baseTransition(0.14)}
              className="font-display font-semibold tracking-tight text-[#F2F6F4] leading-[1.12]"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              <span className="block">{copy.headlinePrefix}</span>
              <span className="relative mt-1 inline-flex h-[1.22em] items-baseline overflow-hidden text-[#34D399]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${lang}-${currentWord}`}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: '0.55em' }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, y: '-0.55em' }
                    }
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block pr-1"
                  >
                    {currentWord}
                  </motion.span>
                </AnimatePresence>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-[0.82em] w-[2px] self-center bg-[#34D399]/70"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={baseTransition(0.24)}
              className="mt-6 max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#9EB0A6]"
            >
              {copy.subtext}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={baseTransition(0.34)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <ActionButton href="#contact" variant="primary" className="px-6 py-3">
                <span>{copy.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </ActionButton>
              <ActionButton href="#pricing" variant="secondary" className="px-6 py-3">
                {copy.secondaryCta}
              </ActionButton>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={baseTransition(0.45)}
              className="mt-8 text-xs text-[#6E8177]"
            >
              {copy.reassurance}
            </motion.p>
          </div>

          {/* Right Animated Scene Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={baseTransition(0.26)}
            className="relative lg:col-span-6"
          >
            <HeroAnimatedScene />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
