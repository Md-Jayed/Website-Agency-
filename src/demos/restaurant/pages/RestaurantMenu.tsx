import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Info, MessageCircle } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { RESTAURANT_DISH_IMAGE_KEYS } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import {
  MENU_CATEGORIES,
  RESTAURANT_COPY,
  RESTAURANT_MENU,
  buildDishWhatsAppUrl,
  formatRestaurantTaka,
  type MenuCategoryId,
} from '../restaurantData';
import { RestaurantLayout } from '../components/RestaurantLayout';

export function RestaurantMenu() {
  const { lang } = useLanguage();
  const copy = RESTAURANT_COPY[lang];
  const reduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <RestaurantLayout>
      <section className="bg-gradient-to-b from-[#FFF1E6] to-[#FFF8F1] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-extrabold text-[#C92A2A]">
              {copy.menuPage.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2B1810] sm:text-5xl">
              {copy.menuPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6B4C3E] sm:text-lg">
              {copy.menuPage.subtitle}
            </p>
          </motion.div>

          {/* Category filter pills */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-8 flex flex-wrap gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#C92A2A] text-white'
                  : 'border border-[#C92A2A]/20 bg-white text-[#6B4C3E] hover:border-[#C92A2A] hover:text-[#C92A2A]'
              }`}
            >
              {lang === 'bn' ? 'সব খাবার' : 'All Items'}
            </button>
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-extrabold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C92A2A] text-white'
                      : 'border border-[#C92A2A]/20 bg-white text-[#6B4C3E] hover:border-[#C92A2A] hover:text-[#C92A2A]'
                  }`}
                >
                  {category.title[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FFF8F1] pb-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-10">
          {visibleCategories.map((category) => {
            const items = RESTAURANT_MENU.filter(
              (item) => item.category === category.id
            );
            return (
              <div key={category.id}>
                <div className="border-b border-[#C92A2A]/15 pb-4">
                  <h2 className="text-2xl font-extrabold text-[#2B1810] sm:text-3xl">
                    {category.title[lang]}
                  </h2>
                  <p className="mt-1 text-base text-[#6B4C3E]">
                    {category.subtitle[lang]}
                  </p>
                </div>

                <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, idx) => {
                    const globalIdx = RESTAURANT_MENU.findIndex((m) => m.id === item.id);
                    const imageKey =
                      RESTAURANT_DISH_IMAGE_KEYS[globalIdx >= 0 ? globalIdx : idx] ??
                      'restaurantDish1';
                    return (
                    <motion.article
                      key={item.id}
                      initial={reduced ? undefined : { opacity: 0, y: 14 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.04, 0.2),
                      }}
                      className="flex flex-col overflow-hidden rounded-[1.5rem] border border-[#C92A2A]/12 bg-white shadow-[0_14px_28px_-22px_rgba(43,24,16,0.28)]"
                    >
                      <div className="relative">
                        <DemoImage
                          imageKey={imageKey}
                          alt={item.name[lang]}
                          aspectClass="aspect-[16/10]"
                          className="w-full rounded-t-[1.5rem]"
                          placeholderClassName="from-[#FFFFFF] via-[#FFF1E6] to-[#FBD1B7]"
                        />
                        {item.popular && (
                          <span className="absolute top-3 right-3 rounded-full bg-[#C92A2A] px-3 py-1 text-xs font-extrabold text-white shadow-sm">
                            {copy.menuPage.popularBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-lg font-extrabold text-[#2B1810]">
                              {item.name[lang]}
                            </h3>
                            <span className="shrink-0 text-lg font-extrabold text-[#C92A2A]">
                              {formatRestaurantTaka(item.price, lang)}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#6B4C3E]">
                            {item.description[lang]}
                          </p>
                        </div>

                        <a
                          href={buildDishWhatsAppUrl(item, lang)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#168A45] px-4 py-3 text-sm font-extrabold text-white hover:bg-[#117038] transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>{copy.menuPage.orderItem}</span>
                        </a>
                      </div>
                    </motion.article>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="flex items-start gap-3 rounded-2xl border border-[#C92A2A]/20 bg-[#FFF1E6] p-5 text-sm font-medium text-[#5C1616]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C92A2A]" aria-hidden="true" />
            <p>{copy.menuPage.sampleNote}</p>
          </div>
        </div>
      </section>
    </RestaurantLayout>
  );
}
