import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { GYM_BRAND, GYM_COPY } from '../gymData';

export function GymLayout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const copy = GYM_COPY[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const headingClass =
    lang === 'bn'
      ? "font-['Hind_Siliguri',sans-serif]"
      : "font-['Barlow_Condensed',sans-serif] uppercase tracking-wide";

  const navLinks = [
    { to: '/demo/gym', label: copy.nav.home, exact: true },
    { to: '/demo/gym/plans', label: copy.nav.plans, exact: true },
    { to: '/demo/gym/trainers', label: copy.nav.trainers, exact: true },
    { to: '/demo/gym/contact', label: copy.nav.contact, exact: true },
  ];

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-md border border-white/15 bg-[#171A20] p-0.5 text-xs font-medium shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-sm px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#FF5A1F] text-[#140904] font-semibold'
            : 'text-[#A1A7B3] hover:text-white'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-sm px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'en'
            ? 'bg-[#FF5A1F] text-[#140904] font-semibold'
            : 'text-[#A1A7B3] hover:text-white'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col bg-[#0E1013] text-[#F5F6F7]"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'DM Sans', system-ui, sans-serif"
            : "'DM Sans', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Thin persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] border-b border-white/10 bg-[#090B0E] text-[#D8DCE3]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-medium tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#FF7442] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Dom Fitness own navbar */}
      <header className="sticky top-9 z-50 border-b border-white/10 bg-[#0E1013]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <Link
            to="/demo/gym"
            className={`${headingClass} text-2xl sm:text-3xl font-bold text-white whitespace-nowrap shrink-0`}
          >
            {GYM_BRAND.name[lang]}
            <span className="text-[#FF5A1F]">.</span>
          </Link>

          <nav
            aria-label="Gym navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A7B3]"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#FF7442]' : 'hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#FF5A1F] transition-transform duration-200 origin-left ${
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
              to="/demo/gym/contact"
              className="hidden md:inline-flex items-center rounded-md bg-[#FF5A1F] px-4 py-2 text-xs font-bold text-[#140904] hover:bg-[#FF7442] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.joinNow}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#171A20] text-white cursor-pointer"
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
              key="gym-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="gym-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(300px,84vw)] flex-col justify-between bg-[#14171D] border-l border-white/10 p-6 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <span className={`${headingClass} text-2xl font-bold text-white`}>
                    {GYM_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-medium text-[#A1A7B3]">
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
                      className="rounded-md px-3 py-3 text-base font-medium text-[#E5E7EB] hover:bg-white/5 hover:text-[#FF7442]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-white/10 space-y-3">
                <Link
                  to="/demo/gym/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-md bg-[#FF5A1F] px-5 py-2.5 text-sm font-bold text-[#140904]"
                >
                  {copy.joinNow}
                </Link>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#A1A7B3] hover:text-white"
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
      <footer className="border-t border-white/10 bg-[#090B0E] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className={`${headingClass} text-2xl font-bold text-white`}>
                {GYM_BRAND.name[lang]}
                <span className="text-[#FF5A1F]">.</span>
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-[#8F96A3]">
                {copy.footer.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-[#C3C9D4]">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#FF7442] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-[#7D8491] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.sampleNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
