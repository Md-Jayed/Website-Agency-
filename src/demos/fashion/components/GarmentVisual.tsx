import type { GarmentKind } from '../fashionData';

interface GarmentVisualProps {
  kind: GarmentKind;
  backdrop: string;
  colorHex: string;
  accentHex: string;
  view?: 'front' | 'detail' | 'folded';
  className?: string;
}

/**
 * Editorial CSS gradient + inline SVG garment illustrations.
 * Placeholder visuals only — zero real brand photos.
 */
export function GarmentVisual({
  kind,
  backdrop,
  colorHex,
  accentHex,
  view = 'front',
  className = '',
}: GarmentVisualProps) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 20%, rgba(255,255,255,0.62) 0%, ${backdrop} 55%, rgba(20,18,20,0.06) 100%)`,
      }}
      aria-hidden="true"
    >
      {/* Subtle textile weave texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #141214 0, #141214 1px, transparent 1px, transparent 10px)',
        }}
      />

      {view === 'detail' ? (
        <div className="relative h-full w-full flex items-center justify-center">
          <div
            className="h-[115%] w-[115%] rotate-[-8deg] shadow-inner flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${colorHex} 0%, ${accentHex} 100%)`,
              opacity: 0.9,
            }}
          >
            <div
              className="h-full w-full opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(255,255,255,0.65) 0, rgba(255,255,255,0.65) 1px, transparent 1px, transparent 8px), repeating-linear-gradient(90deg, rgba(255,255,255,0.45) 0, rgba(255,255,255,0.45) 1px, transparent 1px, transparent 8px)',
              }}
            />
          </div>
        </div>
      ) : view === 'folded' ? (
        <div className="relative flex flex-col items-center justify-center gap-1.5 w-[64%]">
          <div
            className="h-9 w-[86%] rounded-md shadow-md border border-black/10"
            style={{ backgroundColor: colorHex }}
          />
          <div
            className="h-10 w-[94%] rounded-md shadow-md border border-black/10"
            style={{
              background: `linear-gradient(90deg, ${colorHex} 0%, ${accentHex} 100%)`,
            }}
          />
          <div
            className="h-9 w-full rounded-md shadow-lg border border-black/10"
            style={{ backgroundColor: colorHex, opacity: 0.92 }}
          />
        </div>
      ) : (
        <svg
          viewBox="0 0 180 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-[74%] w-[74%] drop-shadow-[0_14px_24px_rgba(20,18,20,0.16)]"
        >
          {kind === 'saree' && (
            <>
              <path
                d="M52 28C70 18 110 18 128 28L142 182H38L52 28Z"
                fill={colorHex}
              />
              <path
                d="M52 28L128 110V182H38L52 28Z"
                fill={accentHex}
                fillOpacity="0.18"
              />
              <rect x="38" y="164" width="104" height="18" fill={accentHex} fillOpacity="0.72" />
              <path
                d="M55 40L133 128"
                stroke={accentHex}
                strokeOpacity="0.55"
                strokeWidth="5"
              />
              <path
                d="M50 156H130"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </>
          )}

          {kind === 'panjabi' && (
            <>
              <path
                d="M66 26L46 38L20 96L42 106L54 78V184H126V78L138 106L160 96L134 38L114 26L90 36L66 26Z"
                fill={colorHex}
              />
              <path d="M90 36V88" stroke="rgba(255,255,255,0.5)" strokeWidth="2.2" />
              <circle cx="90" cy="52" r="2.3" fill={accentHex} />
              <circle cx="90" cy="64" r="2.3" fill={accentHex} />
              <circle cx="90" cy="76" r="2.3" fill={accentHex} />
              <path d="M68 26Q90 42 112 26" stroke={accentHex} strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}

          {kind === 'kurti' && (
            <>
              <path
                d="M68 28L46 42L24 88L46 98L58 76L48 182H132L122 76L134 98L156 88L134 42L112 28L90 46L68 28Z"
                fill={colorHex}
              />
              <path d="M72 34L90 74L108 34" stroke="rgba(255,255,255,0.55)" strokeWidth="2.5" />
              <path d="M52 166H128" stroke={accentHex} strokeOpacity="0.45" strokeWidth="4" />
            </>
          )}

          {kind === 'tee' && (
            <>
              <path
                d="M64 38L44 48L20 82L44 96L54 78V168H126V78L136 96L160 82L136 48L116 38Q90 54 64 38Z"
                fill={colorHex}
              />
              <path d="M64 38Q90 58 116 38" stroke="rgba(255,255,255,0.38)" strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}

          {kind === 'polo' && (
            <>
              <path
                d="M66 36L46 46L22 82L44 94L54 76V170H126V76L136 94L158 82L134 46L114 36L90 46L66 36Z"
                fill={colorHex}
              />
              <path d="M66 36L90 52L114 36" fill={accentHex} fillOpacity="0.18" />
              <path d="M90 48V82" stroke={accentHex} strokeWidth="2.2" />
              <circle cx="90" cy="60" r="2" fill={accentHex} />
              <circle cx="90" cy="72" r="2" fill={accentHex} />
            </>
          )}

          {kind === 'shirt' && (
            <>
              <path
                d="M66 30L46 40L20 100L42 110L54 80V174H126V80L138 110L160 100L134 40L114 30L90 42L66 30Z"
                fill={colorHex}
              />
              <path d="M90 42V174" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
              <rect x="100" y="76" width="16" height="18" rx="2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            </>
          )}

          {kind === 'shawl' && (
            <>
              <rect x="44" y="34" width="92" height="136" rx="14" fill={colorHex} />
              <rect x="44" y="138" width="92" height="16" fill={accentHex} fillOpacity="0.32" />
              {[52, 64, 76, 88, 100, 112, 124].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="170"
                  x2={x}
                  y2="186"
                  stroke={accentHex}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
            </>
          )}

          {kind === 'tote' && (
            <>
              <path
                d="M68 78V54C68 38 112 38 112 54V78"
                stroke={accentHex}
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M46 76H134L142 178H38L46 76Z"
                fill={colorHex}
                stroke={accentHex}
                strokeOpacity="0.22"
                strokeWidth="2"
              />
              <rect x="64" y="114" width="52" height="2.5" fill={accentHex} fillOpacity="0.45" />
            </>
          )}
        </svg>
      )}
    </div>
  );
}
