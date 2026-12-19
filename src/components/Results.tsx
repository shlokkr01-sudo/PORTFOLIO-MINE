import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Results & Timeline section ("Fast hands. Real results.")
 * Animated counting stat on the left, staggered timeline items on the right.
 */
export function Results() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { results } = portfolioContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (numberRef.current) {
        if (prefersReducedMotion) {
          numberRef.current.textContent = `${results.bigStatNumber}${results.bigStatSuffix}`;
        } else {
          const counter = { value: 0 };
          gsap.to(counter, {
            value: results.bigStatNumber,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 74%',
              once: true,
            },
            onUpdate: () => {
              if (numberRef.current) {
                numberRef.current.textContent = `${Math.round(counter.value)}${results.bigStatSuffix}`;
              }
            },
          });
        }
      }

      gsap.from('.timeline-row', {
        x: prefersReducedMotion ? 0 : 24,
        opacity: 0,
        duration: prefersReducedMotion ? 0.35 : 0.55,
        stagger: prefersReducedMotion ? 0.04 : 0.11,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.timeline-list',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, results.bigStatNumber, results.bigStatSuffix]);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-center overflow-x-clip bg-[#050505] py-24 sm:py-28"
    >
      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Headline + Big Animated Counter + Caption */}
          <div className="lg:col-span-5">
            <h2 className="font-display display-slant text-5xl sm:text-6xl leading-[0.88] uppercase">
              <span className="block text-white">{results.headingLines[0]}</span>
              <span className="block text-[#E11D1D] drop-shadow-[0_0_24px_rgba(225,29,29,0.35)]">
                {results.headingLines[1]}
              </span>
            </h2>

            <div className="mt-8">
              <span
                ref={numberRef}
                className="font-display display-slant text-7xl sm:text-8xl lg:text-[112px] leading-none text-white drop-shadow-[0_0_32px_rgba(225,29,29,0.35)]"
              >
                {results.bigStatNumber}
                {results.bigStatSuffix}
              </span>
              <p className="mt-3 max-w-xs text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
                {results.caption}
              </p>
            </div>
          </div>

          {/* Right column: Timeline list */}
          <div className="timeline-list lg:col-span-7 border-t border-white/10">
            {results.timeline.map((item, idx) => (
              <div
                key={`${item.role}-${idx}`}
                className="timeline-row flex items-center justify-between gap-4 border-b border-white/10 py-5"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-white">{item.role}</h3>
                  <p className="font-mono-label mt-1 text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    {item.place}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  {item.isCurrent ? (
                    <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[#E11D1D]/50 bg-[#E11D1D]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#E11D1D] shadow-[0_0_18px_rgba(225,29,29,0.3)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E11D1D]" />
                      {item.year}
                    </span>
                  ) : (
                    <span className="font-display display-slant text-xl sm:text-2xl text-[#E11D1D]">
                      {item.year}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
