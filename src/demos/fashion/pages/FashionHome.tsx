import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { DemoImage } from '../../../components/DemoImage';
import { FashionLayout } from '../components/FashionLayout';
import { ProductCard } from '../components/ProductCard';
import {
  FASHION_CATEGORIES,
  FASHION_COPY,
  FASHION_PRODUCTS,
} from '../fashionData';

export function FashionHome() {
  const { lang } = useLanguage();
  const copy = FASHION_COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Cormorant_Garamond',Georgia,serif]";

  const featured = FASHION_PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const categories = FASHION_CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <FashionLayout>
      {/* Offers Strip */}
      <div className="border-b border-[#141214]/8 bg-[#F6ECEF] px-4 py-2 text-center text-xs font-medium text-[#5A293C]">
        {copy.offersStrip}
      </div>

      {/* Editorial Hero Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
              {copy.hero.kicker}
            </p>
            <h1
              className={`${serifClass} mt-3 font-semibold text-[#141214] leading-[1.08] tracking-tight`}
              style={{
                fontSize: 'clamp(2.4rem, 4.8vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              {copy.hero.title}
            </h1>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#5C5356]">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/demo/fashion/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#141214] px-6 py-3 text-sm font-medium text-white hover:bg-[#9F3A5E] transition-colors whitespace-nowrap"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#featured-picks"
                className="inline-flex items-center rounded-full border border-[#141214]/20 bg-white px-6 py-3 text-sm font-medium text-[#141214] hover:border-[#9F3A5E]/50 hover:text-[#9F3A5E] transition-colors whitespace-nowrap"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>

            <p className="mt-7 text-xs text-[#7A6E72]">{copy.hero.note}</p>
          </motion.div>

          {/* Editorial Paired Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-4 lg:col-span-6"
          >
            <Link
              to={`/demo/fashion/product/${FASHION_PRODUCTS[0].slug}`}
              className="aspect-[3/4] overflow-hidden rounded-2xl border border-[#141214]/10 shadow-sm hover:-translate-y-1 transition-transform duration-300"
            >
              <DemoImage
                imageKey="fashionHero1"
                alt={FASHION_PRODUCTS[0].name[lang]}
                eager
                className="h-full w-full"
                placeholderClassName="from-[#F9EBF0] via-[#F4DCE5] to-[#E9C9D6]"
              />
            </Link>
            <Link
              to={`/demo/fashion/product/${FASHION_PRODUCTS[1].slug}`}
              className="mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-[#141214]/10 shadow-sm hover:-translate-y-1 transition-transform duration-300"
            >
              <DemoImage
                imageKey="fashionHero2"
                alt={FASHION_PRODUCTS[1].name[lang]}
                eager
                className="h-full w-full"
                placeholderClassName="from-[#ECEEEF] via-[#DFE2E5] to-[#CFD4D8]"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        id="featured-picks"
        className="border-t border-[#141214]/8 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
                {copy.home.featuredKicker}
              </p>
              <h2
                className={`${serifClass} mt-1 text-3xl sm:text-4xl font-semibold text-[#141214]`}
              >
                {copy.home.featuredTitle}
              </h2>
            </div>
            <Link
              to="/demo/fashion/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141214] hover:text-[#9F3A5E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{copy.home.viewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, idx) => (
              <ProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Row */}
      <section className="border-t border-[#141214]/8 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
            {copy.home.categoriesKicker}
          </p>
          <h2
            className={`${serifClass} mt-1 text-3xl sm:text-4xl font-semibold text-[#141214]`}
          >
            {copy.home.categoriesTitle}
          </h2>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/demo/fashion/shop?category=${cat.id}`}
                className="group flex flex-col justify-between rounded-xl border border-[#141214]/10 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9F3A5E]/40 hover:shadow-sm"
                style={{ backgroundColor: cat.swatch }}
              >
                <span
                  className="h-2 w-8 rounded-full"
                  style={{ backgroundColor: cat.accent }}
                />
                <div className="mt-8">
                  <p className="text-base font-semibold text-[#141214] group-hover:text-[#9F3A5E] transition-colors">
                    {cat.label[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C5356]">
                    {cat.subtitle[lang]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Sample Store Note */}
      <section className="border-t border-[#141214]/8 bg-[#F6ECEF] py-14 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
            {copy.home.noteKicker}
          </p>
          <h2
            className={`${serifClass} mt-2 text-2xl sm:text-4xl font-semibold text-[#141214]`}
          >
            {copy.home.noteTitle}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C5356]">
            {copy.home.noteBody}
          </p>
        </div>
      </section>
    </FashionLayout>
  );
}
