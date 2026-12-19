import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GlassCard } from './ui/GlassCard';
import { TechMarquee } from './ui/TechMarquee';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  introDone: boolean;
}

/**
 * Cinematic Hero section with giant PORTFOLIO backdrop, centered transparent portrait,
 * left identity/CTAs, right "Currently" + stat cards, perspective grid floor,
 * and infinite tech stack marquee below.
 */
export function Hero({ introDone }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropWordRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!introDone || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Scroll-driven subtle parallax on PORTFOLIO text and portrait (explicit fromTo so opacity never locks at 0)
      if (backdropWordRef.current && sectionRef.current) {
        gsap.fromTo(
          backdropWordRef.current,
          { yPercent: 0, opacity: 1 },
          {
            yPercent: 20,
            opacity: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (portraitRef.current && sectionRef.current) {
        gsap.fromTo(
          portraitRef.current,
          { yPercent: 0, opacity: 1 },
          {
            yPercent: 8,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introDone, prefersReducedMotion]);

  const { hero } = portfolioContent;

  const scrollToHash = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (!target) return;
    const navOffset = id === 'home' ? 0 : 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#050505]"
    >
      {/* Ambient cinematic radial red & orange-red lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[8%] h-[560px] w-[960px] -translate-x-1/2 rounded-full opacity-85 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(225,29,29,0.52) 0%, rgba(255,90,31,0.22) 40%, rgba(5,5,5,0) 74%)',
          }}
        />
        <div
          className="absolute inset-y-0 left-0 w-[2px] opacity-40"
          style={{
            background:
              'linear-gradient(180deg, transparent 5%, rgba(225,29,29,0.65) 50%, transparent 95%)',
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-[2px] opacity-40"
          style={{
            background:
              'linear-gradient(180deg, transparent 5%, rgba(225,29,29,0.65) 50%, transparent 95%)',
          }}
        />
      </div>

      {/* Main Hero Canvas */}
      <div className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-end px-5 pt-24 pb-10 sm:px-8 lg:px-12 lg:pt-20 lg:pb-12">
        {/* Giant "PORTFOLIO" Backdrop Word */}
        <div
          ref={backdropWordRef}
          data-build-id="hero-backdrop"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[14%] sm:top-[11%] lg:top-[10.5%] z-0 flex justify-center select-none"
        >
          <span className="font-display display-slant hero-backdrop-word text-[21vw] sm:text-[18.5vw] lg:text-[17vw] xl:text-[236px] leading-[0.84] tracking-tight uppercase whitespace-nowrap">
            {hero.backdropWord}
          </span>
        </div>

        {/* Perspective Red Grid Floor */}
        <div
          aria-hidden="true"
          className="perspective-grid-wrapper absolute inset-x-0 bottom-0 z-0 h-[250px] sm:h-[290px]"
        >
          <div className="perspective-grid-plane" />
        </div>

        {/* Full-width subtle bottom fade so grid and portrait blend seamlessly into marquee */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-16 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent"
        />

        {/* Centered Transparent Portrait */}
        <div
          ref={portraitRef}
          data-build-id="hero-portrait"
          className="relative z-10 mx-auto mt-8 mb-3 flex w-full max-w-[290px] justify-center sm:max-w-[350px] lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[-18px] lg:my-0 lg:max-w-none"
        >
          <div className="relative flex items-end justify-center">
            <div
              aria-hidden="true"
              className="absolute bottom-6 h-9 w-56 rounded-full bg-[#E11D1D]/40 blur-2xl"
            />
            <img
              src={hero.photo.src}
              alt={hero.photo.alt}
              className="hero-portrait-mask relative z-10 h-[360px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.88)] sm:h-[450px] lg:h-[90vh] lg:max-h-[820px]"
            />
          </div>
        </div>

        {/* 3-zone Foreground Content Grid */}
        <div className="relative z-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN */}
          <div className="flex flex-col items-start lg:col-span-4 lg:pb-4">
            <div data-build-id="hero-identity" className="w-full">
              <p className="font-script mb-1 text-lg sm:text-xl text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                {hero.greeting}
              </p>

              <h1 className="font-display display-slant text-5xl sm:text-6xl xl:text-[68px] leading-[0.88] tracking-tight text-white uppercase drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]">
                {hero.nameLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <div className="mt-3 font-display display-slant text-sm sm:text-base tracking-wide text-[#E11D1D] uppercase leading-tight drop-shadow-[0_0_12px_rgba(225,29,29,0.35)]">
                {hero.roleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>

              <p className="mt-3.5 max-w-[370px] text-xs sm:text-[13px] leading-relaxed text-[#A1A1AA]">
                {hero.bio}
              </p>
            </div>

            <div data-build-id="hero-actions" className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href={hero.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(hero.primaryCta.href);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#E11D1D] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_26px_rgba(225,29,29,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f12727] hover:shadow-[0_0_34px_rgba(225,29,29,0.78)]"
              >
                {hero.primaryCta.label}
              </a>

              <a
                href={hero.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHash(hero.secondaryCta.href);
                }}
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/90 transition hover:text-white"
              >
                <span className="border-b border-transparent pb-0.5 transition group-hover:border-[#E11D1D]">
                  {hero.secondaryCta.label}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E11D1D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-3 lg:col-span-4 lg:pb-4">
            <div data-build-id="hero-currently">
              <GlassCard className="p-4 sm:p-5">
                <div className="mb-2.5 flex items-center justify-between gap-3">
                  <span className="font-mono-label inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E11D1D] shadow-[0_0_8px_#E11D1D]" />
                    {hero.currently.eyebrow}
                  </span>
                  <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    {hero.currently.location}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] font-semibold leading-snug text-white">
                  {hero.currently.title}
                </p>
              </GlassCard>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {hero.stats.map((stat, idx) => (
                <div key={stat.label} data-build-id={`hero-stat-${idx}`}>
                  <GlassCard className="h-full p-3 sm:p-3.5">
                    <div className="font-display display-slant text-xl sm:text-2xl leading-none text-white">
                      {stat.value}
                    </div>
                    <div className="mt-1.5 text-[10px] sm:text-[11px] leading-tight text-[#A1A1AA]">
                      {stat.label}
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Tech Marquee directly below Hero */}
      <TechMarquee items={hero.techTicker} />
    </section>
  );
}
