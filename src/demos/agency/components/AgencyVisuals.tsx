import type { AgencyProject } from '../agencyData';

/**
 * Abstract CSS/SVG placeholder visuals for the Ruprekha Studio agency demo.
 * Zero real photos, real brands, logos, or external image dependencies.
 */

export function AgencyHeroVisual() {
  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#102038]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            'radial-gradient(circle at 75% 22%, rgba(20,184,166,0.28) 0%, rgba(11,23,42,0) 56%), radial-gradient(circle at 18% 82%, rgba(14,116,144,0.22) 0%, rgba(11,23,42,0) 52%)',
        }}
      />

      {/* Subtle architectural grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 400 300"
        fill="none"
      >
        <path d="M0 75H400M0 150H400M0 225H400" stroke="#94A3B8" strokeWidth="0.6" />
        <path d="M100 0V300M200 0V300M300 0V300" stroke="#94A3B8" strokeWidth="0.6" />
      </svg>

      {/* Layered minimalist editorial composition */}
      <div className="relative flex h-full w-full items-center justify-center p-7 sm:p-10">
        <div className="w-full max-w-[340px] rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]" />
              <span className="h-2 w-16 rounded-full bg-white/40" />
            </div>
            <span className="h-2 w-10 rounded-full bg-white/20" />
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="h-4 w-4/5 rounded-sm bg-white/85" />
            <div className="h-4 w-3/5 rounded-sm bg-[#2DD4BF]/70" />
            <div className="h-2 w-full rounded-full bg-white/20" />
            <div className="h-2 w-5/6 rounded-full bg-white/20" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2.5">
            <div className="h-14 rounded-lg border border-white/12 bg-white/8" />
            <div className="h-14 rounded-lg border border-[#14B8A6]/40 bg-[#14B8A6]/20" />
            <div className="h-14 rounded-lg border border-white/12 bg-white/8" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AgencyProjectVisual({ project }: { project: AgencyProject }) {
  const { palette, visualType } = project;

  return (
    <div
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#0B172A]/8"
      style={{
        background: `linear-gradient(135deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
      aria-hidden="true"
    >
      {visualType === 'editorial-grid' && (
        <div className="w-[72%] rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-xs">
          <div className="flex gap-2">
            <span className="h-2 w-12 rounded-full bg-white/60" />
            <span className="h-2 w-6 rounded-full" style={{ backgroundColor: palette.accent }} />
          </div>
          <div className="mt-4 grid grid-cols-12 gap-2.5">
            <div className="col-span-7 space-y-2">
              <div className="h-3 w-full rounded-sm bg-white/80" />
              <div className="h-3 w-4/5 rounded-sm bg-white/40" />
              <div className="h-2 w-3/5 rounded-full bg-white/25" />
            </div>
            <div
              className="col-span-5 h-16 rounded-lg opacity-80"
              style={{ backgroundColor: palette.accent }}
            />
          </div>
        </div>
      )}

      {visualType === 'brand-mark' && (
        <div className="flex items-center gap-5">
          <div
            className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30"
            style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
          >
            <svg viewBox="0 0 64 64" className="h-11 w-11" fill="none">
              <rect x="12" y="12" width="18" height="40" rx="2" fill={palette.accent} />
              <circle cx="42" cy="24" r="10" stroke="white" strokeWidth="4" />
              <path d="M32 52L52 38" stroke="white" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="space-y-2">
            <div className="h-3.5 w-24 rounded-sm bg-white/90" />
            <div className="h-2 w-16 rounded-full bg-white/45" />
            <div className="flex gap-1.5 pt-1">
              <span className="h-4 w-4 rounded-full bg-white" />
              <span className="h-4 w-4 rounded-full" style={{ backgroundColor: palette.accent }} />
              <span className="h-4 w-4 rounded-full bg-[#0B172A]" />
            </div>
          </div>
        </div>
      )}

      {visualType === 'shop-frame' && (
        <div className="grid w-[74%] grid-cols-3 gap-2.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-lg border border-white/15 bg-white/10 p-2.5"
            >
              <div
                className="aspect-square rounded-md"
                style={{
                  backgroundColor:
                    i === 1 ? palette.accent : 'rgba(255,255,255,0.22)',
                }}
              />
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/70" />
              <div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/35" />
            </div>
          ))}
        </div>
      )}

      {visualType === 'campaign-bars' && (
        <div className="flex h-[58%] w-[64%] items-end justify-between gap-3 rounded-xl border border-white/15 bg-white/10 p-5">
          {[38, 62, 52, 82, 68, 96].map((h, i) => (
            <div
              key={i}
              className="w-full rounded-t-sm"
              style={{
                height: `${h}%`,
                backgroundColor:
                  i === 5 ? palette.accent : 'rgba(255,255,255,0.38)',
              }}
            />
          ))}
        </div>
      )}

      {visualType === 'system-ui' && (
        <div className="w-[74%] space-y-2 rounded-xl border border-white/15 bg-white/10 p-4">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-md bg-white/10 px-3 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: row === 0 ? palette.accent : 'rgba(255,255,255,0.45)',
                  }}
                />
                <span className="h-2 w-20 rounded-full bg-white/70" />
              </div>
              <span className="h-2 w-9 rounded-full bg-white/30" />
            </div>
          ))}
        </div>
      )}

      {visualType === 'launch-page' && (
        <div className="flex w-[68%] flex-col items-center rounded-xl border border-white/20 bg-white/10 px-5 py-6 text-center">
          <span
            className="h-1.5 w-12 rounded-full"
            style={{ backgroundColor: palette.accent }}
          />
          <span className="mt-3 h-3.5 w-4/5 rounded-sm bg-white/90" />
          <span className="mt-2 h-2 w-3/5 rounded-full bg-white/45" />
          <span
            className="mt-4 h-6 w-24 rounded-full"
            style={{ backgroundColor: palette.accent }}
          />
        </div>
      )}
    </div>
  );
}

export function AgencyTeamAvatar({
  initials,
  tint,
}: {
  initials: string;
  tint: string;
}) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center border-b border-[#0B172A]/8"
      style={{
        background: `radial-gradient(circle at 28% 25%, #FFFFFF 0%, #F1F5F9 65%, ${tint}18 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-semibold tracking-wide text-white shadow-[0_14px_30px_-14px_rgba(11,23,42,0.5)]"
        style={{ backgroundColor: tint }}
      >
        {initials}
      </div>
    </div>
  );
}
