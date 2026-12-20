import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG } from '../data/siteContent';
import { LogoMark } from './LogoMark';

function FooterCopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
        copied
          ? 'text-[#34D399]'
          : 'text-[#6E8177] hover:text-[#F2F6F4]'
      }`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" aria-hidden="true" />
          Copied
        </>
      ) : (
        <Copy className="h-3 w-3" aria-hidden="true" />
      )}
    </button>
  );
}

export function Footer() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang];
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappDirectMessage
  )}`;

  return (
    <footer className="border-t border-white/10 bg-[#060807] py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#F2F6F4]"
            >
              <LogoMark className="w-6 h-6" />
              <span>{SITE_CONFIG.brandName}</span>
            </Link>
            <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-[#8C9E94]">
              {copy.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#F2F6F4]">
                {copy.footer.navigateHeading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {copy.nav.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-[#8C9E94] hover:text-[#34D399] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#F2F6F4]">
                {copy.footer.contactHeading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="break-all text-sm text-[#8C9E94] hover:text-[#34D399] transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <FooterCopyButton
                    value={SITE_CONFIG.email}
                    label="Copy email address"
                  />
                </li>
                <li className="flex flex-wrap items-center gap-1.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#8C9E94] hover:text-[#34D399] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <FooterCopyButton
                    value={SITE_CONFIG.phoneDisplay}
                    label="Copy WhatsApp number"
                  />
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#8C9E94] hover:text-[#34D399] transition-colors"
                  >
                    {copy.footer.whatsappLinkLabel}
                  </a>
                </li>
                <li>
                  <Link
                    to="/#contact"
                    className="text-sm text-[#8C9E94] hover:text-[#34D399] transition-colors"
                  >
                    {copy.footer.inquiryLinkLabel}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/8 pt-6 text-xs text-[#6E8177] sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.rights}</p>
          <p>{copy.footer.closingNote}</p>
        </div>
      </div>
    </footer>
  );
}
