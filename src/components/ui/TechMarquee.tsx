interface TechMarqueeProps {
  items: readonly string[];
}

/**
 * Infinite horizontal tech stack ticker strip placed directly below the hero.
 */
export function TechMarquee({ items }: TechMarqueeProps) {
  const renderItems = (prefix: string) =>
    items.map((item, idx) => (
      <span key={`${prefix}-${idx}`} className="inline-flex items-center gap-6 sm:gap-8">
        <span className="font-display display-slant text-xl sm:text-2xl md:text-[26px] tracking-wide text-white/95 uppercase">
          {item}
        </span>
        <span
          aria-hidden="true"
          className="text-[#E11D1D] text-sm sm:text-base font-bold select-none drop-shadow-[0_0_8px_rgba(225,29,29,0.75)]"
        >
          •
        </span>
      </span>
    ));

  return (
    <div
      className="marquee-container relative z-20 w-full overflow-hidden border-y border-white/10 bg-[#050505]/95 py-3.5 sm:py-4"
      aria-label="Technologies ticker"
    >
      {/* Subtle top red hairline glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E11D1D]/60 to-transparent"
      />
      <div className="marquee-track items-center gap-6 sm:gap-8 px-4">
        <div className="flex items-center gap-6 sm:gap-8">{renderItems('a')}</div>
        <div className="flex items-center gap-6 sm:gap-8" aria-hidden="true">
          {renderItems('b')}
        </div>
        <div className="flex items-center gap-6 sm:gap-8" aria-hidden="true">
          {renderItems('c')}
        </div>
      </div>
    </div>
  );
}
