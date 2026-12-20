import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Info, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import {
  RESTAURANT_BRAND,
  RESTAURANT_COPY,
  buildGeneralWhatsAppUrl,
} from '../restaurantData';
import { RestaurantLayout } from '../components/RestaurantLayout';

export function RestaurantContact() {
  const { lang } = useLanguage();
  const copy = RESTAURANT_COPY[lang];
  const contactCopy = copy.contactPage;
  const reduced = useReducedMotion();

  const whatsappUrl = buildGeneralWhatsAppUrl(copy.whatsappGeneralMsg);

  return (
    <RestaurantLayout>
      <section className="bg-gradient-to-b from-[#FFF1E6] to-[#FFF8F1] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-sm font-extrabold text-[#C92A2A]">
              {contactCopy.kicker}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#2B1810] sm:text-5xl">
              {contactCopy.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#6B4C3E] sm:text-lg">
              {contactCopy.subtitle}
            </p>
          </motion.div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* WhatsApp */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-[#C92A2A]/12 bg-white p-7 shadow-[0_14px_30px_-22px_rgba(43,24,16,0.28)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#168A45]">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#2B1810]">
                {contactCopy.whatsappTitle}
              </h2>
              <p className="mt-2 text-base text-[#6B4C3E]">
                {contactCopy.whatsappDesc}
              </p>
              <p className="mt-3 text-sm font-bold text-[#168A45]">
                +{RESTAURANT_BRAND.whatsappNumber}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#168A45] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#117038] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{contactCopy.whatsappBtn}</span>
              </a>
            </motion.div>

            {/* Phone placeholder */}
            <motion.div
              initial={reduced ? undefined : { opacity: 0, y: 14 }}
              animate={reduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="rounded-3xl border border-[#C92A2A]/12 bg-white p-7 shadow-[0_14px_30px_-22px_rgba(43,24,16,0.28)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFE8D6] text-[#C92A2A]">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#2B1810]">
                {contactCopy.phoneTitle}
              </h2>
              <p className="mt-2 text-base text-[#6B4C3E]">
                {contactCopy.phoneDesc}
              </p>
              <p className="mt-4 text-2xl font-extrabold tracking-wide text-[#C92A2A]">
                {RESTAURANT_BRAND.phonePlaceholder}
              </p>
            </motion.div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            {/* Opening hours */}
            <div className="rounded-3xl bg-[#5C1616] p-7 text-[#FFF8F1] lg:col-span-5">
              <h2 className="flex items-center gap-2.5 text-xl font-extrabold">
                <Clock className="h-5 w-5 text-[#FDBA74]" aria-hidden="true" />
                <span>{contactCopy.hoursTitle}</span>
              </h2>
              <div className="mt-5 divide-y divide-white/15">
                {copy.hours.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm font-semibold text-[#FFE8D6]">
                      {row.label}
                    </span>
                    <span className="text-sm font-extrabold text-white">
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Short how to order guide */}
            <div className="rounded-3xl border border-[#C92A2A]/12 bg-white p-7 lg:col-span-7">
              <h2 className="text-xl font-extrabold text-[#2B1810]">
                {contactCopy.guideTitle}
              </h2>
              <ol className="mt-5 space-y-4">
                {contactCopy.guideSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFE8D6] text-sm font-extrabold text-[#C92A2A]">
                      {lang === 'bn'
                        ? ['১', '২', '৩', '৪'][index] ?? String(index + 1)
                        : index + 1}
                    </span>
                    <p className="pt-1 text-base leading-relaxed text-[#4B3126]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#C92A2A]/20 bg-[#FFF1E6] p-5 text-sm font-medium text-[#5C1616]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C92A2A]" aria-hidden="true" />
            <p>{contactCopy.sampleNote}</p>
          </div>
        </div>
      </section>
    </RestaurantLayout>
  );
}
