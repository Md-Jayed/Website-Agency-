import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Check,
  MessageSquare,
  ShoppingBag,
  Workflow,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SCENE_COPY = {
  bn: {
    siteTitle: 'নমুনা শপ',
    ctaLabel: 'অর্ডার করুন',
    chatTitle: 'অটো চ্যাট',
    chatOnline: '২৪/৭ সক্রিয়',
    customerMsg: 'দাম কত?',
    botReply: '৳১,২০০। অর্ডার করবেন?',
    confirmed: 'অর্ডার নিশ্চিত ✓',
    cards: {
      shop: 'অনলাইন শপ',
      reply: 'অটো রিপ্লাই',
      auto: 'অটোমেশন',
    },
    ariaLabel:
      'অ্যানিমেটেড দৃশ্য: ল্যাপটপে ওয়েবসাইট তৈরি হচ্ছে, ফোনে অটো চ্যাট ও অর্ডার নিশ্চিত হচ্ছে।',
  },
  en: {
    siteTitle: 'Demo Shop',
    ctaLabel: 'Order Now',
    chatTitle: 'Auto Chat',
    chatOnline: '24/7 Active',
    customerMsg: 'How much is it?',
    botReply: '৳1,200. Want to order?',
    confirmed: 'Order confirmed ✓',
    cards: {
      shop: 'Online Shop',
      reply: 'Auto Reply',
      auto: 'Automation',
    },
    ariaLabel:
      'Animated preview showing a website building on a laptop and an automated chat confirming an order on a phone.',
  },
};

const PARTICLES = [
  { left: '10%', top: '18%', size: 4, color: '#006A4E', duration: 6.5, delay: 0 },
  { left: '84%', top: '14%', size: 5, color: '#F42A41', duration: 7.2, delay: 0.8 },
  { left: '16%', top: '76%', size: 3.5, color: '#F2F6F4', duration: 8, delay: 0.4 },
  { left: '78%', top: '72%', size: 4, color: '#006A4E', duration: 6.8, delay: 1.2 },
  { left: '48%', top: '8%', size: 3, color: '#F2F6F4', duration: 7.6, delay: 0.2 },
  { left: '92%', top: '48%', size: 3.5, color: '#006A4E', duration: 7, delay: 1.6 },
];

export function HeroAnimatedScene() {
  const { lang } = useLanguage();
  const copy = SCENE_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.15 });
  const shouldAnimate = !prefersReducedMotion && isInView;

  // Website build loop step: 0 (reset) -> 1 (header) -> 2 (hero) -> 3,4,5 (cards) -> 6 (CTA pulse)
  const [webStep, setWebStep] = useState(prefersReducedMotion ? 6 : 0);
  // Chat loop step: 0 (empty) -> 1 (customer) -> 2 (typing) -> 3 (bot reply) -> 4 (confirmed)
  const [chatStep, setChatStep] = useState(prefersReducedMotion ? 4 : 0);

  // Sync static state immediately if user toggles reduced motion
  useEffect(() => {
    if (prefersReducedMotion) {
      setWebStep(6);
      setChatStep(4);
    }
  }, [prefersReducedMotion]);

  // Website build sequence (pauses when offscreen or reduced-motion)
  useEffect(() => {
    if (!shouldAnimate) return;

    const schedule: Array<{ step: number; ms: number }> = [
      { step: 1, ms: 350 },
      { step: 2, ms: 900 },
      { step: 3, ms: 1450 },
      { step: 4, ms: 1750 },
      { step: 5, ms: 2050 },
      { step: 6, ms: 2550 },
      { step: 0, ms: 5900 },
    ];

    let timers: number[] = [];
    const runCycle = () => {
      setWebStep(0);
      timers = schedule.map(({ step, ms }) =>
        window.setTimeout(() => setWebStep(step), ms)
      );
    };

    runCycle();
    const loopId = window.setInterval(runCycle, 6350);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.clearInterval(loopId);
    };
  }, [shouldAnimate]);

  // Chat conversation sequence (offset slightly for organic feel, pauses when offscreen)
  useEffect(() => {
    if (!shouldAnimate) return;

    const schedule: Array<{ step: number; ms: number }> = [
      { step: 1, ms: 500 },
      { step: 2, ms: 1250 },
      { step: 3, ms: 2450 },
      { step: 4, ms: 3550 },
      { step: 0, ms: 6700 },
    ];

    let timers: number[] = [];
    const runCycle = () => {
      setChatStep(0);
      timers = schedule.map(({ step, ms }) =>
        window.setTimeout(() => setChatStep(step), ms)
      );
    };

    runCycle();
    const loopId = window.setInterval(runCycle, 7200);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.clearInterval(loopId);
    };
  }, [shouldAnimate]);

  const showHeader = prefersReducedMotion || webStep >= 1;
  const showHero = prefersReducedMotion || webStep >= 2;
  const showCard1 = prefersReducedMotion || webStep >= 3;
  const showCard2 = prefersReducedMotion || webStep >= 4;
  const showCard3 = prefersReducedMotion || webStep >= 5;
  const pulseCta = shouldAnimate && webStep === 6;

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={copy.ariaLabel}
      className="relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0A100E] px-3 py-6 sm:min-h-[380px] sm:px-6 lg:min-h-[440px]"
    >
      {/* Subtle architectural grid lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 600 440"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M0 88H600M0 176H600M0 264H600M0 352H600"
          stroke="#F2F6F4"
          strokeWidth="0.6"
        />
        <path
          d="M120 0V440M240 0V440M360 0V440M480 0V440"
          stroke="#F2F6F4"
          strokeWidth="0.6"
        />
      </svg>

      {/* Soft Zairasoft green (#006A4E) and red (#F42A41) glows */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldAnimate
            ? { scale: [1, 1.08, 1], opacity: [0.55, 0.72, 0.55] }
            : { scale: 1, opacity: 0.58 }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-12 -left-10 h-64 w-64 rounded-full blur-3xl will-change-transform"
        style={{ background: 'radial-gradient(circle, #006A4E 0%, transparent 72%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={
          shouldAnimate
            ? { scale: [1.05, 0.96, 1.05], opacity: [0.34, 0.48, 0.34] }
            : { scale: 1, opacity: 0.36 }
        }
        transition={{ duration: 8.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-12 -bottom-10 h-60 w-60 rounded-full blur-3xl will-change-transform"
        style={{ background: 'radial-gradient(circle, #F42A41 0%, transparent 74%)' }}
      />

      {/* Drifting subtle particles (hidden on very small phones for lightness) */}
      <div className="pointer-events-none hidden sm:block" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            animate={
              shouldAnimate
                ? { y: [0, -10, 0], opacity: [0.25, 0.7, 0.25] }
                : { y: 0, opacity: 0.4 }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full will-change-transform"
          />
        ))}
      </div>

      {/* Main scene stage (keeps exact proportions with zero layout shift) */}
      <div className="relative flex w-full max-w-[490px] items-center justify-center py-6 sm:py-8">
        {/* Centerpiece Laptop Mockup */}
        <motion.div
          animate={
            shouldAnimate ? { y: [0, -8, 0] } : { y: 0 }
          }
          transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10 w-[88%] -translate-x-4 sm:w-[79%] sm:-translate-x-6 will-change-transform"
        >
          {/* Laptop screen frame */}
          <div className="rounded-t-xl border border-white/16 bg-[#111916] p-1.5 shadow-[0_26px_54px_-22px_rgba(0,0,0,0.85)] sm:rounded-t-2xl sm:p-2">
            {/* Browser chrome */}
            <div className="flex items-center justify-between rounded-t-lg border-b border-white/10 bg-[#0B1210] px-2.5 py-1.5">
              <div className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F42A41]/85" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#F2F6F4]/30" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#006A4E]" />
              </div>
              <span className="h-1.5 w-20 rounded-full bg-white/12 sm:w-28" />
              <span className="w-4" />
            </div>

            {/* Self-building website viewport */}
            <div className="relative h-[168px] overflow-hidden rounded-b-lg bg-[#F2F6F4] p-2.5 text-[#0E1714] sm:h-[212px] sm:p-3.5">
              {/* 1. Header slides in */}
              <motion.div
                initial={false}
                animate={
                  showHeader
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: -14 }
                }
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-between rounded-md bg-white px-2.5 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#006A4E]" />
                  <span className="text-[9px] font-semibold tracking-tight text-[#0B1A15] sm:text-[10px]">
                    {copy.siteTitle}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-5 rounded-full bg-[#0B1A15]/15" />
                  <span className="h-1.5 w-5 rounded-full bg-[#0B1A15]/15" />
                  <span className="h-1.5 w-4 rounded-full bg-[#F42A41]/70" />
                </div>
              </motion.div>

              {/* 2. Hero block slides in */}
              <motion.div
                initial={false}
                animate={
                  showHero
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 12 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-[#006A4E] p-2.5 text-[#F2F6F4] sm:mt-2.5 sm:p-3"
              >
                <div className="flex-1 space-y-1.5">
                  <div className="h-2 w-4/5 rounded-xs bg-[#F2F6F4]" />
                  <div className="h-1.5 w-3/5 rounded-full bg-[#F2F6F4]/55" />
                  <motion.span
                    animate={
                      pulseCta
                        ? { scale: [1, 1.09, 1], boxShadow: ['0 0 0 0 rgba(244,42,65,0)', '0 0 0 6px rgba(244,42,65,0.38)', '0 0 0 0 rgba(244,42,65,0)'] }
                        : { scale: 1, boxShadow: '0 0 0 0 rgba(244,42,65,0)' }
                    }
                    transition={{ duration: 0.9, repeat: pulseCta ? 2 : 0 }}
                    className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#F42A41] px-2.5 py-0.5 text-[8px] font-semibold text-white sm:text-[9px]"
                  >
                    {copy.ctaLabel}
                  </motion.span>
                </div>
                <div className="h-10 w-12 shrink-0 rounded-md bg-white/14 sm:h-12 sm:w-14" />
              </motion.div>

              {/* 3. Product cards pop in one by one */}
              <div className="mt-2 grid grid-cols-3 gap-1.5 sm:mt-2.5 sm:gap-2">
                {[showCard1, showCard2, showCard3].map((visible, idx) => (
                  <motion.div
                    key={idx}
                    initial={false}
                    animate={
                      visible
                        ? { opacity: 1, scale: 1, y: 0 }
                        : { opacity: 0, scale: 0.86, y: 8 }
                    }
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-md border border-[#0B1A15]/8 bg-white p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                  >
                    <div
                      className="h-7 rounded-sm sm:h-10"
                      style={{
                        backgroundColor:
                          idx === 1 ? 'rgba(244,42,65,0.16)' : 'rgba(0,106,78,0.14)',
                      }}
                    />
                    <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-[#0B1A15]/20" />
                    <div
                      className="mt-1 h-1.5 w-1/2 rounded-full"
                      style={{
                        backgroundColor: idx === 1 ? '#F42A41' : '#006A4E',
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Laptop base lip */}
          <div className="mx-auto h-2 w-[108%] -translate-x-[3.7%] rounded-b-xl border-t border-white/15 bg-gradient-to-b from-[#23302B] to-[#111815] shadow-[0_14px_24px_-10px_rgba(0,0,0,0.9)] sm:h-2.5" />
        </motion.div>

        {/* Overlapping Phone Mockup (lower right, gently out of sync) */}
        <motion.div
          animate={
            shouldAnimate ? { y: [0, -6, 0] } : { y: 0 }
          }
          transition={{
            duration: 4.8,
            delay: 0.9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute right-0 -bottom-1 z-20 w-[132px] rounded-[1.25rem] border border-white/18 bg-[#101815] p-1.5 shadow-[0_24px_44px_-14px_rgba(0,0,0,0.92)] sm:right-1 sm:-bottom-2 sm:w-[158px] sm:rounded-[1.5rem] sm:p-2 will-change-transform"
        >
          {/* Speaker notch */}
          <div className="mx-auto mb-1 h-1 w-8 rounded-full bg-white/18" />

          {/* Phone chat screen */}
          <div className="flex h-[156px] flex-col overflow-hidden rounded-[0.9rem] bg-[#F2F6F4] sm:h-[186px] sm:rounded-[1.1rem]">
            {/* Chat header */}
            <div className="flex items-center gap-1.5 bg-[#006A4E] px-2.5 py-1.5 text-white">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/18">
                <MessageSquare className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 leading-none">
                <p className="truncate text-[9px] font-semibold">
                  {copy.chatTitle}
                </p>
                <p className="mt-0.5 text-[7px] text-[#D1FAE5]">
                  {copy.chatOnline}
                </p>
              </div>
            </div>

            {/* Messages area */}
            <div className="flex flex-1 flex-col justify-start gap-1.5 p-2 text-[9px] leading-snug sm:gap-2 sm:p-2.5 sm:text-[10px]">
              {/* Customer bubble */}
              {(prefersReducedMotion || chatStep >= 1) && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.28 }}
                  className="max-w-[85%] self-end rounded-lg rounded-br-xs bg-[#006A4E] px-2 py-1 text-white"
                >
                  {copy.customerMsg}
                </motion.div>
              )}

              {/* Typing dots (only visible at step 2 while animating) */}
              {shouldAnimate && chatStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex w-fit items-center gap-1 rounded-lg rounded-bl-xs bg-white px-2.5 py-1.5 shadow-xs"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      animate={{ y: [0, -2.5, 0] }}
                      transition={{
                        duration: 0.65,
                        delay: dot * 0.14,
                        repeat: Infinity,
                      }}
                      className="h-1.5 w-1.5 rounded-full bg-[#006A4E]/75"
                    />
                  ))}
                </motion.div>
              )}

              {/* Bot reply */}
              {(prefersReducedMotion || chatStep >= 3) && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.28 }}
                  className="max-w-[92%] self-start rounded-lg rounded-bl-xs border border-[#0B1A15]/8 bg-white px-2 py-1 text-[#0E1714] shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  {copy.botReply}
                </motion.div>
              )}

              {/* Order confirmed */}
              {(prefersReducedMotion || chatStep >= 4) && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="mt-auto inline-flex w-full items-center justify-center gap-1 rounded-md border border-[#006A4E]/30 bg-[#006A4E]/12 px-1.5 py-1 text-[8px] font-semibold text-[#00523C] sm:text-[9px]"
                >
                  <Check className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{copy.confirmed}</span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Orbiting Glass Card 1: Online Shop (top left) */}
        <motion.div
          animate={
            shouldAnimate
              ? { y: [0, -7, 0], x: [0, 4, 0] }
              : { y: 0, x: 0 }
          }
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-2 left-0 z-30 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0D1613]/80 px-2.5 py-1.5 text-[10px] font-medium text-[#F2F6F4] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md sm:top-0 sm:left-1 sm:px-3 sm:py-2 sm:text-xs will-change-transform"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#006A4E] text-[#F2F6F4] sm:h-6 sm:w-6">
            <ShoppingBag className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">{copy.cards.shop}</span>
        </motion.div>

        {/* Orbiting Glass Card 2: Auto Reply (top right) */}
        <motion.div
          animate={
            shouldAnimate
              ? { y: [0, 8, 0], x: [0, -4, 0] }
              : { y: 0, x: 0 }
          }
          transition={{
            duration: 7.1,
            delay: 0.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-1 right-0 z-30 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0D1613]/80 px-2.5 py-1.5 text-[10px] font-medium text-[#F2F6F4] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md sm:top-4 sm:right-0 sm:px-3 sm:py-2 sm:text-xs will-change-transform"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#F42A41] text-white sm:h-6 sm:w-6">
            <MessageSquare className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">{copy.cards.reply}</span>
        </motion.div>

        {/* Orbiting Glass Card 3: Automation (bottom left) */}
        <motion.div
          animate={
            shouldAnimate
              ? { y: [0, 6, 0], x: [0, 5, 0] }
              : { y: 0, x: 0 }
          }
          transition={{
            duration: 6.7,
            delay: 1.1,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -bottom-1 left-0 z-30 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0D1613]/80 px-2.5 py-1.5 text-[10px] font-medium text-[#F2F6F4] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md sm:bottom-0 sm:left-1 sm:px-3 sm:py-2 sm:text-xs will-change-transform"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#006A4E]/90 text-[#F2F6F4] ring-1 ring-white/20 sm:h-6 sm:w-6">
            <Workflow className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap">{copy.cards.auto}</span>
        </motion.div>
      </div>
    </div>
  );
}
