import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { CLINIC_BRAND, CLINIC_COPY } from '../clinicData';

export function ClinicLayout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const copy = CLINIC_COPY[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/demo/clinic', label: copy.nav.home },
    { to: '/demo/clinic/services', label: copy.nav.services },
    { to: '/demo/clinic/doctors', label: copy.nav.doctors },
    { to: '/demo/clinic/appointment', label: copy.nav.appointment },
  ];

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-[#0F2942]/15 bg-[#F1F7FE] p-0.5 text-xs font-medium shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#1463C9] text-white'
            : 'text-[#415B76] hover:text-[#0F2942]'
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
            ? 'bg-[#1463C9] text-white'
            : 'text-[#415B76] hover:text-[#0F2942]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col bg-white text-[#0F2942]"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'Manrope', system-ui, sans-serif"
            : "'Manrope', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Thin persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] bg-[#0F2942] text-[#E6F1FC]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-medium tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8DC2FA] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Swosti Care clean white & blue navbar */}
      <header className="sticky top-9 z-50 border-b border-[#0F2942]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <Link
            to="/demo/clinic"
            className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1463C9] text-white"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
                <rect x="9.5" y="4" width="5" height="16" rx="1.5" fill="currentColor" />
                <rect x="4" y="9.5" width="16" height="5" rx="1.5" fill="currentColor" />
              </svg>
            </span>
            <span>{CLINIC_BRAND.name[lang]}</span>
          </Link>

          <nav
            aria-label="Clinic navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#415B76]"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#1463C9] font-semibold' : 'hover:text-[#1463C9]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#1463C9] transition-transform duration-200 origin-left ${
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
              to="/demo/clinic/appointment"
              className="hidden md:inline-flex items-center rounded-full bg-[#1463C9] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F4FA3] transition-colors whitespace-nowrap shrink-0"
            >
              {copy.bookBtn}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F2942]/15 text-[#0F2942] cursor-pointer"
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
              key="clinic-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-[#0F2942]/45 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="clinic-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(310px,84vw)] flex-col justify-between bg-white p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#0F2942]/10">
                  <span className="text-lg font-bold text-[#0F2942]">
                    {CLINIC_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#0F2942]/15 text-[#0F2942] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-medium text-[#415B76]">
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
                      className="rounded-lg px-3 py-3 text-base font-medium text-[#0F2942] hover:bg-[#F1F7FE] hover:text-[#1463C9]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#0F2942]/10 space-y-3">
                <Link
                  to="/demo/clinic/appointment"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#1463C9] px-5 py-3 text-sm font-semibold text-white"
                >
                  {copy.bookBtn}
                </Link>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#415B76] hover:text-[#0F2942]"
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
      <footer className="border-t border-[#0F2942]/10 bg-[#F1F7FE] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xl font-bold text-[#0F2942]">
                {CLINIC_BRAND.name[lang]}
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-[#415B76]">
                {copy.footer.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm font-medium text-[#2A4663]">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#1463C9] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[#0F2942]/10 pt-5 text-xs text-[#55708A] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.sampleNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
