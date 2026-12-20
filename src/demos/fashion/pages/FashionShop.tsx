import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLanguage } from '../../../context/LanguageContext';
import { FashionLayout } from '../components/FashionLayout';
import { ProductCard } from '../components/ProductCard';
import {
  FASHION_CATEGORIES,
  FASHION_COPY,
  FASHION_PRODUCTS,
  type FashionCategoryId,
} from '../fashionData';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export function FashionShop() {
  const { lang } = useLanguage();
  const copy = FASHION_COPY[lang].shop;
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCat = (searchParams.get('category') as FashionCategoryId) || 'all';
  const category: FashionCategoryId = FASHION_CATEGORIES.some(
    (c) => c.id === rawCat
  )
    ? rawCat
    : 'all';
  const [sort, setSort] = useState<SortOption>('featured');

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Cormorant_Garamond',Georgia,serif]";

  const handleCategoryChange = (next: FashionCategoryId) => {
    const updated = new URLSearchParams(searchParams);
    if (next === 'all') {
      updated.delete('category');
    } else {
      updated.set('category', next);
    }
    setSearchParams(updated, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const base =
      category === 'all'
        ? [...FASHION_PRODUCTS]
        : FASHION_PRODUCTS.filter((p) => p.category === category);

    switch (sort) {
      case 'price-asc':
        return base.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return base.sort((a, b) => b.price - a.price);
      case 'newest':
        return base.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
      default:
        return base.sort(
          (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
        );
    }
  }, [category, sort]);

  return (
    <FashionLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
            {copy.kicker}
          </p>
          <h1
            className={`${serifClass} mt-1 text-4xl sm:text-5xl font-semibold text-[#141214]`}
          >
            {copy.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5C5356]">
            {copy.subtitle}
          </p>
        </div>

        {/* Category filter & sort bar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-[#141214]/10 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {FASHION_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium cursor-pointer transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#141214] text-white'
                      : 'border border-[#141214]/12 bg-white text-[#4A4245] hover:border-[#9F3A5E]/40 hover:text-[#9F3A5E]'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="text-xs text-[#7A6E72] whitespace-nowrap">
              {copy.showingCount(filteredProducts.length)}
            </span>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5356]">
              <span>{copy.sortLabel}</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-lg border border-[#141214]/15 bg-white px-3 py-1.5 text-xs sm:text-sm text-[#141214] focus:border-[#9F3A5E] focus:outline-none"
              >
                <option value="featured">{copy.sortOptions.featured}</option>
                <option value="newest">{copy.sortOptions.newest}</option>
                <option value="price-asc">{copy.sortOptions.priceAsc}</option>
                <option value="price-desc">{copy.sortOptions.priceDesc}</option>
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-[#141214]/10 bg-white p-10 text-center">
            <p className="text-sm text-[#5C5356]">{copy.emptyState}</p>
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className="mt-4 rounded-full bg-[#141214] px-5 py-2 text-xs font-medium text-white cursor-pointer"
            >
              {copy.resetFilter}
            </button>
          </div>
        )}
      </div>
    </FashionLayout>
  );
}
