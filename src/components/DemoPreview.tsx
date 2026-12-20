import type { DemoThemeKey } from '../data/portfolioData';

interface DemoPreviewProps {
  theme: DemoThemeKey;
  className?: string;
}

interface PaletteSpec {
  windowBar: string;
  dotColor: string;
  addressBar: string;
  canvas: string;
  navBar: string;
  primary: string;
  secondary: string;
  surface: string;
  ink: string;
  inkMuted: string;
}

const PALETTES: Record<DemoThemeKey, PaletteSpec> = {
  // Gold and brown
  honey: {
    windowBar: '#24150A',
    dotColor: 'rgba(245, 196, 81, 0.45)',
    addressBar: 'rgba(255, 244, 214, 0.1)',
    canvas: '#FFF8E8',
    navBar: '#2F1B0D',
    primary: '#D99414',
    secondary: '#5B3416',
    surface: '#F6E6BF',
    ink: '#3A210D',
    inkMuted: 'rgba(58, 33, 13, 0.28)',
  },
  // Black and soft pink
  fashion: {
    windowBar: '#121013',
    dotColor: 'rgba(244, 184, 204, 0.5)',
    addressBar: 'rgba(255, 255, 255, 0.08)',
    canvas: '#161317',
    navBar: '#0D0B0E',
    primary: '#F3B6CA',
    secondary: '#2A2229',
    surface: '#241C23',
    ink: '#FCEBF1',
    inkMuted: 'rgba(252, 235, 241, 0.26)',
  },
  // Dark with orange
  gym: {
    windowBar: '#0D0F12',
    dotColor: 'rgba(249, 115, 22, 0.55)',
    addressBar: 'rgba(255, 255, 255, 0.08)',
    canvas: '#13161B',
    navBar: '#0E1014',
    primary: '#F97316',
    secondary: '#232832',
    surface: '#1C212A',
    ink: '#F3F4F6',
    inkMuted: 'rgba(243, 244, 246, 0.25)',
  },
  // Blue and white
  clinic: {
    windowBar: '#E8F1FC',
    dotColor: 'rgba(29, 111, 214, 0.35)',
    addressBar: 'rgba(29, 111, 214, 0.09)',
    canvas: '#FFFFFF',
    navBar: '#F3F8FF',
    primary: '#1D6FD6',
    secondary: '#DCEBFC',
    surface: '#EFF6FF',
    ink: '#0F2B4D',
    inkMuted: 'rgba(15, 43, 77, 0.2)',
  },
  // Navy and teal
  agency: {
    windowBar: '#081424',
    dotColor: 'rgba(20, 184, 166, 0.55)',
    addressBar: 'rgba(255, 255, 255, 0.08)',
    canvas: '#0C1E35',
    navBar: '#091729',
    primary: '#14B8A6',
    secondary: '#173252',
    surface: '#122944',
    ink: '#E6F4F8',
    inkMuted: 'rgba(230, 244, 248, 0.26)',
  },
  // Warm red and cream
  restaurant: {
    windowBar: '#3D1512',
    dotColor: 'rgba(250, 241, 228, 0.45)',
    addressBar: 'rgba(250, 241, 228, 0.12)',
    canvas: '#FAF1E4',
    navBar: '#9E2A22',
    primary: '#B93025',
    secondary: '#E8D5BC',
    surface: '#F2E4CE',
    ink: '#3C1B17',
    inkMuted: 'rgba(60, 27, 23, 0.25)',
  },
  // Purple and white
  personal: {
    windowBar: '#F0EBFA',
    dotColor: 'rgba(109, 40, 217, 0.35)',
    addressBar: 'rgba(109, 40, 217, 0.09)',
    canvas: '#FFFFFF',
    navBar: '#FAF7FF',
    primary: '#6D28D9',
    secondary: '#EDE6FA',
    surface: '#F4F0FC',
    ink: '#241447',
    inkMuted: 'rgba(36, 20, 71, 0.22)',
  },
  // Green and yellow
  coaching: {
    windowBar: '#0F3620',
    dotColor: 'rgba(250, 204, 21, 0.55)',
    addressBar: 'rgba(255, 255, 255, 0.11)',
    canvas: '#F6FBF7',
    navBar: '#14532D',
    primary: '#15803D',
    secondary: '#FACC15',
    surface: '#E4F3E8',
    ink: '#0F2E1A',
    inkMuted: 'rgba(15, 46, 26, 0.24)',
  },
};

/**
 * Stylized browser-window mockup rendered strictly with CSS blocks/SVG geometry.
 * No real photos, brand logos, or fake client names.
 */
export function DemoPreview({ theme, className = '' }: DemoPreviewProps) {
  const p = PALETTES[theme];

  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden select-none ${className}`}
      style={{ backgroundColor: p.canvas }}
      aria-hidden="true"
    >
      {/* Browser chrome top bar */}
      <div
        className="flex h-5 shrink-0 items-center gap-2 px-2.5"
        style={{ backgroundColor: p.windowBar }}
      >
        <div className="flex items-center gap-1">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: p.dotColor }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: p.dotColor, opacity: 0.7 }}
          />
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: p.dotColor, opacity: 0.5 }}
          />
        </div>
        <div
          className="h-2 flex-1 max-w-[58%] rounded-full"
          style={{ backgroundColor: p.addressBar }}
        />
      </div>

      {/* Mini page nav */}
      <div
        className="flex h-5 shrink-0 items-center justify-between px-3"
        style={{ backgroundColor: p.navBar }}
      >
        <span
          className="h-1.5 w-8 rounded-full"
          style={{
            backgroundColor:
              theme === 'honey' || theme === 'restaurant' || theme === 'coaching'
                ? '#FFFFFF'
                : p.primary,
            opacity: 0.85,
          }}
        />
        <div className="flex items-center gap-1.5">
          <span
            className="h-1 w-4 rounded-full"
            style={{
              backgroundColor:
                theme === 'honey' || theme === 'restaurant' || theme === 'coaching'
                  ? 'rgba(255,255,255,0.55)'
                  : p.inkMuted,
            }}
          />
          <span
            className="h-1 w-4 rounded-full"
            style={{
              backgroundColor:
                theme === 'honey' || theme === 'restaurant' || theme === 'coaching'
                  ? 'rgba(255,255,255,0.55)'
                  : p.inkMuted,
            }}
          />
          <span
            className="h-2 w-5 rounded-sm"
            style={{
              backgroundColor: theme === 'coaching' ? p.secondary : p.primary,
            }}
          />
        </div>
      </div>

      {/* Unique industry layout skeleton */}
      <div className="flex flex-1 flex-col justify-between p-3 gap-2">
        {theme === 'honey' && (
          <>
            <div className="grid flex-1 grid-cols-12 items-center gap-2">
              <div className="col-span-7 flex flex-col gap-1.5">
                <div className="h-2 w-10 rounded-full" style={{ backgroundColor: p.primary, opacity: 0.7 }} />
                <div className="h-2.5 w-full rounded-sm" style={{ backgroundColor: p.ink }} />
                <div className="h-2.5 w-4/5 rounded-sm" style={{ backgroundColor: p.ink, opacity: 0.8 }} />
                <div className="h-1.5 w-5/6 rounded-sm mt-0.5" style={{ backgroundColor: p.inkMuted }} />
                <div className="mt-1 h-4 w-16 rounded-md" style={{ backgroundColor: p.primary }} />
              </div>
              <div className="col-span-5 flex h-full items-center justify-center rounded-lg" style={{ backgroundColor: p.surface }}>
                <div className="relative h-12 w-9 rounded-lg border-2" style={{ borderColor: p.secondary, backgroundColor: p.primary }}>
                  <div className="absolute -top-1.5 inset-x-1 h-2 rounded-sm" style={{ backgroundColor: p.secondary }} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-5 rounded-md" style={{ backgroundColor: p.surface }} />
              <div className="h-5 rounded-md" style={{ backgroundColor: p.surface }} />
              <div className="h-5 rounded-md" style={{ backgroundColor: p.secondary, opacity: 0.9 }} />
            </div>
          </>
        )}

        {theme === 'fashion' && (
          <>
            <div className="flex flex-1 flex-col justify-center rounded-lg p-2.5" style={{ backgroundColor: p.surface }}>
              <div className="h-1.5 w-9 rounded-full" style={{ backgroundColor: p.primary }} />
              <div className="mt-1.5 h-2.5 w-3/4 rounded-sm" style={{ backgroundColor: p.ink }} />
              <div className="mt-1 h-1.5 w-1/2 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
              <div className="mt-2 h-3.5 w-14 rounded-sm" style={{ backgroundColor: p.primary }} />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="h-9 rounded-md" style={{ backgroundColor: i === 1 ? p.primary : p.secondary, opacity: i === 1 ? 0.38 : 1 }} />
                  <div className="h-1 w-3/4 rounded-full" style={{ backgroundColor: p.inkMuted }} />
                </div>
              ))}
            </div>
          </>
        )}

        {theme === 'gym' && (
          <>
            <div className="flex flex-1 items-center gap-2">
              <div className="flex-1 flex flex-col gap-1.5">
                <div className="h-2.5 w-11/12 rounded-sm" style={{ backgroundColor: p.ink }} />
                <div className="h-2.5 w-2/3 rounded-sm" style={{ backgroundColor: p.primary }} />
                <div className="h-1.5 w-4/5 rounded-sm mt-0.5" style={{ backgroundColor: p.inkMuted }} />
                <div className="mt-1 h-4 w-16 rounded-sm" style={{ backgroundColor: p.primary }} />
              </div>
              <div className="h-16 w-16 shrink-0 rounded-lg border" style={{ backgroundColor: p.surface, borderColor: 'rgba(249,115,22,0.35)' }}>
                <div className="flex h-full items-center justify-center gap-1">
                  <div className="h-7 w-2 rounded-sm" style={{ backgroundColor: p.primary }} />
                  <div className="h-1.5 w-6 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
                  <div className="h-7 w-2 rounded-sm" style={{ backgroundColor: p.primary }} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-6 rounded-sm border" style={{ backgroundColor: p.surface, borderColor: i === 1 ? p.primary : 'rgba(255,255,255,0.08)' }} />
              ))}
            </div>
          </>
        )}

        {theme === 'clinic' && (
          <>
            <div className="grid flex-1 grid-cols-12 items-center gap-2">
              <div className="col-span-7 flex flex-col gap-1.5">
                <div className="h-2.5 w-full rounded-sm" style={{ backgroundColor: p.ink }} />
                <div className="h-2 w-3/4 rounded-sm" style={{ backgroundColor: p.ink, opacity: 0.7 }} />
                <div className="h-1.5 w-5/6 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
                <div className="mt-1 h-4 w-16 rounded-md" style={{ backgroundColor: p.primary }} />
              </div>
              <div className="col-span-5 flex h-full items-center justify-center rounded-lg" style={{ backgroundColor: p.secondary }}>
                <div className="relative h-9 w-9 rounded-full bg-white flex items-center justify-center shadow-xs">
                  <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: p.primary }} />
                  <span className="absolute h-5 w-1.5 rounded-full" style={{ backgroundColor: p.primary }} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="flex items-center gap-1.5 rounded-md p-1.5" style={{ backgroundColor: p.surface }}>
                <span className="h-4 w-4 rounded-full shrink-0" style={{ backgroundColor: p.primary, opacity: 0.28 }} />
                <div className="flex-1 flex flex-col gap-1">
                  <span className="h-1 w-full rounded-full" style={{ backgroundColor: p.inkMuted }} />
                  <span className="h-1 w-2/3 rounded-full" style={{ backgroundColor: p.inkMuted }} />
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-md p-1.5" style={{ backgroundColor: p.surface }}>
                <span className="h-4 w-4 rounded-full shrink-0" style={{ backgroundColor: p.primary, opacity: 0.28 }} />
                <div className="flex-1 flex flex-col gap-1">
                  <span className="h-1 w-full rounded-full" style={{ backgroundColor: p.inkMuted }} />
                  <span className="h-1 w-2/3 rounded-full" style={{ backgroundColor: p.inkMuted }} />
                </div>
              </div>
            </div>
          </>
        )}

        {theme === 'agency' && (
          <>
            <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-lg p-2.5" style={{ backgroundColor: p.surface }}>
              <div className="h-1.5 w-8 rounded-full" style={{ backgroundColor: p.primary }} />
              <div className="h-2.5 w-4/5 rounded-sm" style={{ backgroundColor: p.ink }} />
              <div className="h-1.5 w-3/5 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
              <div className="mt-1 flex gap-1.5">
                <span className="h-3.5 w-14 rounded-sm" style={{ backgroundColor: p.primary }} />
                <span className="h-3.5 w-10 rounded-sm border" style={{ borderColor: p.primary, opacity: 0.5 }} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-1 rounded-md p-1.5" style={{ backgroundColor: p.secondary }}>
                  <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: p.primary, opacity: 0.85 }} />
                  <span className="h-1 w-full rounded-full" style={{ backgroundColor: p.inkMuted }} />
                  <span className="h-1 w-2/3 rounded-full" style={{ backgroundColor: p.inkMuted }} />
                </div>
              ))}
            </div>
          </>
        )}

        {theme === 'restaurant' && (
          <>
            <div className="grid flex-1 grid-cols-12 items-center gap-2">
              <div className="col-span-7 flex flex-col gap-1.5">
                <div className="h-2.5 w-full rounded-sm" style={{ backgroundColor: p.ink }} />
                <div className="h-2 w-3/4 rounded-sm" style={{ backgroundColor: p.primary }} />
                <div className="h-1.5 w-4/5 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
                <div className="mt-1 h-4 w-16 rounded-full" style={{ backgroundColor: p.primary }} />
              </div>
              <div className="col-span-5 flex h-full items-center justify-center rounded-lg" style={{ backgroundColor: p.surface }}>
                <div className="h-12 w-12 rounded-full border-4" style={{ borderColor: p.secondary, backgroundColor: p.primary, opacity: 0.88 }} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-1 rounded-md p-1.5" style={{ backgroundColor: p.surface }}>
                  <span className="h-3 w-full rounded-sm" style={{ backgroundColor: p.secondary }} />
                  <span className="h-1 w-2/3 rounded-full" style={{ backgroundColor: p.primary, opacity: 0.7 }} />
                </div>
              ))}
            </div>
          </>
        )}

        {theme === 'personal' && (
          <>
            <div className="flex flex-1 flex-col items-center justify-center gap-1.5 text-center">
              <div className="h-9 w-9 rounded-full" style={{ backgroundColor: p.primary, opacity: 0.85 }} />
              <div className="mt-0.5 h-2.5 w-24 rounded-sm" style={{ backgroundColor: p.ink }} />
              <div className="h-1.5 w-32 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
              <div className="mt-1 flex gap-1.5">
                <span className="h-3.5 w-14 rounded-full" style={{ backgroundColor: p.primary }} />
                <span className="h-3.5 w-12 rounded-full" style={{ backgroundColor: p.secondary }} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-4 rounded-md" style={{ backgroundColor: p.surface }} />
              <div className="h-4 rounded-md" style={{ backgroundColor: p.surface }} />
              <div className="h-4 rounded-md" style={{ backgroundColor: p.surface }} />
            </div>
          </>
        )}

        {theme === 'coaching' && (
          <>
            <div className="grid flex-1 grid-cols-12 items-center gap-2 rounded-lg p-2" style={{ backgroundColor: p.surface }}>
              <div className="col-span-8 flex flex-col gap-1.5">
                <div className="h-2 w-10 rounded-full" style={{ backgroundColor: p.secondary }} />
                <div className="h-2.5 w-full rounded-sm" style={{ backgroundColor: p.ink }} />
                <div className="h-1.5 w-4/5 rounded-sm" style={{ backgroundColor: p.inkMuted }} />
                <div className="mt-1 h-4 w-16 rounded-md" style={{ backgroundColor: p.primary }} />
              </div>
              <div className="col-span-4 flex flex-col gap-1">
                <div className="h-5 rounded-md" style={{ backgroundColor: p.primary, opacity: 0.25 }} />
                <div className="h-5 rounded-md" style={{ backgroundColor: p.secondary, opacity: 0.7 }} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-6 rounded-md border" style={{ backgroundColor: '#FFFFFF', borderColor: i === 0 ? p.primary : 'rgba(21,128,61,0.18)' }} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
