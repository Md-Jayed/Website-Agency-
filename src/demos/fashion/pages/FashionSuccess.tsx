import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { FashionLayout } from '../components/FashionLayout';
import { FASHION_COPY, formatTaka } from '../fashionData';

interface SuccessState {
  demoRef?: string;
  paymentMethod?: string;
  total?: number;
}

export function FashionSuccess() {
  const { lang } = useLanguage();
  const copy = FASHION_COPY[lang].success;
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const state = (location.state ?? {}) as SuccessState;

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Cormorant_Garamond',Georgia,serif]";

  return (
    <FashionLayout>
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full rounded-2xl border border-[#141214]/10 bg-white p-8 sm:p-10 shadow-sm"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F6ECEF] text-[#9F3A5E]">
            <CheckCircle2 className="h-7 w-7" />
          </div>

          <p className="mt-5 text-xs font-semibold tracking-wide text-[#9F3A5E]">
            {copy.kicker}
          </p>
          <h1
            className={`${serifClass} mt-1 text-3xl sm:text-4xl font-semibold text-[#141214]`}
          >
            {copy.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C5356]">
            {copy.body}
          </p>

          <p className="mt-4 inline-flex rounded-full bg-[#F6ECEF] px-3.5 py-1 text-xs font-medium text-[#6B2640]">
            {copy.sampleDisclaimer}
          </p>

          {state.demoRef && (
            <div className="mt-7 space-y-2 rounded-xl border border-[#141214]/8 bg-[#FAF7F8] p-4 text-left text-sm">
              <div className="flex justify-between">
                <span className="text-[#5C5356]">{copy.orderRefLabel}</span>
                <span className="font-mono font-medium text-[#141214]">
                  {state.demoRef}
                </span>
              </div>
              {state.paymentMethod && (
                <div className="flex justify-between">
                  <span className="text-[#5C5356]">{copy.paymentLabel}</span>
                  <span className="font-medium text-[#141214]">
                    {state.paymentMethod}
                  </span>
                </div>
              )}
              {typeof state.total === 'number' && (
                <div className="flex justify-between border-t border-[#141214]/8 pt-2">
                  <span className="font-semibold text-[#141214]">
                    {copy.totalLabel}
                  </span>
                  <span className="font-semibold tabular-nums text-[#141214]">
                    {formatTaka(state.total, lang)}
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/demo/fashion/shop"
              className="inline-flex items-center justify-center rounded-full bg-[#141214] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#9F3A5E] transition-colors"
            >
              {copy.backToShop}
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#141214]/15 bg-white px-5 py-2.5 text-sm font-medium text-[#141214] hover:border-[#9F3A5E]/50 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{copy.backToZairasoft}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </FashionLayout>
  );
}
