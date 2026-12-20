import { useLanguage } from '../context/LanguageContext';
import { CONTENT, type ServiceItem } from '../data/siteContent';
import { Reveal, SectionHeading } from './Reveal';

function ServiceCard({
  item,
  isBangla,
  delay,
}: {
  item: ServiceItem;
  isBangla: boolean;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="card-emerald-hover flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-[#0D1210] p-6 sm:p-7">
        <div>
          <p
            className={`text-xs tabular-nums text-[#34D399] ${
              isBangla ? 'font-display font-medium' : 'font-mono'
            }`}
          >
            {item.index}.
          </p>
          <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#F2F6F4]">
            {item.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#9EB0A6]">
            {item.description}
          </p>
        </div>

        <p className="border-t border-white/8 pt-4 text-xs font-medium text-[#C8D4CD]">
          {item.benefit}
        </p>
      </article>
    </Reveal>
  );
}

export function ServicesSection() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].services;
  const isBangla = lang === 'bn';

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          kicker={copy.kicker}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        {/* 6 Core Service Cards in a balanced 3x2 grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((item, idx) => (
            <ServiceCard
              key={item.index}
              item={item}
              isBangla={isBangla}
              delay={idx * 0.06}
            />
          ))}
        </div>

        {/* Small row below for extras */}
        <Reveal
          delay={0.18}
          className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs font-medium tracking-wide text-[#34D399] shrink-0">
            {copy.extrasLabel}
          </p>
          <p className="text-sm text-[#C8D4CD] leading-relaxed">
            {copy.extras.map((extra, idx) => (
              <span key={extra}>
                {extra}
                {idx < copy.extras.length - 1 && (
                  <span className="mx-3 text-[#6E8177]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
