/**
 * Calm blue & white CSS/SVG placeholder visuals for Swosti Care demo.
 * Zero real photos, real people, or brand logos.
 */

export function ClinicHeroVisual() {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-3xl border border-[#1463C9]/15"
      style={{
        background:
          'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #E7F2FD 52%, #CFE4FA 100%)',
      }}
      aria-hidden="true"
    >
      {/* Gentle concentric calm rings */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 400 320"
        fill="none"
      >
        <circle cx="200" cy="160" r="95" stroke="#1463C9" strokeOpacity="0.16" strokeWidth="1.5" />
        <circle cx="200" cy="160" r="138" stroke="#1463C9" strokeOpacity="0.1" strokeWidth="1.5" />
      </svg>

      {/* Clean medical care card centerpiece */}
      <div className="relative flex flex-col items-center gap-5 rounded-2xl border border-[#1463C9]/15 bg-white px-10 py-9 shadow-[0_24px_48px_-24px_rgba(20,99,201,0.32)]">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E3F0FC]">
          <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12">
            <rect x="25" y="10" width="14" height="44" rx="4" fill="#1463C9" />
            <rect x="10" y="25" width="44" height="14" rx="4" fill="#1463C9" />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="h-2.5 w-28 rounded-full bg-[#0F2942]/80" />
          <span className="h-2 w-20 rounded-full bg-[#1463C9]/35" />
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          <span className="h-2 w-10 rounded-full bg-[#CFE4FA]" />
          <span className="h-2 w-10 rounded-full bg-[#CFE4FA]" />
          <span className="h-2 w-10 rounded-full bg-[#CFE4FA]" />
        </div>
      </div>
    </div>
  );
}

export function DoctorAvatar({
  initials,
  tint,
}: {
  initials: string;
  tint: string;
}) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#0F2942]/8"
      style={{
        background: `radial-gradient(circle at 35% 25%, #FFFFFF 0%, #EEF5FD 60%, ${tint}22 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="flex h-20 w-20 items-center justify-center rounded-full text-2xl font-semibold text-white shadow-[0_12px_28px_-10px_rgba(20,99,201,0.45)]"
        style={{ backgroundColor: tint }}
      >
        {initials}
      </div>
    </div>
  );
}
