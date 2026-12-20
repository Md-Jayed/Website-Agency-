import { motion, useReducedMotion } from 'framer-motion';
import { DemoImage } from '../../../components/DemoImage';
import { AGENCY_TEAM_IMAGE_MAP } from '../../../data/demoImages';
import { useLanguage } from '../../../context/LanguageContext';
import { AGENCY_COPY, AGENCY_TEAM } from '../agencyData';
import { AgencyLayout } from '../components/AgencyLayout';

export function AgencyAbout() {
  const { lang } = useLanguage();
  const copy = AGENCY_COPY[lang];
  const reduced = useReducedMotion();

  const headingClass =
    lang === 'bn'
      ? 'font-semibold tracking-normal leading-[1.2]'
      : "font-['Instrument_Serif',serif] font-normal tracking-tight leading-[1.08]";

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
    <AgencyLayout>
      <section className="bg-[#0B172A] py-16 text-white sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={reduced ? undefined : { opacity: 0, y: 16 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#5EEAD4]">
              {copy.aboutPage.kicker}
            </p>
            <h1 className={`${headingClass} mt-4 text-4xl sm:text-6xl`}>
              {copy.aboutPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              {copy.aboutPage.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <motion.div {...reveal()} className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
              {copy.aboutPage.storyKicker}
            </p>
            <h2
              className={`${headingClass} mt-3 text-3xl text-[#0B172A] sm:text-4xl`}
            >
              {copy.aboutPage.storyTitle}
            </h2>
          </motion.div>

          <motion.div
            {...reveal(0.08)}
            className="space-y-5 text-base leading-relaxed text-[#475569] sm:text-lg lg:col-span-7"
          >
            {copy.aboutPage.storyBody.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F6F8FB] py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
              {copy.aboutPage.valuesKicker}
            </p>
            <h2
              className={`${headingClass} mt-3 text-3xl text-[#0B172A] sm:text-5xl`}
            >
              {copy.aboutPage.valuesTitle}
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {copy.aboutPage.values.map((val, idx) => (
              <motion.div
                key={val.num}
                {...reveal(idx * 0.05)}
                className="rounded-2xl border border-[#0B172A]/8 bg-white p-7"
              >
                <span className="text-sm font-semibold text-[#0D9488]">
                  {val.num}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-[#0B172A]">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
                  {val.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Small fictional team */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <motion.div {...reveal()} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#0D9488]">
              {copy.aboutPage.teamKicker}
            </p>
            <h2
              className={`${headingClass} mt-3 text-3xl text-[#0B172A] sm:text-5xl`}
            >
              {copy.aboutPage.teamTitle}
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              {copy.aboutPage.teamSubtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AGENCY_TEAM.map((member, idx) => (
              <motion.article
                key={member.id}
                {...reveal(idx * 0.05)}
                className="overflow-hidden rounded-2xl border border-[#0B172A]/10 bg-white"
              >
                <DemoImage
                  imageKey={AGENCY_TEAM_IMAGE_MAP[member.id] ?? 'agencyTeam1'}
                  alt={member.name[lang]}
                  aspectClass="aspect-[4/3]"
                  className="w-full border-b border-[#0B172A]/8"
                  placeholderClassName="from-[#FFFFFF] via-[#F1F5F9] to-[#E2E8F0]"
                />
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#0B172A]">
                    {member.name[lang]}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#0D9488]">
                    {member.role[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {member.bio[lang]}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </AgencyLayout>
  );
}
