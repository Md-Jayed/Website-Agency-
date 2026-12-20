import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT } from '../data/siteContent';
import { Reveal, SectionHeading } from './Reveal';

export function FaqSection() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].faq;
  const [openId, setOpenId] = useState<string | null>(copy.items[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t border-white/8 bg-[#0A0E0C]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <SectionHeading
          kicker={copy.kicker}
          title={copy.title}
          subtitle={copy.subtitle}
          align="center"
        />

        <Reveal delay={0.1} className="mt-12 border-t border-white/10">
          {copy.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-trigger`;

            return (
              <div key={item.id} className="border-b border-white/10">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="flex w-full items-center justify-between gap-6 py-5 sm:py-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#34D399]"
                >
                  <span className="font-display text-base sm:text-lg font-medium text-[#F2F6F4] group-hover:text-[#34D399] transition-colors">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.24,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="shrink-0 text-[#9EB0A6] group-hover:text-[#34D399] transition-colors"
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        prefersReducedMotion
                          ? undefined
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm sm:text-base leading-relaxed text-[#9EB0A6]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
