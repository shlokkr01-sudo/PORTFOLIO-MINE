import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioContent, type NavItem } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SECTION_TO_NAV: Record<string, NavItem['id']> = {
  home: 'home',
  about: 'about',
  work: 'work',
  results: 'work',
  quote: 'work',
  skills: 'skills',
  contact: 'contact',
};

/**
 * Floating pill navigation bar centered at the top of the viewport.
 * Smooth-scrolls with nav offset and tracks active section via IntersectionObserver.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState<NavItem['id']>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const trackedIds = Object.keys(SECTION_TO_NAV);
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const mapped = SECTION_TO_NAV[visible[0].target.id];
          if (mapped) setActiveId(mapped);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.05, 0.2, 0.45] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: NavItem['id']) => {
    setActiveId(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;

    const navOffset = id === 'home' ? 0 : 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeLabel =
    portfolioContent.nav.find((item) => item.id === activeId)?.label ?? 'Home';

  return (
    <header className="fixed inset-x-0 top-4 sm:top-5 z-40 flex flex-col items-center px-4 pointer-events-none">
      {/* Desktop / Tablet floating pill */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto hidden md:flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d0d0f]/80 p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="Back to top"
          className="mr-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#E11D1D] text-[10px] font-bold tracking-tight text-white shadow-[0_0_16px_rgba(225,29,29,0.7)] transition-transform hover:scale-105"
        >
          {portfolioContent.brand.initials}
        </a>

        {portfolioContent.nav.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-all duration-200 ${
                isActive
                  ? 'bg-white text-[#050505] font-semibold shadow-sm'
                  : 'text-white/75 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Mobile compact pill */}
      <div className="pointer-events-auto flex w-full max-w-[340px] flex-col items-center md:hidden">
        <div className="flex w-full items-center justify-between rounded-full border border-white/12 bg-[#0d0d0f]/85 px-2.5 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-label="Back to top"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E11D1D] text-[10px] font-bold text-white shadow-[0_0_12px_rgba(225,29,29,0.7)]"
          >
            {portfolioContent.brand.initials}
          </a>

          <span className="font-mono-label text-[11px] uppercase tracking-widest text-white/90">
            {activeLabel}
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 flex w-full flex-col gap-1 rounded-2xl border border-white/12 bg-[#0d0d0f]/95 p-2 shadow-2xl backdrop-blur-xl"
          >
            {portfolioContent.nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-xl px-3.5 py-2 text-center text-xs font-medium transition ${
                    isActive
                      ? 'bg-white text-[#050505] font-semibold'
                      : 'text-white/75 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
