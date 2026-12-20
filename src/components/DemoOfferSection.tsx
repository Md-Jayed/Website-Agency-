import { ArrowDownRight, Info } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteContent';
import { ActionButton } from './ActionButton';
import { Reveal } from './Reveal';

interface DemoOfferSectionProps {
  onRequestDemo: () => void;
}

export function DemoOfferSection({ onRequestDemo }: DemoOfferSectionProps) {
  const steps = [
    {
      index: '01',
      bn: 'আপনার তথ্য দিন আর ৳৫০০ পেমেন্ট করুন',
      en: 'Send us your details and pay ৳500',
    },
    {
      index: '02',
      bn: `পেমেন্ট নিশ্চিত হওয়ার পর ২ ঘণ্টার মধ্যে আমরা আপনার নমুনা ডিজাইন বানিয়ে দেব (কাজের সময়: ${SITE_CONFIG.demoOfferHours})।`,
      en: `We make your sample design within 2 hours after we confirm your payment (working hours: ${SITE_CONFIG.demoOfferHours}).`,
    },
    {
      index: '03',
      bn: 'ডিজাইনটি দেখুন—পছন্দ হলে তবেই আমরা পুরো ওয়েবসাইট বানাব',
      en: 'You see it, and if you like it, we build the full website',
    },
  ];

  const handleClick = () => {
    onRequestDemo();
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="demo-offer"
      className="border-t border-white/8 bg-[#090D0B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-medium tracking-wide text-[#34D399]">
              মাত্র ৳৫০০ · Only ৳500
            </p>
            <span className="inline-flex items-center rounded-md border border-[#34D399]/35 bg-[#10B981]/12 px-2.5 py-0.5 text-xs font-medium text-[#ECFDF5]">
              ⚡ ২ ঘণ্টায় ডেমো / Demo in 2 hours
            </span>
          </div>
          <h2
            className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F2F6F4] leading-[1.15]"
            style={{ textWrap: 'balance' }}
          >
            আগে দেখুন, তারপর সিদ্ধান্ত নিন
          </h2>
          <p className="mt-1.5 text-lg sm:text-xl font-medium text-[#9EB0A6]">
            See it first, then decide
          </p>
          <p className="mt-5 text-base leading-relaxed text-[#C8D4CD]">
            মাত্র ৳৫০০ টাকায় আমরা আপনার নিজের ওয়েবসাইটের একটি নমুনা ডিজাইন বানিয়ে
            দেব—যাতে অর্ডার করার আগেই দেখতে পারেন এটি দেখতে কেমন হবে।
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#8C9E94]">
            Pay only ৳500 and we will make a sample design of your own website,
            so you can see how it will look before you order.
          </p>
        </Reveal>

        {/* 3 simple steps */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal
              key={step.index}
              delay={i * 0.06}
              className="flex flex-col rounded-2xl border border-white/10 bg-[#0D1210] p-6 sm:p-7"
            >
              <span className="font-mono text-xs font-semibold text-[#34D399]">
                {step.index}
              </span>
              <p className="mt-4 text-base font-medium leading-snug text-[#F2F6F4]">
                {step.bn}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#8C9E94]">
                {step.en}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Policy note box + CTA */}
        <Reveal
          delay={0.14}
          className="mt-8 flex flex-col gap-6 rounded-2xl border border-[#34D399]/25 bg-[#10B981]/8 p-6 sm:p-7 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#34D399]"
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed">
              <p className="font-medium text-[#ECFDF5]">
                {SITE_CONFIG.demoOfferPolicy}
              </p>
              <p className="mt-1 text-xs text-[#9EB0A6]">
                যেমন: পুরো ওয়েবসাইট অর্ডার করলে ৳৫০০ টাকা মোট দাম থেকে বাদ দেওয়া হবে।
                · e.g. If you order the full website, the ৳500 is taken off your price.
              </p>
            </div>
          </div>

          <ActionButton
            type="button"
            variant="primary"
            onClick={handleClick}
            className="shrink-0 py-3 px-6"
          >
            আমার ডেমো চাই / I want my demo
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </ActionButton>
        </Reveal>

        {/* Small terms line */}
        <Reveal delay={0.18} className="mt-6">
          <p className="text-xs leading-relaxed text-[#6E8177]">
            নমুনা ডিজাইনটি আপনার হোম পেজের একটি প্রিভিউ। {SITE_CONFIG.demoOfferTerms}
            {' '}· The sample design is a preview of your home page.{' '}
            {SITE_CONFIG.demoOfferTerms}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
