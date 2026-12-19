import { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'results', label: 'Results' },
  { id: 'quote', label: 'Philosophy' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Top thin red scroll progress bar + right-edge clickable vertical dot indicator.
 */
export function ScrollChrome() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('home');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.05, 0.2, 0.45] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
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
    <>
      {/* Top thin red scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#E11D1D] via-[#FF5A1F] to-[#E11D1D] shadow-[0_0_10px_rgba(225,29,29,0.85)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Right-edge vertical section dot indicator */}
      <aside
        aria-label="Section progress indicator"
        className="fixed right-3 sm:right-5 top-1/2 z-40 hidden sm:flex -translate-y-1/2 flex-col items-end gap-2.5"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              aria-label={`Scroll to ${sec.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
            >
              <span
                className={`font-mono-label text-[10px] uppercase tracking-widest transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 text-[#E11D1D]'
                    : 'opacity-0 translate-x-1 text-white/70 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-[#E11D1D] shadow-[0_0_10px_rgba(225,29,29,0.9)]'
                    : 'h-1.5 w-1.5 bg-white/30 group-hover:bg-white/75'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
