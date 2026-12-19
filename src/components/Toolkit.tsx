import { useEffect, useRef, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GlassCard } from './ui/GlassCard';

gsap.registerPlugin(ScrollTrigger);

/**
 * Toolkit section ("The Toolkit.") showing ONLY the 3 real skill cards
 * with subtle 3D pointer tilt on hover and staggered GSAP scroll reveal.
 */
export function Toolkit() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { toolkit } = portfolioContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.toolkit-card', {
        y: prefersReducedMotion ? 0 : 28,
        opacity: 0,
        duration: prefersReducedMotion ? 0.35 : 0.65,
        stagger: prefersReducedMotion ? 0.04 : 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.toolkit-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform = '';
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-center overflow-x-clip bg-[#050505] py-24 sm:py-28"
    >
      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pb-12 sm:flex-row sm:items-end">
          <h2 className="font-display display-slant text-5xl sm:text-6xl lg:text-7xl leading-[0.88] uppercase">
            <span className="block text-white">{toolkit.headingPrefix}</span>
            <span className="block text-[#E11D1D] drop-shadow-[0_0_24px_rgba(225,29,29,0.35)]">
              {toolkit.headingAccent}
            </span>
          </h2>
          <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
            {toolkit.subtext}
          </p>
        </div>

        {/* 3 Toolkit Cards */}
        <div className="toolkit-grid grid grid-cols-1 gap-5 md:grid-cols-3">
          {toolkit.cards.map((card) => (
            <div
              key={card.title}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="toolkit-card transition-transform duration-200 will-change-transform"
            >
              <GlassCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="font-mono-label text-[11px] font-medium tracking-[0.2em] text-[#E11D1D]">
                    {card.index}
                  </span>
                  <h3 className="mt-4 text-xl sm:text-2xl font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {card.tech.map((tech, idx) => (
                    <span
                      key={`${tech}-${idx}`}
                      className="font-mono-label rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] uppercase tracking-wider text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
