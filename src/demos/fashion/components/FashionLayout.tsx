import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, ShoppingBag, X } from 'lucide-react';
import { useLanguage } from '../../../context/LanguageContext';
import { useFashionCart } from '../FashionCartContext';
import { FASHION_BRAND, FASHION_COPY } from '../fashionData';

export function FashionLayout({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const copy = FASHION_COPY[lang];
  const { totalCount } = useFashionCart();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const serifClass =
    lang === 'bn'
      ? 'font-[\'Hind_Siliguri\',sans-serif]'
      : 'font-[\'Cormorant_Garamond\',Georgia,serif]';

  const navLinks = [
    { to: '/demo/fashion', label: copy.nav.home, exact: true },
    { to: '/demo/fashion/shop', label: copy.nav.shop, exact: false },
    { to: '/demo/fashion/cart', label: copy.nav.cart, exact: true },
  ];

  const isLinkActive = (to: string, exact: boolean) =>
    exact
      ? location.pathname === to
      : location.pathname.startsWith(to);

  const langToggle = (
    <div
      role="group"
      aria-label="Language"
      className="inline-flex items-center rounded-full border border-[#141214]/15 bg-white p-0.5 text-xs font-medium shrink-0"
    >
      <button
        type="button"
        onClick={() => setLang('bn')}
        aria-pressed={lang === 'bn'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          lang === 'bn'
            ? 'bg-[#141214] text-[#FAF7F8]'
            : 'text-[#5C5356] hover:text-[#141214]'
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          lang === 'en'
            ? 'bg-[#141214] text-[#FAF7F8]'
            : 'text-[#5C5356] hover:text-[#141214]'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <div
      className="flex min-h-screen flex-col bg-[#FAF7F8] text-[#141214]"
      style={{
        fontFamily:
          lang === 'bn'
            ? "'Hind Siliguri', 'DM Sans', system-ui, sans-serif"
            : "'DM Sans', 'Hind Siliguri', system-ui, sans-serif",
      }}
    >
      {/* Thin persistent Zairasoft sample design top bar */}
      <div className="sticky top-0 z-[60] border-b border-white/10 bg-[#141214] text-[#F5EDF0]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <span className="truncate text-[11px] font-medium tracking-wide text-[#E8DCE0]">
            {copy.topBarLabel}
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F3B6CA] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>{copy.backToZairasoft}</span>
          </Link>
        </div>
      </div>

      {/* Sutakothon's own fashion storefront navbar */}
      <header className="sticky top-9 z-50 border-b border-[#141214]/10 bg-[#FAF7F8]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
          {/* Store Wordmark */}
          <Link
            to="/demo/fashion"
            className={`${serifClass} text-2xl sm:text-[28px] font-semibold tracking-tight text-[#141214] whitespace-nowrap shrink-0`}
          >
            {FASHION_BRAND.name[lang]}
          </Link>

          {/* Store Navigation */}
          <nav
            aria-label="Store navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5C5356]"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.to, link.exact);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#141214]' : 'hover:text-[#9F3A5E]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#9F3A5E] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Controls: Language Toggle + Cart Count Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">{langToggle}</div>

            <Link
              to="/demo/fashion/cart"
              aria-label={`${copy.nav.cart} (${totalCount})`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#141214]/15 bg-white px-3.5 text-sm font-medium text-[#141214] hover:border-[#9F3A5E]/50 hover:text-[#9F3A5E] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#141214] px-1.5 text-[11px] font-semibold text-white tabular-nums"
                aria-live="polite"
              >
                {totalCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open store menu"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#141214]/15 bg-white text-[#141214] cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="fashion-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-black/45 backdrop-blur-xs md:hidden"
            />
            <motion.aside
              key="fashion-drawer"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[80] flex w-[min(300px,84vw)] flex-col justify-between bg-[#FAF7F8] p-6 shadow-2xl md:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#141214]/10">
                  <span className={`${serifClass} text-2xl font-semibold text-[#141214]`}>
                    {FASHION_BRAND.name[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#141214]/15 text-[#141214] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex items-center justify-between px-2">
                  <span className="text-xs font-medium text-[#6B6165]">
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
                      className="rounded-lg px-3 py-3 text-base font-medium text-[#141214] hover:bg-[#F6ECEF] hover:text-[#9F3A5E] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[#141214]/10">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5356] hover:text-[#141214]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{copy.backToZairasoft}</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Sutakothon Storefront Footer */}
      <footer className="border-t border-[#141214]/10 bg-[#141214] text-[#F5EDF0] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className={`${serifClass} text-3xl font-semibold text-white`}>
                {FASHION_BRAND.name[lang]}
              </p>
              <p className="mt-2 max-w-sm text-sm text-[#CFC2C7]">
                {FASHION_BRAND.tagline[lang]}
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col gap-3 md:items-end">
              <p className="text-xs font-semibold tracking-wide text-[#F3B6CA]">
                {copy.footer.linksHeading}
              </p>
              <div className="flex flex-wrap gap-6 text-sm text-[#E4D8DC]">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="hover:text-[#F3B6CA] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link to="/" className="hover:text-[#F3B6CA] transition-colors">
                  {copy.backToZairasoft}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#B5A5AB] sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.rights}</p>
            <p>{copy.footer.sampleNotice}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
