import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Clock, MessageCircle } from 'lucide-react';
import { DemoImage } from '../../../components/DemoImage';
import { RESTAURANT_DISH_IMAGE_KEYS } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import {
  RESTAURANT_COPY,
  RESTAURANT_MENU,
  buildDishWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  formatRestaurantTaka,
} from '../restaurantData';
import { RestaurantLayout } from '../components/RestaurantLayout';

export function RestaurantHome() {
  const { lang } = useLanguage();
  const copy = RESTAURANT_COPY[lang];
  const reduced = useReducedMotion();

  const popularDishes = RESTAURANT_MENU.filter((item) => item.popular);
  const whatsappUrl = buildGeneralWhatsAppUrl(copy.whatsappGeneralMsg);

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <RestaurantLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF1E6] to-[#FFF8F1] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 20 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-extrabold tracking-wide text-[#C92A2A]">
              {copy.hero.kicker}
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.2] tracking-tight text-[#2B1810] sm:text-5xl lg:text-[3.3rem]">
              {copy.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B4C3E] sm:text-lg">
              {copy.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#168A45] px-7 py-3.5 text-base font-extrabold text-white shadow-[0_14px_28px_-14px_rgba(22,138,69,0.6)] hover:bg-[#117038] transition-colors"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>{copy.hero.primaryCta}</span>
              </a>
              <Link
                to="/demo/restaurant/menu"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#C92A2A]/25 bg-white px-6 py-3.5 text-base font-extrabold text-[#C92A2A] hover:border-[#C92A2A] transition-colors"
              >
                <span>{copy.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-6 text-sm font-medium text-[#7F5F50]">
              {copy.hero.note}
            </p>
          </motion.div>

          <motion.div
            initial={reduced ? undefined : { opacity: 0, scale: 0.96 }}
            animate={reduced ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <DemoImage
              imageKey="restaurantHero"
              alt={copy.hero.title}
              aspectClass="aspect-[4/3]"
              eager
              className="w-full rounded-[2rem] border-2 border-[#C92A2A]/12 shadow-[0_24px_48px_-24px_rgba(165,30,30,0.34)]"
              placeholderClassName="from-[#FFFDF9] via-[#FFE8D6] to-[#FBD1B7]"
            />
          </motion.div>
        </div>
      </section>

      {/* Popular dishes */}
      <section className="bg-[#FFF8F1] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...reveal()}>
              <p className="text-sm font-extrabold text-[#C92A2A]">
                {copy.popular.kicker}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#2B1810] sm:text-4xl">
                {copy.popular.title}
              </h2>
              <p className="mt-2.5 max-w-xl text-base text-[#6B4C3E]">
                {copy.popular.subtitle}
              </p>
            </motion.div>

            <Link
              to="/demo/restaurant/menu"
              className="inline-flex items-center gap-1.5 text-base font-extrabold text-[#C92A2A] hover:text-[#A61E1E] transition-colors shrink-0"
            >
              <span>{copy.popular.seeMenu}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {popularDishes.map((dish, idx) => {
              const dishIndex = RESTAURANT_MENU.findIndex((item) => item.id === dish.id);
              const imageKey =
                RESTAURANT_DISH_IMAGE_KEYS[dishIndex >= 0 ? dishIndex : idx] ??
                'restaurantDish1';
              return (
              <motion.article
                key={dish.id}
                {...reveal(idx * 0.04)}
                className="flex flex-col overflow-hidden rounded-[1.5rem] border border-[#C92A2A]/12 bg-white shadow-[0_14px_30px_-22px_rgba(43,24,16,0.28)]"
              >
                <DemoImage
                  imageKey={imageKey}
                  alt={dish.name[lang]}
                  aspectClass="aspect-[16/10]"
                  className="w-full rounded-t-[1.5rem]"
                  placeholderClassName="from-[#FFFFFF] via-[#FFF1E6] to-[#FBD1B7]"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-extrabold text-[#2B1810]">
                        {dish.name[lang]}
                      </h3>
                      <span className="shrink-0 text-lg font-extrabold text-[#C92A2A]">
                        {formatRestaurantTaka(dish.price, lang)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B4C3E]">
                      {dish.description[lang]}
                    </p>
                  </div>

                  <a
                    href={buildDishWhatsAppUrl(dish, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#168A45] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#117038] transition-colors"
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
      </section>

      {/* How ordering works */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="max-w-2xl">
            <p className="text-sm font-extrabold text-[#C92A2A]">
              {copy.howItWorks.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#2B1810] sm:text-4xl">
              {copy.howItWorks.title}
            </h2>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.howItWorks.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                {...reveal(idx * 0.06)}
                className="rounded-3xl border border-[#C92A2A]/12 bg-[#FFF8F1] p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C92A2A] text-sm font-extrabold text-white">
                  {step.num}
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-[#2B1810]">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#6B4C3E]">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opening hours */}
      <section className="bg-[#5C1616] py-16 text-[#FFF8F1] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <motion.div {...reveal()} className="lg:col-span-5">
            <p className="text-sm font-extrabold text-[#FDBA74]">
              {copy.hours.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
              {copy.hours.title}
            </h2>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#168A45] px-7 py-3.5 text-base font-extrabold text-white hover:bg-[#199D4F] transition-colors"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>{copy.hours.cta}</span>
            </a>
          </motion.div>

          <motion.div {...reveal(0.08)} className="lg:col-span-7">
            <div className="divide-y divide-white/15 rounded-3xl border border-white/15 bg-white/8 px-6 sm:px-8">
              {copy.hours.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1.5 py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="flex items-center gap-2.5 text-base font-semibold text-[#FFE8D6]">
                    <Clock className="h-4 w-4 text-[#FDBA74] shrink-0" aria-hidden="true" />
                    <span>{row.label}</span>
                  </span>
                  <span className="text-base font-extrabold text-white sm:text-right">
                    {row.time}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </RestaurantLayout>
  );
}
