import { PORTFOLIO_IMAGE_KEYS } from '../data/demoImages';
import type { DemoThemeKey } from '../data/portfolioData';
import { DemoImage } from './DemoImage';

interface DemoPreviewProps {
  theme: DemoThemeKey;
  alt?: string;
  badgeText?: string;
  className?: string;
}

const CHROME_BARS: Record<
  DemoThemeKey,
  { windowBar: string; dotColor: string; addressBar: string; placeholder: string }
> = {
  honey: {
    windowBar: '#24150A',
    dotColor: 'rgba(245, 196, 81, 0.55)',
    addressBar: 'rgba(255, 244, 214, 0.14)',
    placeholder: 'from-[#FFF8E8] via-[#FCE6A4] to-[#E8B852]',
  },
  fashion: {
    windowBar: '#121013',
    dotColor: 'rgba(244, 184, 204, 0.55)',
    addressBar: 'rgba(255, 255, 255, 0.1)',
    placeholder: 'from-[#2A2229] via-[#1C171C] to-[#121013]',
  },
  gym: {
    windowBar: '#0D0F12',
    dotColor: 'rgba(249, 115, 22, 0.6)',
    addressBar: 'rgba(255, 255, 255, 0.1)',
    placeholder: 'from-[#232832] via-[#171A20] to-[#0E1013]',
  },
  clinic: {
    windowBar: '#E8F1FC',
    dotColor: 'rgba(29, 111, 214, 0.45)',
    addressBar: 'rgba(29, 111, 214, 0.11)',
    placeholder: 'from-[#F1F7FE] via-[#E1EEFD] to-[#CFE4FA]',
  },
  agency: {
    windowBar: '#081424',
    dotColor: 'rgba(20, 184, 166, 0.6)',
    addressBar: 'rgba(255, 255, 255, 0.1)',
    placeholder: 'from-[#173252] via-[#0E2038] to-[#0B172A]',
  },
  restaurant: {
    windowBar: '#3D1512',
    dotColor: 'rgba(250, 241, 228, 0.5)',
    addressBar: 'rgba(250, 241, 228, 0.14)',
    placeholder: 'from-[#FFF1E6] via-[#FFE0C9] to-[#F4B9A5]',
  },
  personal: {
    windowBar: '#F0EBFA',
    dotColor: 'rgba(109, 40, 217, 0.45)',
    addressBar: 'rgba(109, 40, 217, 0.1)',
    placeholder: 'from-[#F9F7FF] via-[#EDE9FE] to-[#DDD6FE]',
  },
  coaching: {
    windowBar: '#0F3620',
    dotColor: 'rgba(250, 204, 21, 0.6)',
    addressBar: 'rgba(255, 255, 255, 0.12)',
    placeholder: 'from-[#EEF6F0] via-[#DCEEE2] to-[#C8E4D2]',
  },
};

/**
 * Browser-window frame preview powered strictly by src/data/demoImages.ts.
 * Optional badge renders cleanly on top of the image inside the frame.
 */
export function DemoPreview({
  theme,
  alt = '',
  badgeText,
  className = '',
}: DemoPreviewProps) {
  const c = CHROME_BARS[theme];

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden select-none ${className}`}
    >
      {/* Browser chrome top bar */}
      <div
        className="flex h-5 shrink-0 items-center gap-2 px-2.5"
        style={{ backgroundColor: c.windowBar }}
        aria-hidden="true"
      >
        <div className="flex items-center gap-1">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: c.dotColor }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: c.dotColor, opacity: 0.7 }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: c.dotColor, opacity: 0.48 }}
          />
        </div>
        <div
          className="h-2 flex-1 max-w-[58%] rounded-full"
          style={{ backgroundColor: c.addressBar }}
        />
      </div>

      {/* Preview image inside the browser frame */}
      <div className="relative flex-1 overflow-hidden">
        <DemoImage
          imageKey={PORTFOLIO_IMAGE_KEYS[theme]}
          alt={alt}
          className="h-full w-full"
          placeholderClassName={c.placeholder}
        />

        {badgeText && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center rounded-md border border-white/25 bg-[#070A09]/72 px-2 py-0.5 text-[10px] font-medium text-[#ECFDF5] shadow-sm backdrop-blur-md">
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
}
