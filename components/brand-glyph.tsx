// The aitoolslist brand mark: a four-point north-star / compass glyph.
// Reads as the "AI sparkle" motif fused with a compass star — navigating the
// AI landscape to the standout pick. Inherits colour via `currentColor`, so the
// parent tile's text colour (white on brand blue) drives the fill.
export function BrandGlyph({ className = "h-[60%] w-[60%]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1.5 L14.3 9.7 L22.5 12 L14.3 14.3 L12 22.5 L9.7 14.3 L1.5 12 L9.7 9.7 Z" />
    </svg>
  );
}
