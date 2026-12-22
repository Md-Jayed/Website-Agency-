import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { AGENCY_BRAND, AGENCY_COPY } from '../agencyData';

export function AgencyLayout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const copy = AGENCY_COPY[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/demo/agency', label: copy.nav.home },
    { to: '/demo/agency/services', label: copy.nav.services },
    { to: '/demo/agency/work', label: copy.nav.work },
    { to: '/demo/agency/about', label: copy.nav.about },
    { to: '/demo/agency/contact', label: copy.nav.contact },
  ];

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-[#0B172A]/14 bg-[#F6F8FB] p-0.5 text-xs font-medium shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#0B172A] text-white'
            : 'text-[#475569] hover:text-[#0B172A]'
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
            ? 'bg-[#0B172A] text-white'
            : 'text-[#475569] hover:text-[#0B172A]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col bg-white text-[#0B172A]"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'DM Sans', system-ui, sans-serif"
            : "'DM Sans', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] bg-[#07101E] text-[#CBD5E1]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-medium tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#5EEAD4] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Ruprekha Studio clean modern navbar */}
      <header className="sticky top-9 z-50 border-b border-[#0B172A]/8 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <Link
            to="/demo/agency"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0B172A] text-[#2DD4BF]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
                <rect x="4" y="4" width="7" height="16" fill="currentColor" />
                <circle cx="16.5" cy="8.5" r="3.5" fill="white" />
                <path d="M13 20L20 14" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
            <span
              className={`font-semibold text-[#0B172A] ${
                lang === 'bn'
                  ? 'text-lg tracking-normal'
                  : "font-['Instrument_Serif',serif] text-[1.65rem] leading-none tracking-tight"
              }`}
            >
              {AGENCY_BRAND.shortName[lang]}
            </span>
          </Link>

          <nav
            aria-label="Agency navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#0B172A] font-semibold' : 'hover:text-[#0D9488]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#0D9488] transition-transform duration-200 origin-left ${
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
              to="/demo/agency/contact"
              className="hidden md:inline-flex items-center rounded-full bg-[#0B172A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0D9488] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.ctaBtn}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B172A]/15 text-[#0B172A] cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="agency-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-[#0B172A]/50 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="agency-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(310px,84vw)] flex-col justify-between bg-white p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#0B172A]/10">
                  <span className="text-lg font-semibold text-[#0B172A]">
                    {AGENCY_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0B172A]/15 text-[#0B172A] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-medium text-[#475569]">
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
                      className="rounded-lg px-3 py-3 text-base font-medium text-[#0B172A] hover:bg-[#F0FDFA] hover:text-[#0D9488]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#0B172A]/10 space-y-3">
                <Link
                  to="/demo/agency/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#0B172A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D9488] transition-colors"
                >
                  {copy.ctaBtn}
                </Link>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0B172A]"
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

      {/* Deep navy footer */}
      <footer className="bg-[#0B172A] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                className={
                  lang === 'bn'
                    ? 'text-2xl font-semibold text-white'
                    : "font-['Instrument_Serif',serif] text-3xl text-white"
                }
              >
                {AGENCY_BRAND.name[lang]}
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#B8C7DC]">
                {copy.footer.tagline}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-[#CBD5E1]">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#5EEAD4] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/12 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.sampleNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
