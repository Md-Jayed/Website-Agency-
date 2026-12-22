import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/siteContent';
import { Reveal, SectionHeading } from './Reveal';

export function WhyZairasoftSection() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].whyZairasoft;

  return (
    <section
      id="why-zairasoft"
      className="border-t border-white/8 bg-[#0A0E0C]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          kicker={copy.kicker}
          title={copy.title}
          subtitle={copy.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 border-t border-white/10 md:grid-cols-2">
          {copy.points.map((point, idx) => {
            const isRightCol = idx % 2 === 1;
            return (
              <Reveal
                key={point.index}
                delay={idx * 0.07}
                className={`border-b border-white/10 py-8 sm:py-10 transition-colors duration-200 hover:bg-white/[0.015] ${
                  isRightCol ? 'md:border-l md:pl-10 lg:pl-12' : 'md:pr-10 lg:pr-12'
                }`}
              >
                <p
                  className={`text-xs tabular-nums text-[#34D399] ${
                    lang === 'bn' ? 'font-display' : 'font-mono'
                  }`}
                >
                  {point.index}.
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F2F6F4]">
                  {point.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-sm sm:text-base leading-relaxed text-[#9EB0A6]">
                  {point.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
