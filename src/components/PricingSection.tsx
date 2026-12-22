import { Check, MessageCircle, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG, type PricingTier } from '../data/siteContent';
import { ActionButton } from './ActionButton';
import { Reveal, SectionHeading } from './Reveal';

interface PricingSectionProps {
  onSelectPlan: (planId: string) => void;
}

function PricingCard({
  tier,
  popularLabel,
  isBangla,
  delay,
  onSelectPlan,
}: {
  tier: PricingTier;
  popularLabel: string;
  isBangla: boolean;
  delay: number;
  onSelectPlan: (planId: string) => void;
}) {
  const isPopular = Boolean(tier.popular);

  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`card-emerald-hover relative flex h-full flex-col rounded-2xl border p-7 sm:p-8 ${
          isPopular
            ? 'border-[#10B981]/60 bg-[#0F1814] shadow-[0_0_0_1px_rgba(16,185,129,0.18),0_20px_48px_-24px_rgba(16,185,129,0.45)]'
            : 'border-white/10 bg-[#0D1210]'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-xl font-semibold text-[#F2F6F4]">
            {tier.name}
          </h3>
          {isPopular && (
            <span className="text-xs font-semibold tracking-wide text-[#34D399]">
              {popularLabel}
            </span>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-1 border-b border-white/8 pb-6">
          {tier.priceLabel && (
            <span className="text-xs text-[#9EB0A6]">{tier.priceLabel}</span>
          )}
          <span
            className={`text-4xl font-semibold tracking-tight text-[#F2F6F4] tabular-nums ${
              isBangla ? 'font-display' : 'font-mono'
            }`}
          >
            {tier.price}
          </span>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#9EB0A6]">
          {tier.summary}
        </p>

        <ul className="mt-6 flex-1 space-y-3">
          {tier.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm text-[#D1DDD6]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 pt-2">
          <ActionButton
            variant={isPopular ? 'primary' : 'secondary'}
            href="#contact"
            fullWidth
            onClick={() => onSelectPlan(tier.id)}
          >
            {tier.ctaLabel}
          </ActionButton>
        </div>
      </article>
    </Reveal>
  );
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].pricing;
  const whatsappCustomUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    lang === 'en'
      ? 'Hi Zairasoft, I need a chatbot or automation for my business.'
      : 'হাই জাইরাসফট, আমার ব্যবসার জন্য চ্যাটবট বা অটোমেশন সম্পর্কে জানতে চাই।'
  )}`;

  return (
    <section id="pricing" className="border-t border-white/8 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          kicker={copy.kicker}
          title={copy.title}
          subtitle={copy.subtitle}
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {copy.tiers.map((tier, idx) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              popularLabel={copy.popularLabel}
              isBangla={lang === 'bn'}
              delay={idx * 0.08}
              onSelectPlan={onSelectPlan}
            />
          ))}
        </div>

        <Reveal
          delay={0.18}
          className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4"
        >
          <p className="text-sm sm:text-base text-[#C8D4CD]">{copy.customNote}</p>
          <a
            href={whatsappCustomUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#6EE7B7] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{copy.customNoteCta}</span>
          </a>
        </Reveal>

        <Reveal
          delay={0.22}
          className="mt-6 flex flex-col items-center justify-center gap-3 rounded-xl border border-[#34D399]/20 bg-[#0D1210] px-5 py-4 text-center sm:flex-row sm:gap-4"
        >
          <p className="text-xs sm:text-sm text-[#C8D4CD]">
            {lang === 'bn'
              ? 'আপনার ব্যবসার জন্য ২ ঘণ্টায় নমুনা ডিজাইন দেখতে চান? মাত্র ৳৫০০'
              : 'Want to see a sample design for your business in 2 hours? Only ৳500'}
          </p>
          <a
            href="#demo-offer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#34D399]/40 bg-[#006A4E]/30 px-3.5 py-1.5 text-xs font-semibold text-[#ECFDF5] hover:border-[#34D399]/70 hover:bg-[#006A4E]/50 transition-colors whitespace-nowrap shrink-0"
          >
            <Zap className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
            <span>{lang === 'bn' ? 'ডেমো দেখুন' : 'See demo offer'}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
