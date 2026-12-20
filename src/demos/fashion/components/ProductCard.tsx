import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { DemoImage } from '../../../components/DemoImage';
import { useLanguage } from '../../../context/LanguageContext';
import { FASHION_PRODUCT_IMAGE_MAP } from '../../../data/demoImages';
import {
  FASHION_CATEGORIES,
  formatTaka,
  type FashionProduct,
} from '../fashionData';

interface ProductCardProps {
  product: FashionProduct;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { lang } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const categoryLabel =
    FASHION_CATEGORIES.find((c) => c.id === product.category)?.label[lang] ??
    product.category;
  const imageKey = FASHION_PRODUCT_IMAGE_MAP[product.slug] ?? 'fashionProduct1';

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex h-full flex-col"
    >
      <Link
        to={`/demo/fashion/product/${product.slug}`}
        className="flex h-full flex-col rounded-xl bg-white border border-[#141214]/8 overflow-hidden transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_16px_36px_-18px_rgba(20,18,20,0.22)] hover:border-[#9F3A5E]/35"
      >
        {/* Garment Image from central demoImages.ts */}
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <DemoImage
            imageKey={imageKey}
            alt={product.name[lang]}
            className="h-full w-full"
            imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            placeholderClassName="from-[#F9F1F4] via-[#F2E3E8] to-[#E9D3DC]"
          />
          {product.tag && (
            <span className="absolute top-3 left-3 text-[11px] font-medium text-[#141214] bg-white/85 px-2 py-0.5 rounded-sm backdrop-blur-xs">
              {product.tag[lang]}
            </span>
          )}
        </div>

        {/* Clean Metadata */}
        <div className="flex flex-1 flex-col justify-between gap-3 p-4">
          <div>
            <p className="text-[11px] font-medium text-[#7A6E72]">
              {categoryLabel}
            </p>
            <h3 className="mt-1 text-base font-semibold text-[#141214] leading-snug group-hover:text-[#9F3A5E] transition-colors">
              {product.name[lang]}
            </h3>
            <p className="mt-1 text-xs text-[#6B6165] line-clamp-1">
              {product.shortDesc[lang]}
            </p>
          </div>

          <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#141214]/6">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tabular-nums text-[#141214]">
                {formatTaka(product.price, lang)}
              </span>
              {product.compareAt && (
                <span className="text-xs tabular-nums text-[#94898D] line-through">
                  {formatTaka(product.compareAt, lang)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.id}
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
