import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, type ProcessStep } from '../data/siteContent';
import { SectionHeading } from './Reveal';

function ProcessStepRow({
  step,
  index,
  total,
  progress,
}: {
  step: ProcessStep;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}) {
  const prefersReducedMotion = useReducedMotion();
  const threshold = index / Math.max(total - 1, 1);
  const start = Math.max(0, threshold - 0.14);
  const end = Math.min(1, threshold + 0.05);

  const nodeOpacity = useTransform(progress, [start, end], [0.48, 1]);
  const nodeBorder = useTransform(
    progress,
    [start, end],
    ['rgba(255,255,255,0.16)', 'rgba(52,211,153,0.9)']
  );
  const nodeBg = useTransform(
    progress,
    [start, end],
    ['rgba(13,18,16,1)', 'rgba(16,185,129,0.16)']
  );
  const textColor = useTransform(
    progress,
    [start, end],
    ['rgba(110,129,119,1)', 'rgba(52,211,153,1)']
  );

  return (
    <motion.li
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="relative grid grid-cols-[auto_1fr] gap-6 sm:gap-10 pb-12 last:pb-0"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? {
                borderColor: 'rgba(52,211,153,0.75)',
                backgroundColor: 'rgba(16,185,129,0.14)',
              }
            : { borderColor: nodeBorder, backgroundColor: nodeBg }
        }
        className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-xs font-medium tabular-nums"
      >
        <motion.span
          style={prefersReducedMotion ? { color: '#34D399' } : { color: textColor }}
        >
          {step.number}
        </motion.span>
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: nodeOpacity }}
        className="pt-1.5 border-b border-white/8 pb-10 last:border-b-0 last:pb-0"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F2F6F4]">
            {step.title}
          </h3>
          <span className="text-xs font-medium tabular-nums text-[#34D399]">
            {step.duration}
          </span>
        </div>
        <p className="mt-3 max-w-[60ch] text-sm sm:text-base leading-relaxed text-[#9EB0A6]">
          {step.description}
        </p>
      </motion.div>
    </motion.li>
  );
}

export function ProcessSection() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].process;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 68%'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="border-t border-white/8 bg-[#0A0E0C]/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              kicker={copy.kicker}
              title={copy.title}
              subtitle={copy.subtitle}
            />
          </div>

          <div ref={containerRef} className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute left-[21px] top-5 bottom-14 w-[2px] bg-white/10"
            />
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? { scaleY: 1, originY: 0 }
                  : { scaleY, originY: 0 }
              }
              className="absolute left-[21px] top-5 bottom-14 w-[2px] bg-gradient-to-b from-[#34D399] via-[#10B981] to-[#34D399]/70 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
            />

            <ol className="relative flex flex-col">
              {copy.steps.map((step, index) => (
                <ProcessStepRow
                  key={step.number}
                  step={step}
                  index={index}
                  total={copy.steps.length}
                  progress={scrollYProgress}
                />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
