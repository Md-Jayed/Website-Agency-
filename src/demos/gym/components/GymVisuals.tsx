/**
 * Placeholder athletic CSS/SVG visuals for Dom Fitness demo.
 * Zero real photos, real people, or brand logos.
 */

export function GymHeroVisual() {
  return (
    <div
      className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-2xl border border-white/10 bg-[#14171D]"
      style={{
        background:
          'radial-gradient(circle at 72% 28%, rgba(255, 90, 31, 0.28) 0%, rgba(23, 26, 32, 0.96) 52%, #0E1013 100%)',
      }}
      aria-hidden="true"
    >
      {/* Subtle diagonal track lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 400 320"
        fill="none"
      >
        <path d="M-40 280L260 -20" stroke="#FF5A1F" strokeWidth="2" />
        <path d="M20 340L320 40" stroke="#FFFFFF" strokeWidth="1" />
        <path d="M120 360L420 60" stroke="#FF5A1F" strokeWidth="1.5" />
      </svg>

      {/* Bold geometric barbell centerpiece */}
      <div className="relative flex h-full w-full items-center justify-center p-8">
        <svg
          viewBox="0 0 320 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[300px] drop-shadow-[0_24px_34px_rgba(0,0,0,0.65)]"
        >
          {/* Steel bar */}
          <rect x="20" y="84" width="280" height="12" rx="6" fill="#D4D8E0" />
          {/* Left plates */}
          <rect x="44" y="28" width="22" height="124" rx="5" fill="#1F242D" stroke="#FF5A1F" strokeWidth="3" />
          <rect x="70" y="42" width="18" height="96" rx="4" fill="#FF5A1F" />
          <rect x="92" y="58" width="12" height="64" rx="3" fill="#2A303C" />
          {/* Right plates */}
          <rect x="216" y="58" width="12" height="64" rx="3" fill="#2A303C" />
          <rect x="232" y="42" width="18" height="96" rx="4" fill="#FF5A1F" />
          <rect x="254" y="28" width="22" height="124" rx="5" fill="#1F242D" stroke="#FF5A1F" strokeWidth="3" />
          {/* Grip markers */}
          <rect x="128" y="82" width="16" height="16" rx="2" fill="#FF5A1F" fillOpacity="0.85" />
          <rect x="176" y="82" width="16" height="16" rx="2" fill="#FF5A1F" fillOpacity="0.85" />
        </svg>
      </div>
    </div>
  );
}

export function TrainerAvatar({
  initials,
  accent,
}: {
  initials: string;
  accent: string;
}) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-white/8"
      style={{
        background: `radial-gradient(circle at 50% 35%, ${accent}38 0%, #1C2027 65%, #111318 100%)`,
      }}
      aria-hidden="true"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white/15 bg-[#0E1013]/80 font-['Barlow_Condensed',sans-serif] text-3xl font-bold tracking-wider text-white shadow-xl">
        {initials}
      </div>
      <span
        className="absolute bottom-0 inset-x-0 h-1"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}
