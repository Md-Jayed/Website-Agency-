import type { MenuCategoryId } from '../restaurantData';

/**
 * Warm, appetizing CSS/SVG placeholder illustrations for Chular Swad.
 * Zero real food photos, real brands, or external assets.
 */

export function RestaurantHeroVisual() {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[2rem] border-2 border-[#C92A2A]/12"
      style={{
        background:
          'radial-gradient(circle at 35% 30%, #FFFDF9 0%, #FFE8D6 55%, #FBD1B7 100%)',
      }}
      aria-hidden="true"
    >
      {/* Decorative soft circles */}
      <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-[#C92A2A]/12" />
      <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[#EA580C]/14" />

      {/* Warm ceramic bowl illustration */}
      <div className="relative flex h-60 w-60 items-center justify-center rounded-full border-8 border-white bg-[#FFF8F1] shadow-[0_26px_48px_-22px_rgba(165,30,30,0.38)] sm:h-72 sm:w-72">
        <svg viewBox="0 0 220 220" className="h-44 w-44 sm:h-52 sm:w-52" fill="none">
          {/* Plate inner ring */}
          <circle cx="110" cy="110" r="92" fill="#FFF1E6" stroke="#F4C7A9" strokeWidth="4" />
          {/* Rice bed */}
          <circle cx="110" cy="112" r="66" fill="#FDE68A" />
          {/* Spiced curry / grilled chunks */}
          <circle cx="92" cy="100" r="18" fill="#C92A2A" />
          <circle cx="128" cy="102" r="16" fill="#DC2626" />
          <circle cx="110" cy="132" r="17" fill="#EA580C" />
          <circle cx="108" cy="86" r="11" fill="#F59E0B" />
          {/* Fresh green herb leaves */}
          <ellipse cx="82" cy="128" rx="12" ry="6" transform="rotate(-24 82 128)" fill="#16A34A" />
          <ellipse cx="140" cy="128" rx="12" ry="6" transform="rotate(28 140 128)" fill="#15803D" />
          <circle cx="110" cy="106" r="4" fill="#FEF9C3" />
          {/* Rising steam curls */}
          <path
            d="M84 44C80 34 88 28 84 18"
            stroke="#C92A2A"
            strokeOpacity="0.45"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M110 38C106 28 114 22 110 12"
            stroke="#C92A2A"
            strokeOpacity="0.6"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M136 44C132 34 140 28 136 18"
            stroke="#C92A2A"
            strokeOpacity="0.45"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function DishVisual({
  category,
  accent,
  bgTint,
}: {
  category: MenuCategoryId;
  accent: string;
  bgTint: string;
}) {
  return (
    <div
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-t-[1.5rem]"
      style={{
        background: `radial-gradient(circle at 30% 25%, #FFFFFF 0%, ${bgTint} 72%)`,
      }}
      aria-hidden="true"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/85 shadow-[0_12px_24px_-12px_rgba(43,24,16,0.22)]">
        {category === 'rice' && (
          <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
            <path d="M12 32C12 45 21 54 32 54C43 54 52 45 52 32H12Z" fill={accent} />
            <path d="M16 32C16 24 23 18 32 18C41 18 48 24 48 32H16Z" fill="#FEF3C7" stroke={accent} strokeWidth="2.5" />
            <circle cx="28" cy="26" r="2.5" fill={accent} />
            <circle cx="36" cy="25" r="2.5" fill="#16A34A" />
            <circle cx="32" cy="29" r="2" fill="#F59E0B" />
          </svg>
        )}

        {category === 'burgers' && (
          <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
            <path d="M12 29C12 18 21 12 32 12C43 12 52 18 52 29H12Z" fill="#F59E0B" />
            <rect x="10" y="31" width="44" height="5" rx="2.5" fill="#16A34A" />
            <rect x="11" y="36" width="42" height="7" rx="3" fill={accent} />
            <rect x="12" y="44" width="40" height="8" rx="4" fill="#D97706" />
            <circle cx="24" cy="21" r="1.8" fill="#FFF8F1" />
            <circle cx="32" cy="18" r="1.8" fill="#FFF8F1" />
            <circle cx="40" cy="21" r="1.8" fill="#FFF8F1" />
          </svg>
        )}

        {category === 'drinks' && (
          <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
            <path d="M36 10L33 20" stroke="#C92A2A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M18 20H46L42 52C41.7 54 40 55 38 55H26C24 55 22.3 54 22 52L18 20Z" fill={accent} fillOpacity="0.88" />
            <path d="M16 20H48" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <circle cx="29" cy="34" r="3" fill="#FFFFFF" fillOpacity="0.65" />
            <circle cx="36" cy="42" r="2.5" fill="#FFFFFF" fillOpacity="0.55" />
          </svg>
        )}

        {category === 'desserts' && (
          <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
            <path d="M14 48H50L46 28H18L14 48Z" fill="#FDE68A" stroke={accent} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M18 28C18 22 24 18 32 18C40 18 46 22 46 28H18Z" fill={accent} />
            <circle cx="32" cy="14" r="5" fill="#E11D48" />
            <rect x="10" y="48" width="44" height="5" rx="2.5" fill="#9A3412" />
          </svg>
        )}
      </div>
    </div>
  );
}
