import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_COPY,
  PORTFOLIO_DEMOS,
  getCategoryLabel,
  type PortfolioCategory,
  type PortfolioDemo,
} from '../data/portfolioData';
import { SITE_CONFIG } from '../data/siteContent';
import { ActionButton } from './ActionButton';
import { DemoPreview } from './DemoPreview';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  isPage?: boolean;
}

function PortfolioCard({
  demo,
  index,
}: {
  demo: PortfolioDemo;
  index: number;
}) {
  const { lang } = useLanguage();
  const copy = PORTFOLIO_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const categoryLabel = getCategoryLabel(demo.category, lang);

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        prefersReducedMotion
          ? undefined
          : { opacity: 0, scale: 0.96, transition: { duration: 0.18 } }
      }
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.36,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D1210] transition-[border-color,box-shadow] duration-250 hover:border-[#34D399]/45 hover:shadow-[0_0_0_1px_rgba(16,185,129,0.16),0_16px_38px_-18px_rgba(16,185,129,0.35)]"
    >
      {/* Stylized browser-window mockup */}
      <Link
        to={demo.route}
        tabIndex={-1}
        aria-hidden="true"
        className="relative aspect-[16/11] w-full overflow-hidden border-b border-white/8 bg-[#0A0E0C] block"
      >
        <div
          className={`h-full w-full transition-transform duration-500 ease-out ${
            prefersReducedMotion ? '' : 'group-hover:scale-[1.05]'
          }`}
        >
          <DemoPreview
            theme={demo.theme}
            alt={demo.title[lang]}
            badgeText={copy.sampleBadge}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#34D399] whitespace-nowrap">
              {categoryLabel}
            </span>
            <span className="text-[#9EB0A6] tabular-nums whitespace-nowrap">
              {demo.pagesLabel[lang]}
            </span>
          </div>

          <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#F2F6F4] leading-snug">
            {demo.title[lang]}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#9EB0A6]">
            {demo.description[lang]}
          </p>
        </div>

        <Link
          to={demo.route}
          className="mt-1 inline-flex w-full items-center justify-between rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-[#D1DDD6] transition-all duration-200 group-hover:border-[#34D399]/60 group-hover:bg-[#10B981] group-hover:text-[#04160F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
        >
          <span className="whitespace-nowrap">{copy.viewDemoCta}</span>
          <ArrowRight
            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
              prefersReducedMotion ? '' : 'group-hover:translate-x-0.5'
            }`}
            aria-hidden="true"
          />
        </Link>
      </div>
    </motion.article>
  );
}

export function PortfolioSection({ isPage = false }: PortfolioSectionProps) {
  const { lang } = useLanguage();
  const copy = PORTFOLIO_COPY[lang];
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('all');

  const filteredDemos =
    activeCategory === 'all'
      ? PORTFOLIO_DEMOS
      : PORTFOLIO_DEMOS.filter((demo) => demo.category === activeCategory);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    copy.whatsappPrefill
  )}`;

  return (
    <section
      id="portfolio"
      className={
        isPage
          ? 'pt-28 pb-20 sm:pt-36 sm:pb-28'
          : 'border-t border-white/8 bg-[#0A0E0C]/50 py-20 sm:py-28'
      }
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <Reveal className="flex flex-col gap-3 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#34D399]">
            {copy.kicker}
          </p>
          {isPage ? (
            <h1
              className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F2F6F4] leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h1>
          ) : (
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F6F4] leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              {copy.title}
            </h2>
          )}
          <p className="text-base text-[#9EB0A6] leading-relaxed max-w-[62ch]">
            {copy.subtitle}
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={copy.kicker}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#0D1210] p-1.5"
          >
            {PORTFOLIO_CATEGORIES.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#04160F]'
                      : 'text-[#A9BAB1] hover:text-[#F2F6F4]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter-active"
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute inset-0 rounded-lg bg-[#10B981]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label[lang]}</span>
                </button>
              );
            })}
          </div>

          {!isPage && (
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#6EE7B7] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.viewAllCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        {/* Demo Cards Grid: 1 col mobile, 2 cols tablet, 4 cols desktop */}
        {filteredDemos.length > 0 ? (
          <motion.div
            layout={!prefersReducedMotion}
            className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredDemos.map((demo, idx) => (
                <PortfolioCard key={demo.slug} demo={demo} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="mt-10 rounded-xl border border-white/10 bg-[#0D1210] px-6 py-10 text-center text-sm text-[#9EB0A6]">
            {copy.emptyState}
          </p>
        )}

        <Reveal
          delay={0.1}
          className="mt-8 flex flex-col items-center justify-center gap-3 rounded-xl border border-[#34D399]/20 bg-[#0D1210] px-5 py-4 text-center sm:flex-row sm:gap-4"
        >
          <p className="text-xs sm:text-sm text-[#C8D4CD]">
            {lang === 'bn'
              ? 'আপনার ব্যবসার জন্য ২ ঘণ্টায় নমুনা ডিজাইন দেখতে চান? মাত্র ৳৫০০'
              : 'Want to see a sample design for your business in 2 hours? Only ৳500'}
          </p>
          <Link
            to="/#demo-offer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#34D399]/40 bg-[#006A4E]/30 px-3.5 py-1.5 text-xs font-semibold text-[#ECFDF5] hover:border-[#34D399]/70 hover:bg-[#006A4E]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <Zap className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
            <span>{lang === 'bn' ? 'ডেমো দেখুন' : 'See demo offer'}</span>
          </Link>
        </Reveal>

        {/* Bottom Call to Action Banner */}
        <Reveal
          delay={0.14}
          className="mt-14 flex flex-col gap-6 rounded-2xl border border-[#10B981]/30 bg-[#0F1814] p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between"
        >
          <p
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F2F6F4] max-w-2xl leading-snug"
            style={{ textWrap: 'balance' }}
          >
            {copy.ctaBannerTitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <ActionButton href={whatsappUrl} variant="primary" className="px-5 py-3">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{copy.whatsappCta}</span>
            </ActionButton>
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#121916] px-5 py-3 text-sm font-medium text-[#F2F6F4] whitespace-nowrap shrink-0 transition-colors hover:border-[#34D399]/50 hover:bg-[#17211C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
            >
              {copy.quoteCta}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
