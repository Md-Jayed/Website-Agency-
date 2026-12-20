import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ActionButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  fullWidth?: boolean;
  ariaLabel?: string;
  disabled?: boolean;
}

const BASE_STYLES =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]';

const VARIANT_STYLES = {
  primary:
    'bg-[#10B981] text-[#04160F] hover:bg-[#34D399] shadow-[0_8px_24px_-12px_rgba(16,185,129,0.65)]',
  secondary:
    'bg-[#121916] text-[#F2F6F4] border border-white/12 hover:border-[#34D399]/50 hover:bg-[#17211C]',
  ghost: 'text-[#C8D4CD] hover:text-[#F2F6F4] hover:bg-white/5 px-3 py-2',
};

export function ActionButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  className = '',
  fullWidth = false,
  ariaLabel,
  disabled = false,
}: ActionButtonProps) {
  const combined = `${BASE_STYLES} ${VARIANT_STYLES[variant]} ${fullWidth ? 'w-full' : ''} ${className}`;

  const content = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="cta-shine-layer pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap">
        {children}
      </span>
    </>
  );

  if (href) {
    const isExternal = href.startsWith('http');
    return (
      <motion.a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className={combined}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={combined}
    >
      {content}
    </motion.button>
  );
}
