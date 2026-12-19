import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GlassCard } from './ui/GlassCard';

gsap.registerPlugin(ScrollTrigger);

/**
 * About section ("Background & Philosophy") with scroll-driven word reveal,
 * side metadata panel, and three value cards.
 */
export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { about } = portfolioContent;

  const tokenizedWords = useMemo(() => {
    const words = about.paragraph.split(' ');
    const lowerParagraph = about.paragraph.toLowerCase();
    const highlightedWordIndices = new Set<number>();

    // Map character ranges of highlightPhrases back to word indices
    const ranges: Array<[number, number]> = [];
    for (const phrase of about.highlightPhrases) {
      const idx = lowerParagraph.indexOf(phrase.toLowerCase());
      if (idx !== -1) {
        ranges.push([idx, idx + phrase.length]);
      }
    }

    let cursor = 0;
    return words.map((word, index) => {
      const start = cursor;
      const end = start + word.length;
      cursor = end + 1;
      const isHighlighted = ranges.some(([rStart, rEnd]) => start < rEnd && end > rStart);
      if (isHighlighted) highlightedWordIndices.add(index);
      return { word, isHighlighted, index };
    });
  }, [about.highlightPhrases, about.paragraph]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.from('.about-reveal-simple', {
          opacity: 0,
          duration: 0.45,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
          clearProps: 'opacity',
        });
        return;
      }

      // Word-by-word brighten on scroll
      gsap.fromTo(
        '.about-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-paragraph-trigger',
            start: 'top 78%',
            end: 'bottom 52%',
            scrub: 0.5,
          },
        },
      );

      // Side panel rows reveal
      gsap.from('.about-meta-row', {
        x: -20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-meta-panel',
          start: 'top 82%',
          once: true,
        },
      });

      // 3 value cards reveal one by one
      gsap.from('.about-value-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-values-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-center overflow-x-clip bg-[#050505] py-24 sm:py-28"
    >
      {/* Subtle ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-[10%] top-[25%] h-[360px] w-[420px] rounded-full opacity-35 blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(225,29,29,0.28) 0%, rgba(5,5,5,0) 72%)',
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Heading + Side Panel */}
          <div className="lg:col-span-4">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#E11D1D]">
              {about.eyebrow}
            </p>
            <h2 className="mt-3 font-display display-slant text-4xl sm:text-5xl leading-[0.92] text-white uppercase">
              {about.heading}
            </h2>

            <dl className="about-meta-panel about-reveal-simple mt-8 border-t border-white/10">
              {about.meta.map((row) => (
                <div
                  key={row.label}
                  className="about-meta-row flex items-baseline justify-between gap-4 border-b border-white/10 py-3.5"
                >
                  <dt className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    {row.label}
                  </dt>
                  <dd className="text-right text-xs sm:text-sm font-medium text-white">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: Word-reveal paragraph + 3 value cards */}
          <div className="lg:col-span-8">
            <p className="about-paragraph-trigger about-reveal-simple text-2xl sm:text-3xl lg:text-[34px] font-medium leading-[1.35] tracking-tight text-white">
              {tokenizedWords.map(({ word, isHighlighted, index }) => (
                <span key={index}>
                  <span
                    className={`about-word inline-block transition-colors ${
                      isHighlighted ? 'text-[#E11D1D] font-semibold' : 'text-white'
                    }`}
                  >
                    {word}
                  </span>
                  {index < tokenizedWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>

            <div className="about-values-grid mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
              {about.values.map((item, idx) => (
                <GlassCard key={item.title} className="about-value-card about-reveal-simple p-5">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#E11D1D]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2.5 text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
