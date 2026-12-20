import type { PersonalSampleWork } from '../personalData';

/**
 * Friendly stylized SVG avatar and placeholder sample work cards.
 * Zero real photos, real people, or external image dependencies.
 */

export function PersonalAvatarVisual() {
  return (
    <div
      className="relative mx-auto flex aspect-[4/5] w-full max-w-[390px] items-end justify-center overflow-hidden rounded-[2.25rem] border border-[#6D28D9]/15"
      style={{
        background:
          'radial-gradient(circle at 28% 22%, #FFFFFF 0%, #EDE9FE 52%, #DDD6FE 100%)',
      }}
      aria-hidden="true"
    >
      {/* Decorative calm shapes */}
      <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#6D28D9]/12" />
      <div className="absolute top-16 -left-8 h-24 w-24 rounded-full bg-[#A78BFA]/25" />

      {/* Friendly stylized silhouette / portrait placeholder */}
      <svg viewBox="0 0 300 360" className="relative h-[88%] w-[88%]" fill="none">
        {/* Shoulders / blazer */}
        <path
          d="M42 360C48 272 92 232 150 232C208 232 252 272 258 360H42Z"
          fill="#4C1D95"
        />
        {/* Shirt collar */}
        <path d="M122 234L150 292L178 234H122Z" fill="#FFFFFF" />
        {/* Neck */}
        <rect x="131" y="198" width="38" height="44" rx="18" fill="#E8B99A" />
        {/* Head */}
        <ellipse cx="150" cy="146" rx="58" ry="68" fill="#F1C7AA" />
        {/* Soft hair */}
        <path
          d="M92 134C92 84 122 66 156 66C190 66 210 88 208 134C202 108 186 98 158 98C124 98 102 110 92 134Z"
          fill="#2E1065"
        />
        {/* Friendly minimal glasses */}
        <rect x="114" y="138" width="28" height="19" rx="7" stroke="#2E1065" strokeWidth="3.2" fill="rgba(255,255,255,0.28)" />
        <rect x="158" y="138" width="28" height="19" rx="7" stroke="#2E1065" strokeWidth="3.2" fill="rgba(255,255,255,0.28)" />
        <path d="M142 146H158" stroke="#2E1065" strokeWidth="3.2" />
        {/* Subtle smile */}
        <path
          d="M135 178C142 186 158 186 165 178"
          stroke="#7C3F2C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Clean initials label bottom corner */}
      <span className="absolute bottom-5 right-5 rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold tracking-wide text-[#5B21B6] shadow-sm">
        Sample Avatar
      </span>
    </div>
  );
}

export function SampleWorkVisual({
  visualType,
}: {
  visualType: PersonalSampleWork['visualType'];
}) {
  return (
    <div
      className="flex aspect-[16/10] w-full items-center justify-center border-b border-[#6D28D9]/10 p-6"
      style={{
        background:
          'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 60%, #E0E7FF 100%)',
      }}
      aria-hidden="true"
    >
      {visualType === 'pricing' && (
        <div className="grid w-full max-w-[230px] grid-cols-3 gap-2.5 items-end">
          <div className="h-16 rounded-xl border border-[#6D28D9]/15 bg-white p-2.5">
            <div className="h-2 w-8 rounded-full bg-[#DDD6FE]" />
            <div className="mt-2 h-2.5 w-10 rounded-full bg-[#6D28D9]/45" />
          </div>
          <div className="h-22 rounded-xl bg-[#6D28D9] p-2.5 shadow-md">
            <div className="h-2 w-9 rounded-full bg-white/60" />
            <div className="mt-2 h-2.5 w-11 rounded-full bg-white" />
          </div>
          <div className="h-18 rounded-xl border border-[#6D28D9]/15 bg-white p-2.5">
            <div className="h-2 w-8 rounded-full bg-[#DDD6FE]" />
            <div className="mt-2 h-2.5 w-10 rounded-full bg-[#6D28D9]/45" />
          </div>
        </div>
      )}

      {visualType === 'content' && (
        <div className="w-full max-w-[220px] rounded-2xl border border-[#6D28D9]/15 bg-white p-4 shadow-xs">
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-lg"
                style={{
                  backgroundColor:
                    idx === 1 || idx === 5
                      ? '#6D28D9'
                      : idx % 2 === 0
                      ? '#EDE9FE'
                      : '#DDD6FE',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {visualType === 'growth' && (
        <div className="w-full max-w-[230px] space-y-2 rounded-2xl border border-[#6D28D9]/15 bg-white p-4 shadow-xs">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="flex items-center justify-between rounded-lg bg-[#F5F3FF] px-3 py-2"
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: row === 0 ? '#6D28D9' : '#A78BFA',
                  }}
                />
                <span className="h-2 w-20 rounded-full bg-[#6D28D9]/25" />
              </span>
              <span className="h-2 w-8 rounded-full bg-[#C4B5FD]" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
