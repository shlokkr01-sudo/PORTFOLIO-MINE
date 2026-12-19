import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolioContent } from '../data/content';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ParticleSphere } from './ParticleSphere';

gsap.registerPlugin(ScrollTrigger);

function isExternalUrl(value: string): boolean {
  return /^https?:\/\//i.test(value.trim());
}

/**
 * Contact & Footer section ("Let's build something bold.")
 * Left: headline, copy-to-clipboard email button, social links.
 * Right: Three.js glowing particle sphere.
 * Bottom: giant outlined name footer.
 */
export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { contact, brand } = portfolioContent;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="snap-section relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#050505] pt-24 pb-8 sm:pt-28"
    >
      {/* Ambient bottom red glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute bottom-[12%] left-1/2 h-[380px] w-[780px] -translate-x-1/2 rounded-full opacity-45 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(225,29,29,0.4) 0%, rgba(5,5,5,0) 72%)',
          }}
        />
      </div>

      {/* Main Contact Grid */}
      <div className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <div className="contact-reveal lg:col-span-7">
            <h2 className="font-display display-slant text-5xl sm:text-6xl xl:text-[78px] leading-[0.86] uppercase">
              <span className="block text-white">{contact.headingPrefix}</span>
              <span className="block text-[#E11D1D] drop-shadow-[0_0_26px_rgba(225,29,29,0.4)]">
                {contact.headingAccent}
              </span>
            </h2>

            <p className="mt-5 max-w-md text-xs sm:text-sm leading-relaxed text-[#A1A1AA]">
              {contact.subtext}
            </p>

            {/* Email copy row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs sm:text-sm font-medium text-white/90 transition hover:border-[#E11D1D]/60 hover:text-white"
              >
                {contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full bg-[#E11D1D] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_24px_rgba(225,29,29,0.5)] transition hover:-translate-y-0.5 hover:bg-[#f12727]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? contact.copiedLabel : contact.copyLabel}</span>
              </button>
            </div>

            {/* Phone & Social links */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-white/85 transition hover:border-[#E11D1D]/60 hover:text-white"
              >
                <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#E11D1D]">
                  PHONE
                </span>
                <span>{contact.phone}</span>
              </a>

              {contact.socials.map((social) => {
                const validUrl = isExternalUrl(social.href);
                return validUrl ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-white/85 transition hover:border-[#E11D1D]/60 hover:text-white"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#E11D1D]">
                      {social.label}
                    </span>
                    <span>{social.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/60" />
                  </a>
                ) : (
                  <button
                    key={social.label}
                    type="button"
                    onClick={() => {
                      setSocialNotice(social.label);
                      window.setTimeout(() => setSocialNotice(null), 2400);
                    }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-white/85 transition hover:border-[#E11D1D]/60 hover:text-white"
                  >
                    <span className="font-mono-label text-[10px] tracking-[0.18em] text-[#E11D1D]">
                      {social.label}
                    </span>
                    <span>{social.value}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/60" />
                  </button>
                );
              })}
            </div>

            {socialNotice && (
              <p className="font-mono-label mt-3 text-[11px] text-[#FF5A1F]">
                Add your {socialNotice} URL in src/data/content.ts
              </p>
            )}
          </div>

          {/* Right column: Three.js glowing particle sphere */}
          <div className="contact-reveal lg:col-span-5 flex flex-col items-center">
            <ParticleSphere />
            <p className="font-mono-label mt-2 text-center text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-[#A1A1AA]">
              {contact.sphereCaption}
            </p>
          </div>
        </div>
      </div>

      {/* Footer with giant outlined name */}
      <footer className="relative mx-auto mt-14 w-full max-w-[1380px] border-t border-white/10 px-5 pt-8 sm:px-8 lg:px-12">
        <div
          aria-hidden="true"
          className="font-display display-slant text-outline-footer select-none text-center text-[11.5vw] sm:text-[10.8vw] xl:text-[148px] leading-[0.88] tracking-tight uppercase whitespace-nowrap overflow-hidden"
        >
          {contact.footerName}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center sm:flex-row">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            {brand.copyright}
          </p>
          <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            {contact.footerMeta}
          </p>
        </div>
      </footer>
    </section>
  );
}
