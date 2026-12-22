import type { ComponentType } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { ActionButton } from '../components/ActionButton';
import { DemoPreview } from '../components/DemoPreview';
import { LogoMark } from '../components/LogoMark';
import { useLanguage } from '../context/LanguageContext';
import {
  PORTFOLIO_COPY,
  PORTFOLIO_DEMOS,
  getCategoryLabel,
} from '../data/portfolioData';
import { SITE_CONFIG } from '../data/siteContent';

/**
 * Drop real interactive demo components here by slug when ready:
 * e.g. honey: HoneyDemo, fashion: FashionDemo
 */
const REAL_DEMOS: Record<string, ComponentType> = {};

export function DemoPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const copy = PORTFOLIO_COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  const demo = PORTFOLIO_DEMOS.find((item) => item.slug === slug);
  const RealDemoComponent = slug ? REAL_DEMOS[slug] : undefined;

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    demo ? copy.demoWhatsappPrefill(demo.title[lang]) : copy.whatsappPrefill
  )}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#070A09] text-[#F2F6F4]">
      {/* Thin persistent demo top bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070A09]/92 backdrop-blur-md">
        <div className="mx-auto flex h-11 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <div className="inline-flex items-center gap-2 min-w-0">
            <LogoMark className="h-4 w-4 shrink-0" />
            <span className="truncate text-xs font-medium text-[#C8D4CD]">
              {copy.demoTopBarLabel}
            </span>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#F2F6F4] hover:border-[#34D399]/50 hover:text-[#34D399] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </header>

      {/* Render real demo component when added, otherwise friendly Coming Soon page */}
      {RealDemoComponent ? (
        <main className="flex-1">
          <RealDemoComponent />
        </main>
      ) : (
        <main className="flex flex-1 items-center justify-center px-6 py-16 sm:py-24">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0D1210]"
          >
            {demo && (
              <div className="aspect-[16/9] w-full border-b border-white/8">
                <DemoPreview theme={demo.theme} />
              </div>
            )}

            <div className="p-7 sm:p-9 text-center">
              <p className="text-xs font-medium tracking-wide text-[#34D399]">
                {copy.sampleBadge}
                {demo && (
                  <>
                    <span className="mx-2 text-[#6E8177]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#9EB0A6]">
                      {getCategoryLabel(demo.category, lang)}
                    </span>
                    <span className="mx-2 text-[#6E8177]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#9EB0A6]">
                      {demo.pagesLabel[lang]}
                    </span>
                  </>
                )}
              </p>

              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F2F6F4]">
                {demo ? demo.title[lang] : copy.comingSoonTitle}
              </h1>

              <p className="mt-2 text-base font-medium text-[#34D399]">
                {demo ? copy.comingSoonTitle : null}
              </p>

              <p className="mx-auto mt-3 max-w-md text-sm sm:text-base leading-relaxed text-[#9EB0A6]">
                {demo ? demo.description[lang] : copy.comingSoonBody}
              </p>
              {demo && (
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#6E8177]">
                  {copy.comingSoonBody}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/14 bg-[#121916] px-5 py-2.5 text-sm font-medium text-[#F2F6F4] hover:border-[#34D399]/50 hover:bg-[#17211C] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.backToPortfolio}</span>
                </Link>
                <ActionButton href={whatsappUrl} variant="primary">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.askAboutDemo}</span>
                </ActionButton>
              </div>
            </div>
          </motion.div>
        </main>
      )}
    </div>
  );
}
