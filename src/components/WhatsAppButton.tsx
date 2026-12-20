import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTENT, SITE_CONFIG } from '../data/siteContent';

export function WhatsAppButton() {
  const { lang } = useLanguage();
  const copy = CONTENT[lang].whatsapp;
  const prefersReducedMotion = useReducedMotion();
  const href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    copy.prefill
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7">
      <div className="relative flex h-13 w-13 items-center justify-center sm:h-14 sm:w-14">
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-[#25D366]/65 bg-[#25D366]/18"
          />
        )}

        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.ariaLabel}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.09 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#052312] shadow-[0_12px_28px_-8px_rgba(37,211,102,0.55)] hover:bg-[#32DF72] transition-colors sm:h-14 sm:w-14 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#34D399]"
        >
          <MessageCircle className="h-6 w-6 fill-current/15 stroke-[2.2]" />
        </motion.a>
      </div>
    </div>
  );
}
