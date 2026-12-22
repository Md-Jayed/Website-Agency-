import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { COACHING_BRAND, COACHING_COPY } from '../coachingData';

export function CoachingLayout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const copy = COACHING_COPY[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/demo/coaching', label: copy.nav.home },
    { to: '/demo/coaching/courses', label: copy.nav.courses },
    { to: '/demo/coaching/teachers', label: copy.nav.teachers },
    { to: '/demo/coaching/admission', label: copy.nav.admission },
  ];

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-[#1B5E3C]/18 bg-[#EEF6F0] p-0.5 text-xs font-semibold shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#1B5E3C] text-white'
            : 'text-[#455A4E] hover:text-[#14261C]'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'en'
            ? 'bg-[#1B5E3C] text-white'
            : 'text-[#455A4E] hover:text-[#14261C]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FBFDF9] text-[#14261C]"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'Outfit', system-ui, sans-serif"
            : "'Outfit', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Thin persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] bg-[#123D27] text-[#E6F4EC]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-medium tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FDE047] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Alo Pathshala green & warm yellow navbar */}
      <header className="sticky top-9 z-50 border-b border-[#1B5E3C]/12 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <Link
            to="/demo/coaching"
            className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#1B5E3C] whitespace-nowrap shrink-0"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B5E3C] text-[#F5B700]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path d="M12 4L2 9L12 14L22 9L12 4Z" fill="currentColor" />
                <path d="M6 11.5V16.5C6 18.2 8.7 19.5 12 19.5C15.3 19.5 18 18.2 18 16.5V11.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <span>{COACHING_BRAND.name[lang]}</span>
          </Link>

          <nav
            aria-label="Coaching navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#455A4E]"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#1B5E3C]' : 'hover:text-[#1B5E3C]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#F5B700] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">{langToggle}</div>
            <Link
              to="/demo/coaching/admission"
              className="hidden md:inline-flex items-center rounded-full bg-[#F5B700] px-5 py-2.5 text-xs font-bold text-[#14261C] hover:bg-[#E0A700] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.applyBtn}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1B5E3C]/20 bg-white text-[#14261C] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="coach-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-[#123D27]/45 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="coach-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(310px,84vw)] flex-col justify-between bg-white p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#1B5E3C]/12">
                  <span className="text-lg font-bold text-[#1B5E3C]">
                    {COACHING_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1B5E3C]/20 text-[#14261C] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-medium text-[#455A4E]">
                    {lang === 'bn' ? 'ভাষা' : 'Language'}
                  </span>
                  {langToggle}
                </div>

                <nav className="mt-4 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3.5 py-3 text-base font-semibold text-[#14261C] hover:bg-[#EEF6F0] hover:text-[#1B5E3C]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[#1B5E3C]/12 pt-5">
                <Link
                  to="/demo/coaching/admission"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#F5B700] px-5 py-3 text-sm font-bold text-[#14261C]"
                >
                  {copy.applyBtn}
                </Link>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#455A4E] hover:text-[#14261C]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{copy.backToZairasoft}</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-[#1B5E3C]/12 bg-[#EEF6F0] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xl font-bold text-[#1B5E3C]">
                {COACHING_BRAND.name[lang]}
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-[#455A4E]">
                {copy.footer.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm font-semibold text-[#2E4638]">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#1B5E3C] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[#1B5E3C]/12 pt-5 text-xs text-[#455A4E] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.sampleNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
