import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useFashionCart } from '../FashionCartContext';
import { DemoImage } from '../../../components/DemoImage';
import { FASHION_PRODUCT_IMAGE_MAP } from '../../../data/demoImages';
import { FashionLayout } from '../components/FashionLayout';
import { ProductCard } from '../components/ProductCard';
import {
  FASHION_CATEGORIES,
  FASHION_COPY,
  FASHION_PRODUCTS,
  formatTaka,
} from '../fashionData';

const GALLERY_VIEWS: Array<'front' | 'detail' | 'folded'> = [
  'front',
  'detail',
  'folded',
];

export function FashionProduct() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  const copy = FASHION_COPY[lang].product;
  const { addItem } = useFashionCart();

  const product = FASHION_PRODUCTS.find((p) => p.slug === slug);

  const [viewIndex, setViewIndex] = useState(0);
  const [selectedColorId, setSelectedColorId] = useState(
    product?.colors[0]?.id ?? ''
  );
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? '');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColorId(product.colors[0].id);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
      setViewIndex(0);
      setJustAdded(false);
    }
  }, [product]);

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Cormorant_Garamond',Georgia,serif]";

  if (!product) {
    return (
      <FashionLayout>
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 className={`${serifClass} text-3xl font-semibold text-[#141214]`}>
            {copy.notFoundTitle}
          </h1>
          <p className="mt-3 text-sm text-[#5C5356]">{copy.notFoundBody}</p>
          <Link
            to="/demo/fashion/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141214] px-6 py-2.5 text-sm font-medium text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{copy.backToShop}</span>
          </Link>
        </div>
      </FashionLayout>
    );
  }

  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const categoryLabel =
    FASHION_CATEGORIES.find((c) => c.id === product.category)?.label[lang] ??
    product.category;
  const related = FASHION_PRODUCTS.filter(
    (p) => p.slug !== product.slug && (p.category === product.category || p.featured)
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem({
      slug: product.slug,
      size: selectedSize,
      colorId: activeColor.id,
      quantity,
      unitPrice: product.price,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2200);
  };

  return (
    <FashionLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        <Link
          to="/demo/fashion/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5356] hover:text-[#9F3A5E] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{copy.backToShop}</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#141214]/10 bg-white">
              <DemoImage
                imageKey={FASHION_PRODUCT_IMAGE_MAP[product.slug] ?? 'fashionProduct1'}
                alt={product.name[lang]}
                eager
                className="h-full w-full"
                imgClassName={
                  viewIndex === 1
                    ? 'scale-125'
                    : viewIndex === 2
                    ? 'scale-110 -translate-y-2'
                    : ''
                }
                placeholderClassName="from-[#F9F1F4] via-[#F2E3E8] to-[#E9D3DC]"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {GALLERY_VIEWS.map((view, idx) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => setViewIndex(idx)}
                  aria-label={`View ${idx + 1}`}
                  className={`aspect-[4/3] overflow-hidden rounded-xl border-2 cursor-pointer transition-colors ${
                    viewIndex === idx
                      ? 'border-[#141214]'
                      : 'border-transparent hover:border-[#9F3A5E]/40'
                  }`}
                >
                  <DemoImage
                    imageKey={FASHION_PRODUCT_IMAGE_MAP[product.slug] ?? 'fashionProduct1'}
                    alt={`${product.name[lang]} view ${idx + 1}`}
                    className="h-full w-full"
                    imgClassName={
                      idx === 1
                        ? 'scale-150'
                        : idx === 2
                        ? 'scale-115 -translate-y-1'
                        : ''
                    }
                    placeholderClassName="from-[#F9F1F4] via-[#F2E3E8] to-[#E9D3DC]"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Contiguous Purchase Module */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
              {categoryLabel}
            </p>
            <h1
              className={`${serifClass} mt-1.5 text-3xl sm:text-4xl font-semibold text-[#141214]`}
            >
              {product.name[lang]}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold tabular-nums text-[#141214]">
                {formatTaka(product.price, lang)}
              </span>
              {product.compareAt && (
                <span className="text-base tabular-nums text-[#94898D] line-through">
                  {formatTaka(product.compareAt, lang)}
                </span>
              )}
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5C5356]">
              {product.description[lang]}
            </p>

            {/* Color picker */}
            <div className="mt-7">
              <p className="text-xs font-semibold text-[#141214]">
                {copy.colorLabel}:{' '}
                <span className="font-normal text-[#5C5356]">
                  {activeColor.label[lang]}
                </span>
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {product.colors.map((c) => {
                  const active = c.id === activeColor.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedColorId(c.id)}
                      aria-label={c.label[lang]}
                      className={`h-8 w-8 rounded-full border-2 cursor-pointer transition-transform ${
                        active
                          ? 'border-[#141214] scale-110'
                          : 'border-black/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size picker */}
            <div className="mt-6">
              <p className="text-xs font-semibold text-[#141214]">
                {copy.sizeLabel}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-12 rounded-lg border px-4 py-2 text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                        active
                          ? 'border-[#141214] bg-[#141214] text-white'
                          : 'border-[#141214]/15 bg-white text-[#141214] hover:border-[#9F3A5E]/50'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#141214]/15 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-11 w-10 items-center justify-center text-[#141214] hover:text-[#9F3A5E] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#141214]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-11 w-10 items-center justify-center text-[#141214] hover:text-[#9F3A5E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex flex-1 min-w-[200px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white cursor-pointer transition-colors ${
                  justAdded
                    ? 'bg-[#9F3A5E]'
                    : 'bg-[#141214] hover:bg-[#9F3A5E]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{copy.addedFeedback}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>{copy.addToCart}</span>
                  </>
                )}
              </button>
            </div>

            {justAdded && (
              <div className="mt-3">
                <Link
                  to="/demo/fashion/cart"
                  className="text-sm font-medium text-[#9F3A5E] underline underline-offset-4"
                >
                  {copy.viewCart}
                </Link>
              </div>
            )}

            {/* Fabric & Delivery Notes */}
            <div className="mt-8 border-t border-[#141214]/10 pt-6 space-y-3">
              <div>
                <h2 className="text-xs font-semibold text-[#141214]">
                  {copy.detailsHeading}
                </h2>
                <p className="mt-1 text-sm text-[#5C5356]">
                  {product.fabricNote[lang]}
                </p>
              </div>
              <p className="text-xs text-[#7A6E72]">{copy.deliveryNote}</p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[#141214]/10 pt-14">
            <h2
              className={`${serifClass} text-2xl sm:text-3xl font-semibold text-[#141214]`}
            >
              {copy.relatedHeading}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item, idx) => (
                <ProductCard key={item.slug} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </FashionLayout>
  );
}
