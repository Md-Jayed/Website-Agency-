import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import {
  RESTAURANT_BRAND,
  RESTAURANT_COPY,
  buildGeneralWhatsAppUrl,
} from '../restaurantData';

export function RestaurantLayout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const copy = RESTAURANT_COPY[lang];
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/demo/restaurant', label: copy.nav.home },
    { to: '/demo/restaurant/menu', label: copy.nav.menu },
    { to: '/demo/restaurant/contact', label: copy.nav.contact },
  ];

  const whatsappUrl = buildGeneralWhatsAppUrl(copy.whatsappGeneralMsg);

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-[#C92A2A]/20 bg-[#FFF1E6] p-0.5 text-xs font-bold shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#C92A2A] text-white'
            : 'text-[#6B4C3E] hover:text-[#2B1810]'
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
            ? 'bg-[#C92A2A] text-white'
            : 'text-[#6B4C3E] hover:text-[#2B1810]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FFF8F1] text-[#2B1810]"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'Nunito', system-ui, sans-serif"
            : "'Nunito', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] bg-[#3B120C] text-[#FFEDE0]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-semibold tracking-wide">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#FDBA74] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Warm cream rounded navbar */}
      <header className="sticky top-9 z-50 border-b border-[#C92A2A]/10 bg-[#FFF8F1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          <Link
            to="/demo/restaurant"
            className="inline-flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-[#C92A2A] whitespace-nowrap shrink-0"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#C92A2A] text-[#FFF8F1]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path d="M5 13C5 16.866 8.134 20 12 20C15.866 20 19 16.866 19 13H5Z" fill="currentColor" />
                <path d="M8.5 9C8.2 7.5 9.2 6.8 8.8 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M12.5 8.5C12.2 7 13.2 6.3 12.8 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M16 9C15.7 7.5 16.7 6.8 16.3 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
            <span>{RESTAURANT_BRAND.name[lang]}</span>
          </Link>

          <nav
            aria-label="Restaurant navigation"
            className="hidden md:flex items-center gap-7 text-sm font-bold text-[#6B4C3E]"
          >
            {navLinks.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative rounded-full px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#FFE8D6] text-[#C92A2A]'
                      : 'hover:text-[#C92A2A]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">{langToggle}</div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#168A45] px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_20px_-10px_rgba(22,138,69,0.55)] hover:bg-[#117038] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.orderBtn}</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#C92A2A]/20 bg-white text-[#2B1810] cursor-pointer"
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
              key="rest-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-[#3B120C]/45 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="rest-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(310px,84vw)] flex-col justify-between bg-[#FFF8F1] p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#C92A2A]/12">
                  <span className="text-xl font-extrabold text-[#C92A2A]">
                    {RESTAURANT_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C92A2A]/20 bg-white text-[#2B1810] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-bold text-[#6B4C3E]">
                    {lang === 'bn' ? 'ভাষা' : 'Language'}
                  </span>
                  {langToggle}
                </div>

                <nav className="mt-4 flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-2xl px-4 py-3 text-base font-bold text-[#2B1810] hover:bg-[#FFE8D6] hover:text-[#C92A2A]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#C92A2A]/12 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#168A45] px-5 py-3 text-sm font-extrabold text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.orderBtn}</span>
                </a>
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B4C3E] hover:text-[#2B1810]"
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

      {/* Warm footer */}
      <footer className="border-t border-[#C92A2A]/10 bg-[#FFF1E6] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-2xl font-extrabold text-[#C92A2A]">
                {RESTAURANT_BRAND.name[lang]}
              </p>
              <p className="mt-1.5 max-w-sm text-sm text-[#6B4C3E]">
                {copy.footer.tagline}
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm font-bold text-[#4B3126]">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="hover:text-[#C92A2A] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[#C92A2A]/12 pt-5 text-xs font-medium text-[#6B4C3E] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.sampleNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
