import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG } from '../data/siteContent';
import { LogoMark } from './LogoMark';

export function Navbar() {
  const { lang, setLang } = useLanguage();
  const copy = CONTENT[lang];
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-lg border border-white/12 bg-white/[0.03] p-0.5 text-xs font-medium shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#10B981]/20 text-[#34D399]'
            : 'text-[#9EB0A6] hover:text-[#F2F6F4]'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-md px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          lang === 'en'
            ? 'bg-[#10B981]/20 text-[#34D399]'
            : 'text-[#9EB0A6] hover:text-[#F2F6F4]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#070A09]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.8)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#F2F6F4] whitespace-nowrap shrink-0"
          >
            <LogoMark className="w-6 h-6 shrink-0" />
            <span>{SITE_CONFIG.brandName}</span>
          </Link>

          {/* Zone 2: Clean single-line links with animated underline */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#A9BAB1]"
          >
            {copy.nav.map((item) => {
              const isActive =
                item.href === '/portfolio' && location.pathname === '/portfolio';
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`group relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#34D399]'
                      : 'hover:text-[#F2F6F4]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#34D399] transition-transform duration-200 ease-out ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language toggle + single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">{langToggle}</div>
            <div className="hidden md:block">
              <Link
                to="/#contact"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-lg bg-[#10B981] px-4 py-2 text-xs font-medium text-[#04160F] shadow-[0_8px_24px_-12px_rgba(16,185,129,0.65)] hover:bg-[#34D399] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
              >
                <span
                  aria-hidden="true"
                  className="cta-shine-layer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
                <span className="relative z-10">{copy.startProjectCta}</span>
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={copy.openMenuLabel}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#F2F6F4] hover:bg-white/5 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Smooth Mobile Slide-In Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/65 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[70] flex w-[min(320px,86vw)] flex-col justify-between bg-[#0B100E] border-l border-white/10 p-6 md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-2.5 font-display text-lg font-semibold text-[#F2F6F4]"
                  >
                    <LogoMark className="w-6 h-6" />
                    <span>{SITE_CONFIG.brandName}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={copy.closeMenuLabel}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-[#C8D4CD] hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-3">
                  <span className="text-xs font-medium text-[#6E8177]">
                    {lang === 'en' ? 'Language' : 'ভাষা'}
                  </span>
                  {langToggle}
                </div>

                <nav className="mt-4 flex flex-col gap-1">
                  {copy.nav.map((item) => {
                    const isActive =
                      item.href === '/portfolio' &&
                      location.pathname === '/portfolio';
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#10B981]/12 text-[#34D399]'
                            : 'text-[#C8D4CD] hover:bg-white/5 hover:text-[#34D399]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10">
                <Link
                  to="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-lg bg-[#10B981] px-5 py-2.5 text-sm font-medium text-[#04160F] shadow-[0_8px_24px_-12px_rgba(16,185,129,0.65)] hover:bg-[#34D399] transition-colors whitespace-nowrap"
                >
                  {copy.startProjectCta}
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
