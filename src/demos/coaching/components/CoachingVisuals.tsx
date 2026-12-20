/**
 * Friendly green & warm yellow CSS/SVG academic visuals for Alo Pathshala.
 * Zero real photos, real brands, or external assets.
 */

export function CoachingHeroVisual() {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[2rem] border border-[#1B5E3C]/15"
      style={{
        background:
          'radial-gradient(circle at 28% 24%, #FFFBEB 0%, #EEF6F0 58%, #D8ECDF 100%)',
      }}
      aria-hidden="true"
    >
      {/* Decorative warm yellow & soft green accents */}
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#F5B700]/22" />
      <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-[#1B5E3C]/12" />

      {/* Clean notebook & graduation cap centerpiece */}
      <div className="relative flex w-[76%] max-w-[330px] flex-col gap-4 rounded-3xl border border-[#1B5E3C]/12 bg-white p-7 shadow-[0_24px_48px_-24px_rgba(27,94,60,0.3)]">
        <div className="flex items-center justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1B5E3C] text-[#F5B700]">
            <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
              <path d="M24 8L4 18L24 28L44 18L24 8Z" fill="currentColor" />
              <path d="M12 22V32C12 35.5 17.5 38.5 24 38.5C30.5 38.5 36 35.5 36 32V22" stroke="white" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <span className="h-3 w-16 rounded-full bg-[#F5B700]" />
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="h-3 w-4/5 rounded-full bg-[#14261C]/80" />
          <div className="h-2.5 w-3/5 rounded-full bg-[#1B5E3C]/35" />
          <div className="h-2.5 w-2/3 rounded-full bg-[#1B5E3C]/20" />
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-11 rounded-xl bg-[#EEF6F0]" />
          <div className="h-11 rounded-xl bg-[#FFF7D6]" />
          <div className="h-11 rounded-xl bg-[#EEF6F0]" />
        </div>
      </div>
    </div>
  );
}

export function TeacherAvatar({
  initials,
  tint,
}: {
  initials: string;
  tint: string;
}) {
  return (
    <div
      className="relative flex aspect-[4/3] w-full items-center justify-center border-b border-[#1B5E3C]/10"
      style={{
        background: `radial-gradient(circle at 30% 25%, #FFFDF5 0%, #EEF6F0 65%, ${tint}22 100%)`,
      }}
      aria-hidden="true"
    >
      <div
        className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[#FFF7D6] text-2xl font-bold text-white shadow-[0_14px_28px_-14px_rgba(27,94,60,0.45)]"
        style={{ backgroundColor: tint }}
      >
        {initials}
      </div>
    </div>
  );
}
