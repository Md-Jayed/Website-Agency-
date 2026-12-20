import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useFashionCart } from '../FashionCartContext';
import { DemoImage } from '../../../components/DemoImage';
import { FASHION_PRODUCT_IMAGE_MAP } from '../../../data/demoImages';
import { FashionLayout } from '../components/FashionLayout';
import {
  FASHION_COPY,
  FASHION_PRODUCTS,
  formatTaka,
} from '../fashionData';

export function FashionCart() {
  const { lang } = useLanguage();
  const copy = FASHION_COPY[lang].cart;
  const { items, subtotal, deliveryCharge, total, updateQuantity, removeItem } =
    useFashionCart();

  const serifClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Cormorant_Garamond',Georgia,serif]";

  return (
    <FashionLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <p className="text-xs font-semibold tracking-wide text-[#9F3A5E]">
          {copy.kicker}
        </p>
        <h1
          className={`${serifClass} mt-1 text-4xl sm:text-5xl font-semibold text-[#141214]`}
        >
          {copy.title}
        </h1>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#141214]/10 bg-white px-6 py-16 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#C8B8BE]" />
            <h2 className={`${serifClass} mt-4 text-2xl font-semibold text-[#141214]`}>
              {copy.emptyTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-sm text-[#5C5356]">
              {copy.emptyBody}
            </p>
            <Link
              to="/demo/fashion/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#141214] px-6 py-3 text-sm font-medium text-white hover:bg-[#9F3A5E] transition-colors"
            >
              <span>{copy.continueShopping}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Items List */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const product = FASHION_PRODUCTS.find((p) => p.slug === item.slug);
                if (!product) return null;
                const color =
                  product.colors.find((c) => c.id === item.colorId) ??
                  product.colors[0];

                return (
                  <div
                    key={item.key}
                    className="flex gap-4 rounded-2xl border border-[#141214]/10 bg-white p-4 sm:gap-5 sm:p-5"
                  >
                    <Link
                      to={`/demo/fashion/product/${product.slug}`}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-[#141214]/8 sm:h-28 sm:w-24"
                    >
                      <DemoImage
                        imageKey={FASHION_PRODUCT_IMAGE_MAP[product.slug] ?? 'fashionProduct1'}
                        alt={product.name[lang]}
                        className="h-full w-full"
                        placeholderClassName="from-[#F9F1F4] via-[#F2E3E8] to-[#E9D3DC]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/demo/fashion/product/${product.slug}`}
                            className="text-base font-semibold text-[#141214] hover:text-[#9F3A5E] transition-colors"
                          >
                            {product.name[lang]}
                          </Link>
                          <p className="mt-1 text-xs text-[#6B6165]">
                            {copy.sizeShort}: {item.size}
                            <span className="mx-2 text-[#C8B8BE]">·</span>
                            {copy.colorShort}: {color.label[lang]}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`${copy.remove} ${product.name[lang]}`}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#7A6E72] hover:text-rose-700 cursor-pointer transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="hidden sm:inline">{copy.remove}</span>
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center rounded-full border border-[#141214]/15 bg-[#FAF7F8]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="inline-flex h-8 w-8 items-center justify-center text-[#141214] hover:text-[#9F3A5E] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums text-[#141214]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="inline-flex h-8 w-8 items-center justify-center text-[#141214] hover:text-[#9F3A5E] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-sm sm:text-base font-semibold tabular-nums text-[#141214]">
                          {formatTaka(item.unitPrice * item.quantity, lang)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-[#141214]/10 bg-white p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#5C5356]">{copy.subtotal}</span>
                    <span className="font-medium tabular-nums text-[#141214]">
                      {formatTaka(subtotal, lang)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#5C5356]">{copy.delivery}</span>
                    <span className="font-medium tabular-nums text-[#141214]">
                      {deliveryCharge === 0
                        ? copy.freeLabel
                        : formatTaka(deliveryCharge, lang)}
                    </span>
                  </div>
                  <p className="text-xs text-[#7A6E72]">{copy.deliveryHint}</p>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-[#141214]/10 pt-5">
                  <span className="text-base font-semibold text-[#141214]">
                    {copy.total}
                  </span>
                  <span className="text-xl font-semibold tabular-nums text-[#141214]">
                    {formatTaka(total, lang)}
                  </span>
                </div>

                <Link
                  to="/demo/fashion/checkout"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141214] px-6 py-3 text-sm font-medium text-white hover:bg-[#9F3A5E] transition-colors"
                >
                  <span>{copy.proceedCheckout}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <p className="mt-4 text-[11px] leading-relaxed text-[#7A6E72] text-center">
                  {copy.sampleNotice}
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </FashionLayout>
  );
}
