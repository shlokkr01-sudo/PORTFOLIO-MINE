import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { portfolioContent, type ProjectItem } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

function isExternalUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

/**
 * Work section ("Things I've Shipped.") with interactive project rows,
 * hover preview image, and staggered GSAP scroll reveal.
 */
export function Work() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [noticeProject, setNoticeProject] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { work } = portfolioContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-row', {
        y: prefersReducedMotion ? 0 : 28,
        opacity: 0,
        duration: prefersReducedMotion ? 0.35 : 0.65,
        stagger: prefersReducedMotion ? 0.04 : 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.work-list',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleRowClick = (project: ProjectItem) => {
    if (isExternalUrl(project.link)) {
      window.open(project.link, '_blank', 'noopener,noreferrer');
      return;
    }
    setNoticeProject(project.name);
    window.setTimeout(() => {
      setNoticeProject((prev) => (prev === project.name ? null : prev));
    }, 2600);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-center overflow-x-clip bg-[#050505] py-24 sm:py-28"
    >
      {/* Subtle red spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute right-[8%] top-[15%] h-[380px] w-[520px] rounded-full opacity-35 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(225,29,29,0.34) 0%, rgba(5,5,5,0) 72%)',
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end">
          <h2 className="font-display display-slant text-5xl sm:text-6xl lg:text-7xl leading-[0.88] uppercase">
            <span className="block text-white">{work.headingPrefix}</span>
            <span className="block text-[#E11D1D] drop-shadow-[0_0_24px_rgba(225,29,29,0.35)]">
              {work.headingAccent}
            </span>
          </h2>
          <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
            {work.subtext}
          </p>
        </div>

        {/* Project Rows + Floating Desktop Preview */}
        <div className="work-list relative border-t border-white/10">
          {work.projects.map((project, idx) => {
            const hasUrl = isExternalUrl(project.link);
            return (
              <div
                key={`${project.name}-${idx}`}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setHoveredProject(project)}
                onMouseLeave={() => setHoveredProject(null)}
                onFocus={() => setHoveredProject(project)}
                onBlur={() => setHoveredProject(null)}
                onClick={() => handleRowClick(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleRowClick(project);
                  }
                }}
                aria-label={`${project.name} — ${hasUrl ? 'open project in new tab' : 'project link placeholder'}`}
                className="work-row group relative grid cursor-pointer grid-cols-1 items-center gap-5 border-b border-white/10 px-2 py-7 transition-colors duration-200 hover:border-[#E11D1D]/45 hover:bg-white/[0.025] sm:px-4 lg:grid-cols-12 lg:gap-6 lg:py-9"
              >
                {/* Name & index */}
                <div className="flex items-baseline gap-4 lg:col-span-5">
                  <span className="font-mono-label text-[11px] text-[#E11D1D]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display display-slant text-3xl sm:text-4xl lg:text-[44px] leading-none text-white uppercase transition-transform duration-200 group-hover:translate-x-1.5">
                    {project.name}
                  </h3>
                </div>

                {/* Description + Tech chips */}
                <div className="lg:col-span-4">
                  <p className="text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t, tIdx) => (
                      <span
                        key={`${t}-${tIdx}`}
                        className="font-mono-label rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metric, Year, Arrow */}
                <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                  <div className="text-left lg:text-right">
                    <div className="font-display display-slant text-2xl sm:text-3xl leading-none text-white">
                      {project.metric}
                    </div>
                    <div className="font-mono-label mt-1 text-[11px] uppercase tracking-widest text-[#A1A1AA]">
                      {project.year}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-200 group-hover:rotate-45 group-hover:border-[#E11D1D] group-hover:bg-[#E11D1D] group-hover:shadow-[0_0_20px_rgba(225,29,29,0.65)]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                {noticeProject === project.name && (
                  <p className="font-mono-label text-[11px] text-[#FF5A1F] lg:col-span-12">
                    Add your live or GitHub URL for {project.name} in src/data/content.ts
                  </p>
                )}
              </div>
            );
          })}

          {/* Hover Preview Card (desktop) */}
          {hoveredProject && hoveredProject.previewImage && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-16 z-20 hidden w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0c]/95 p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl xl:block"
            >
              <img
                src={hoveredProject.previewImage}
                alt=""
                loading="lazy"
                className="h-40 w-full rounded-xl object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
