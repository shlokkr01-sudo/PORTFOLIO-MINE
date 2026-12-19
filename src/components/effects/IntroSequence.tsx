import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EFFECTS_SESSION_KEY,
  EFFECTS_TIMINGS,
  portfolioHeroBuildIds,
} from './buildTargets';
import { LiveCursors, type CursorTarget } from './LiveCursors';
import { WireframeBox, type MeasuredBox } from './WireframeBox';
import { portfolioContent } from '../../data/content';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface IntroSequenceProps {
  onHeroReady: () => void;
}

function getHeroElements(): Array<{ id: string; el: HTMLElement }> {
  const results: Array<{ id: string; el: HTMLElement }> = [];
  for (const id of portfolioHeroBuildIds) {
    const el = document.querySelector<HTMLElement>(`[data-build-id="${id}"]`);
    if (el) results.push({ id, el });
  }
  return results;
}

function setHeroMaterializeState(
  id: string,
  opacity: number,
  blurPx: number,
  scale: number,
) {
  const el = document.querySelector<HTMLElement>(`[data-build-id="${id}"]`);
  if (!el) return;
  el.style.opacity = String(opacity);
  el.style.filter = blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none';
  el.style.transform = Math.abs(scale - 1) > 0.002 ? `scale(${scale.toFixed(3)})` : '';
}

function resetAllHeroElements() {
  for (const id of portfolioHeroBuildIds) {
    const el = document.querySelector<HTMLElement>(`[data-build-id="${id}"]`);
    if (!el) continue;
    el.style.opacity = '';
    el.style.filter = '';
    el.style.transform = '';
    el.style.transition = '';
  }
}

/**
 * Multiplayer Builder Intro Sequence:
 * a) Glowing red "SP" circle + pulse on black screen
 * b) 6 (or 3 on mobile) cursors fly in from edges into an orbiting ring
 * c) Ring breaks apart -> cursors drag out frosted-glass WireframeBoxes on Hero elements
 * d) Real Hero elements blur-in inside the boxes, then boxes + blue tags fade out
 * e) Cursors continue gently floating around the finished Hero
 */
export function IntroSequence({ onHeroReady }: IntroSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const [skipIntro, setSkipIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return window.sessionStorage.getItem(EFFECTS_SESSION_KEY) === '1';
  });

  const [introFinished, setIntroFinished] = useState<boolean>(skipIntro);
  const [backdropOpacity, setBackdropOpacity] = useState<number>(skipIntro ? 0 : 1);
  const [centerBadgeState, setCenterBadgeState] = useState<{
    opacity: number;
    scale: number;
  }>({ opacity: skipIntro ? 0 : 1, scale: 1 });
  const [boxes, setBoxes] = useState<MeasuredBox[]>([]);
  const [scriptedTargets, setScriptedTargets] = useState<CursorTarget[] | null>(
    skipIntro ? null : [],
  );

  const cancelledRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (cancelledRef.current) return;
    cancelledRef.current = true;
    try {
      window.sessionStorage.setItem(EFFECTS_SESSION_KEY, '1');
    } catch {
      // Ignore storage failures in private browsing
    }
    resetAllHeroElements();
    setBoxes([]);
    setBackdropOpacity(0);
    setCenterBadgeState({ opacity: 0, scale: 0.7 });
    setScriptedTargets(null);
    setIntroFinished(true);
    onHeroReady();
  }, [onHeroReady]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Re-measure active wireframe boxes if window resizes mid-intro
  useEffect(() => {
    if (introFinished) return;
    const handleResize = () => {
      const items = getHeroElements();
      setBoxes((prev) =>
        prev.map((b) => {
          const match = items.find((item) => item.id === b.id);
          if (!match) return b;
          const rect = match.el.getBoundingClientRect();
          return {
            ...b,
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          };
        }),
      );
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [introFinished]);

  useEffect(() => {
    if (skipIntro || prefersReducedMotion) {
      resetAllHeroElements();
      setIntroFinished(true);
      onHeroReady();
      return;
    }

    cancelledRef.current = false;
    const mobile = window.innerWidth < 768;
    const t = mobile ? EFFECTS_TIMINGS.mobile : EFFECTS_TIMINGS.desktop;
    const cursorCount = t.cursorCount;

    // Hide hero elements initially while keeping them in the DOM for measurement
    for (const id of portfolioHeroBuildIds) {
      setHeroMaterializeState(id, 0, mobile ? 6 : 20, 0.96);
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cx = vw * 0.5;
    const cy = vh * 0.5;
    const ringRadius = mobile ? 76 : 108;

    // Starting edge positions outside/at viewport edges
    const edgeStarts = Array.from({ length: cursorCount }, (_, i) => {
      const angle = (i / cursorCount) * Math.PI * 2 + 0.35;
      const dist = Math.max(vw, vh) * 0.68;
      return {
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
      };
    });

    const tFlyEnd = t.pulsePhaseSec + t.flyInSec;
    const tOrbitEnd = tFlyEnd + t.orbitSec;
    const tDrawEnd = tOrbitEnd + t.wireframeDrawSec;
    const heroTargets = getHeroElements();
    const totalMaterializeSec =
      Math.max(0, heroTargets.length - 1) * t.materializeStaggerSec +
      t.materializeDurationSec;
    const tMaterializeEnd = tDrawEnd + totalMaterializeSec;
    const tTotalEnd = tMaterializeEnd + t.boxFadeOutSec;

    let rafId = 0;
    const startMs = performance.now();

    const frame = (now: number) => {
      if (cancelledRef.current) return;
      const elapsed = (now - startMs) / 1000;

      // Phase A & B: Center SP circle + Fly-in + Orbit ring
      if (elapsed <= tOrbitEnd) {
        setBackdropOpacity(1);
        const pulseScale =
          elapsed < t.pulsePhaseSec
            ? 0.88 + 0.12 * Math.sin((elapsed / t.pulsePhaseSec) * Math.PI * 0.5)
            : 1;
        setCenterBadgeState({ opacity: 1, scale: pulseScale });

        const flyProgress =
          elapsed < t.pulsePhaseSec
            ? 0
            : Math.min(1, (elapsed - t.pulsePhaseSec) / t.flyInSec);
        const easedFly = 1 - Math.pow(1 - flyProgress, 3);
        const orbitAngle =
          elapsed > tFlyEnd ? ((elapsed - tFlyEnd) / t.orbitSec) * Math.PI * 1.6 : 0;

        const targets: CursorTarget[] = Array.from({ length: cursorCount }, (_, i) => {
          const baseAngle = (i / cursorCount) * Math.PI * 2 + orbitAngle;
          const ringX = cx + Math.cos(baseAngle) * ringRadius;
          const ringY = cy + Math.sin(baseAngle) * ringRadius;
          const start = edgeStarts[i];
          return {
            x: start.x + (ringX - start.x) * easedFly,
            y: start.y + (ringY - start.y) * easedFly,
            visible: elapsed >= t.pulsePhaseSec * 0.4,
          };
        });
        setScriptedTargets(targets);
      }
      // Phase C, D, E: Break ring -> Drag frosted boxes -> Materialize hero elements -> Fade boxes
      else if (elapsed <= tTotalEnd) {
        // Fade out black screen + center SP badge smoothly
        const fadeOutBackdrop = Math.max(0, 1 - (elapsed - tOrbitEnd) / 0.55);
        setBackdropOpacity(fadeOutBackdrop);
        setCenterBadgeState({
          opacity: fadeOutBackdrop,
          scale: 1 - (1 - fadeOutBackdrop) * 0.35,
        });

        const drawProgress = Math.min(1, (elapsed - tOrbitEnd) / t.wireframeDrawSec);
        const easedDraw = 1 - Math.pow(1 - drawProgress, 3);

        const boxFadeProgress =
          elapsed > tMaterializeEnd
            ? Math.min(1, (elapsed - tMaterializeEnd) / t.boxFadeOutSec)
            : 0;

        const currentItems = getHeroElements();
        const nextBoxes: MeasuredBox[] = currentItems.map((item, idx) => {
          const rect = item.el.getBoundingClientRect();
          // Staggered materialize inside each box
          const matStart = tDrawEnd + idx * t.materializeStaggerSec;
          const matRaw =
            elapsed <= matStart
              ? 0
              : Math.min(1, (elapsed - matStart) / t.materializeDurationSec);
          const easedMat = 1 - Math.pow(1 - matRaw, 3);

          const maxBlur = mobile ? 5 : 20;
          setHeroMaterializeState(
            item.id,
            easedMat,
            maxBlur * (1 - easedMat),
            0.96 + 0.04 * easedMat,
          );

          return {
            id: item.id,
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            cursorIndex: idx % cursorCount,
            drawProgress: easedDraw,
            opacity: 1 - boxFadeProgress,
          };
        });
        setBoxes(nextBoxes);

        // Position cursors at the active dragging corners of their assigned boxes
        const nextCursorTargets: CursorTarget[] = Array.from(
          { length: cursorCount },
          (_, cIdx) => {
            const assigned =
              nextBoxes[cIdx % Math.max(1, nextBoxes.length)] ?? nextBoxes[0];
            if (!assigned) return { x: cx, y: cy, visible: true };
            return {
              x: assigned.left + assigned.width * easedDraw - 4,
              y: assigned.top + assigned.height * easedDraw - 4,
              visible: true,
            };
          },
        );
        setScriptedTargets(nextCursorTargets);
      } else {
        finishIntro();
        return;
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [finishIntro, onHeroReady, prefersReducedMotion, skipIntro]);

  const handleSkipClick = () => {
    setSkipIntro(true);
    finishIntro();
  };

  if (prefersReducedMotion) return null;

  const activeCount = isMobile
    ? EFFECTS_TIMINGS.mobile.cursorCount
    : EFFECTS_TIMINGS.desktop.cursorCount;

  return (
    <>
      {/* Black intro backdrop + pulsing red SP badge (never blocks pointer/scroll after fade) */}
      {!introFinished && backdropOpacity > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[42] flex items-center justify-center bg-[#050505]"
          style={{ opacity: backdropOpacity }}
        >
          <div
            className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#E11D1D] shadow-[0_0_65px_rgba(225,29,29,0.85)]"
            style={{
              opacity: centerBadgeState.opacity,
              transform: `scale(${centerBadgeState.scale})`,
            }}
          >
            <span className="pointer-events-none absolute -inset-4 animate-ping rounded-full bg-[#E11D1D]/25" />
            <span className="font-display text-2xl tracking-wider text-white">
              {portfolioContent.brand.initials}
            </span>
          </div>
        </div>
      )}

      {/* Frosted-glass wireframe boxes with blue size pills & corner handles */}
      {!introFinished &&
        boxes.map((box) => (
          <WireframeBox key={box.id} box={box} isMobile={isMobile} />
        ))}

      {/* Skip intro button (bottom right) */}
      {!introFinished && (
        <button
          type="button"
          onClick={handleSkipClick}
          className="font-mono-label fixed bottom-6 right-6 z-[49] rounded-full border border-white/20 bg-[#0d0d0f]/85 px-4 py-1.5 text-[11px] uppercase tracking-widest text-white/80 backdrop-blur-md transition hover:border-[#E11D1D] hover:text-white"
        >
          Skip intro
        </button>
      )}

      {/* Always-live multiplayer cursors layer */}
      <LiveCursors
        scriptedTargets={scriptedTargets}
        activeCount={activeCount}
        ambientEnabled={introFinished}
      />
    </>
  );
}
