import { useId } from 'react';

interface HoneyJarVisualProps {
  compact?: boolean;
  label?: string;
}

/**
 * Artisanal CSS + SVG honey jar illustration on a warm amber honeycomb backdrop.
 * Placeholder visual only — zero real photos or logos.
 */
export function HoneyJarVisual({ compact = false, label }: HoneyJarVisualProps) {
  const uid = useId();
  const patternId = `honeycomb-${uid}`;
  const fillId = `honeyFill-${uid}`;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-3xl border border-[#2B180A]/12 ${
        compact ? 'aspect-[4/3] p-5' : 'aspect-square sm:aspect-[4/4] p-8 sm:p-10'
      }`}
      style={{
        background:
          'radial-gradient(circle at 35% 25%, #FFE8A3 0%, #F4C452 46%, #C77E14 100%)',
      }}
      aria-hidden="true"
    >
      {/* Subtle geometric honeycomb overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 240 240"
        fill="none"
      >
        <pattern
          id={patternId}
          width="40"
          height="34.6"
          patternUnits="userSpaceOnUse"
        >
          <polygon
            points="20,0 40,10 40,24.6 20,34.6 0,24.6 0,10"
            stroke="#2B180A"
            strokeWidth="1.2"
          />
        </pattern>
        <rect width="240" height="240" fill={`url(#${patternId})`} />
      </svg>

      {/* Stylized Honey Jar SVG */}
      <svg
        viewBox="0 0 220 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative drop-shadow-[0_24px_34px_rgba(43,24,10,0.34)] ${
          compact ? 'h-full max-h-40 w-auto' : 'h-[82%] w-auto'
        }`}
      >
        {/* Jar neck & lid */}
        <rect x="66" y="28" width="88" height="22" rx="7" fill="#3B210E" />
        <rect x="60" y="42" width="100" height="16" rx="5" fill="#2A1608" />
        <path
          d="M72 34H148"
          stroke="#D9941E"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Twine wrap */}
        <path
          d="M66 64H154"
          stroke="#EED39B"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Glass jar shoulders & body */}
        <path
          d="M68 58H152C152 72 178 82 178 112V208C178 228 162 242 142 242H78C58 242 42 228 42 208V112C42 82 68 72 68 58Z"
          fill={`url(#${fillId})`}
          stroke="#3B210E"
          strokeOpacity="0.28"
          strokeWidth="2.5"
        />

        {/* Liquid honey gloss highlight */}
        <path
          d="M60 116C60 98 72 88 80 80C78 96 74 108 74 128V204C74 214 78 222 84 226C69 224 60 212 60 198V116Z"
          fill="#FFF4CE"
          fillOpacity="0.34"
        />
        <ellipse cx="110" cy="78" rx="44" ry="7" fill="#FFE8A3" fillOpacity="0.35" />

        {/* Simple warm paper label */}
        <rect
          x="56"
          y="124"
          width="108"
          height="68"
          rx="10"
          fill="#FFF8EC"
          stroke="#D9941E"
          strokeOpacity="0.5"
          strokeWidth="1.5"
        />
        <circle cx="110" cy="144" r="7" fill="#D98F0E" />
        <rect x="78" y="158" width="64" height="5" rx="2.5" fill="#2B180A" />
        <rect x="88" y="169" width="44" height="3.5" rx="1.75" fill="#8C5B2B" fillOpacity="0.65" />
        {label && (
          <text
            x="110"
            y="184"
            textAnchor="middle"
            fill="#6B4423"
            fontSize="9"
            fontWeight="600"
          >
            {label}
          </text>
        )}

        <defs>
          <linearGradient
            id={fillId}
            x1="42"
            y1="58"
            x2="178"
            y2="242"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#F5BD3D" />
            <stop offset="0.5" stopColor="#D6870C" />
            <stop offset="1" stopColor="#9E5606" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
