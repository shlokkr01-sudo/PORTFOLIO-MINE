export interface MeasuredBox {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
  cursorIndex: number;
  /** Progress from 0 to 1 for drag-out drawing animation */
  drawProgress: number;
  /** Opacity from 0 to 1 for box fade-out after content materializes */
  opacity: number;
}

interface WireframeBoxProps {
  box: MeasuredBox;
  isMobile: boolean;
}

/**
 * Frosted-glass wireframe selection box with Figma-style blue corner handles
 * and a bottom dimension tag ("640 × 120") measured from real DOM elements.
 */
export function WireframeBox({ box, isMobile }: WireframeBoxProps) {
  if (box.opacity <= 0.01 || box.width <= 0 || box.height <= 0) return null;

  const currentWidth = Math.max(12, box.width * box.drawProgress);
  const currentHeight = Math.max(12, box.height * box.drawProgress);
  const displayW = Math.round(box.width);
  const displayH = Math.round(box.height);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-[44] rounded-xl border border-white/25 bg-white/[0.055]"
      style={{
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${currentWidth}px`,
        height: `${currentHeight}px`,
        opacity: box.opacity,
        backdropFilter: isMobile ? 'none' : 'blur(10px)',
        WebkitBackdropFilter: isMobile ? 'none' : 'blur(10px)',
        boxShadow: 'inset 0 0 0 1px rgba(59, 130, 246, 0.35), 0 8px 32px rgba(0, 0, 0, 0.35)',
      }}
    >
      {/* Blue selection outline */}
      <div className="absolute inset-0 rounded-xl border border-[#3B82F6]/70" />

      {/* 4 Tiny blue corner handles */}
      <span className="absolute -left-1 -top-1 h-2 w-2 rounded-[2px] border border-white bg-[#3B82F6]" />
      <span className="absolute -right-1 -top-1 h-2 w-2 rounded-[2px] border border-white bg-[#3B82F6]" />
      <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-[2px] border border-white bg-[#3B82F6]" />
      <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[2px] border border-white bg-[#3B82F6]" />

      {/* Bottom blue dimension pill */}
      {box.drawProgress > 0.45 && (
        <div className="font-mono-label absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#2563EB] px-1.5 py-0.5 text-[10px] font-medium leading-none tracking-tight text-white shadow-[0_2px_10px_rgba(37,99,235,0.65)]">
          {displayW} × {displayH}
        </div>
      )}
    </div>
  );
}
