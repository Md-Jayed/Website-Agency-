import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG } from '../data/siteContent';
import { ActionButton } from './ActionButton';

export function Hero() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].hero;
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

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
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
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

          {/* Right Studio Media Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={baseTransition(0.26)}
            className="relative lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#0D1210] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)]">
              {imgFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0D1210] via-[#0B1914] to-[#070A09] p-8 text-center">
                  <Code2 className="h-10 w-10 text-[#34D399]/70" />
                  <p className="font-display text-lg font-medium text-[#F2F6F4]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="text-sm text-[#9EB0A6]">{copy.imageCaption}</p>
                </div>
              ) : (
                <img
                  src={SITE_CONFIG.heroImage}
                  alt={copy.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070A09]/85 via-[#070A09]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-[#D1DDD6]">
                  {copy.imageCaption}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
