import { useEffect, useRef, useState } from 'react';
import {
  CURSORS_CONFIG,
  EFFECTS_TIMINGS,
  STATUS_LABELS,
} from '../../data/effectsConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export interface CursorTarget {
  x: number;
  y: number;
  visible?: boolean;
}

interface LiveCursorsProps {
  /** Optional externally driven positions (e.g. during IntroSequence). */
  scriptedTargets?: CursorTarget[] | null;
  /** Number of active cursors (6 desktop, 3 mobile). */
  activeCount: number;
  /** Whether cursors should gently float around the viewport when idle. */
  ambientEnabled: boolean;
}

interface CursorRuntime {
  x: number;
  y: number;
  vx: number;
  vy: number;
  anchorX: number;
  anchorY: number;
  targetX: number;
  targetY: number;
  phaseOffset: number;
  pauseUntil: number;
  visible: boolean;
}

/**
 * Renders decorative multiplayer SVG arrow cursors with glowing colored name + status pills.
 * Animates smoothly via transform3d with organic curves and subtle wobble.
 */
export function LiveCursors({
  scriptedTargets,
  activeCount,
  ambientEnabled,
}: LiveCursorsProps) {
  const prefersReducedMotion = useReducedMotion();
  const cursorElsRef = useRef<Array<HTMLDivElement | null>>([]);
  const scriptedRef = useRef<CursorTarget[] | null | undefined>(scriptedTargets);
  const ambientRef = useRef<boolean>(ambientEnabled);
  const [statusTick, setStatusTick] = useState(0);

  scriptedRef.current = scriptedTargets;
  ambientRef.current = ambientEnabled;

  // Cycle status labels every ~2.6s
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setStatusTick((prev) => prev + 1);
    }, EFFECTS_TIMINGS.statusCycleMs);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  // Smooth organic animation loop using transform3d only
  useEffect(() => {
    if (prefersReducedMotion) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    const runtimes: CursorRuntime[] = CURSORS_CONFIG.map((_, idx) => {
      const angle = (idx / CURSORS_CONFIG.length) * Math.PI * 2;
      const startX = w * 0.5 + Math.cos(angle) * (w * 0.28);
      const startY = h * 0.5 + Math.sin(angle) * (h * 0.24);
      return {
        x: startX,
        y: startY,
        vx: 0,
        vy: 0,
        anchorX: startX,
        anchorY: startY,
        targetX: startX,
        targetY: startY,
        phaseOffset: idx * 1.37,
        pauseUntil: 0,
        visible: true,
      };
    });

    const pickNewTarget = (rt: CursorRuntime, idx: number, now: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padX = Math.min(80, vw * 0.1);
      const padY = Math.min(90, vh * 0.12);
      // Bias slightly toward pleasant perimeter/content zones
      const bandX = padX + Math.random() * Math.max(100, vw - padX * 2);
      const bandY = padY + Math.random() * Math.max(120, vh - padY * 2);
      rt.targetX = bandX;
      rt.targetY = bandY;
      rt.pauseUntil = now + 2400 + idx * 350 + Math.random() * 2200;
    };

    let rafId = 0;

    const tick = (now: number) => {
      const scripted = scriptedRef.current;
      const tSec = now * 0.001;

      for (let i = 0; i < activeCount; i++) {
        const el = cursorElsRef.current[i];
        const rt = runtimes[i];
        if (!el || !rt) continue;

        if (scripted && scripted[i]) {
          const target = scripted[i];
          rt.visible = target.visible !== false;
          // Smooth spring-like lerp toward scripted intro/build target + micro organic wobble
          const wobbleX = Math.sin(tSec * 2.4 + rt.phaseOffset) * 2.5;
          const wobbleY = Math.cos(tSec * 2.1 + rt.phaseOffset) * 2.5;
          rt.x += (target.x + wobbleX - rt.x) * 0.22;
          rt.y += (target.y + wobbleY - rt.y) * 0.22;
        } else if (ambientRef.current) {
          rt.visible = true;
          if (now > rt.pauseUntil) {
            pickNewTarget(rt, i, now);
          }
          // Gentle curved drift toward target with sinusoidal perpendicular sway
          const dx = rt.targetX - rt.x;
          const dy = rt.targetY - rt.y;
          const swayX = Math.sin(tSec * 1.15 + rt.phaseOffset) * 14;
          const swayY = Math.cos(tSec * 0.95 + rt.phaseOffset) * 12;
          rt.vx = rt.vx * 0.92 + (dx + swayX) * 0.0045;
          rt.vy = rt.vy * 0.92 + (dy + swayY) * 0.0045;
          rt.x += rt.vx;
          rt.y += rt.vy;
        } else {
          rt.visible = false;
        }

        el.style.opacity = rt.visible ? '1' : '0';
        el.style.transform = `translate3d(${rt.x.toFixed(1)}px, ${rt.y.toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeCount, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[48] overflow-hidden"
    >
      {CURSORS_CONFIG.slice(0, activeCount).map((cursor, idx) => {
        const status =
          STATUS_LABELS[(idx + statusTick) % STATUS_LABELS.length];

        return (
          <div
            key={cursor.id}
            ref={(node) => {
              cursorElsRef.current[idx] = node;
            }}
            className="absolute left-0 top-0 opacity-0 transition-opacity duration-300"
            style={{
              filter: `drop-shadow(0 0 10px ${cursor.glow})`,
            }}
          >
            {/* Arrow SVG cursor */}
            <svg
              width="20"
              height="22"
              viewBox="0 0 20 22"
              fill="none"
              className="block"
            >
              <path
                d="M2.2 1.8L17.4 9.5L10.3 11.9L7.4 19.2L2.2 1.8Z"
                fill={cursor.color}
                stroke="#050505"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>

            {/* Name + cycling status pill */}
            <div className="ml-3.5 -mt-1 flex items-center gap-1 whitespace-nowrap">
              <span
                className="rounded-full px-2 py-0.5 text-[10px] font-semibold leading-tight text-[#050505] shadow-md"
                style={{ backgroundColor: cursor.color }}
              >
                {cursor.name}
              </span>
              <span className="font-mono-label rounded-full border border-white/15 bg-[#0b0b0d]/90 px-1.5 py-0.5 text-[9px] leading-tight text-white/85 backdrop-blur-sm">
                {status}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
