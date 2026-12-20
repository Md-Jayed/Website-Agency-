import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/siteContent';
import { Reveal } from './Reveal';

export function StatsStrip() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].honestStrip;

  return (
    <section
      aria-label={copy.ariaLabel}
      className="border-y border-white/10 bg-[#0A0E0C]/80"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
          {copy.items.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.07}
              className="flex flex-col gap-1.5 lg:px-8 first:lg:pl-0 last:lg:pr-0"
            >
              <span
                className={`text-xs tabular-nums text-[#34D399] ${
                  lang === 'bn' ? 'font-display font-medium' : 'font-mono'
                }`}
              >
                {item.index}.
              </span>
              <p className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#F2F6F4]">
                {item.title}
              </p>
              <p className="text-sm leading-relaxed text-[#9EB0A6]">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
