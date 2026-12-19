import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Quote / Motto section ("Less talk. More BUILDS.")
 * Left giant condensed headline, right glowing red-orange card.
 */
export function Quote() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { quote } = portfolioContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.quote-reveal', {
        y: prefersReducedMotion ? 0 : 28,
        opacity: 0,
        duration: prefersReducedMotion ? 0.35 : 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="quote"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-center overflow-x-clip bg-[#050505] py-24 sm:py-28"
    >
      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="quote-reveal lg:col-span-6">
            <h2 className="font-display display-slant text-6xl sm:text-7xl xl:text-[84px] leading-[0.86] uppercase">
              <span className="block text-white">{quote.headingTop}</span>
              <span className="block text-[#E11D1D] drop-shadow-[0_0_28px_rgba(225,29,29,0.4)]">
                {quote.headingAccent}
              </span>
            </h2>
            <p className="mt-5 max-w-md text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
              {quote.subtext}
            </p>
          </div>

          {/* Right column: Glowing red-orange card */}
          <div className="quote-reveal lg:col-span-6 flex lg:justify-end">
            <div
              className="relative w-full max-w-[520px] rounded-3xl p-7 sm:p-10 text-[#120303] shadow-[0_0_90px_rgba(255,90,31,0.34),0_20px_60px_rgba(225,29,29,0.28)]"
              style={{
                background: 'linear-gradient(135deg, #FF5A1F 0%, #E11D1D 78%, #B91C1C 100%)',
              }}
            >
              <span className="font-mono-label text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#120303]/75">
                {quote.cardLabel}
              </span>

              <blockquote className="mt-4 font-display display-slant text-4xl sm:text-5xl leading-[0.95] tracking-tight text-[#120303] uppercase">
                {quote.motto}
              </blockquote>

              <p className="font-mono-label mt-7 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#120303]/70">
                {quote.cardFooter}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
