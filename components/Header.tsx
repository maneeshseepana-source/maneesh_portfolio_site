"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, X } from "runeicons-react";
import { siteContent } from "../data/siteContent";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 16);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const { logo, navLinks, cta } = siteContent.header;

  return (
    <>
      <header className="relative w-full">
        {/* Background surface isolated so backdrop-filter does not create a fixed containing block */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
            scrolled
              ? "bg-[#050506]/80 backdrop-blur-xl backdrop-saturate-150 border-white/[0.09] shadow-[0_14px_38px_-6px_rgba(0,0,0,0.85),0_4px_16px_rgba(0,0,0,0.55)]"
              : "bg-[#050506]/90 backdrop-blur-sm border-transparent shadow-none"
          }`}
        />

        <div className="relative z-10 max-w-[1120px] mx-auto px-5 sm:px-6 h-[54px] sm:h-[70px] flex items-center justify-between">
          <Link href="/" className="relative z-50 flex items-center group py-1">
            <span className="font-serif text-[21px] sm:text-[24px] tracking-[0.01em] text-white group-hover:text-[#E7CB73] transition-colors duration-200 font-normal">
              {logo}
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-[14px] font-normal transition-colors duration-200 ${
                  isActive
                    ? "text-[#E7CB73]"
                    : "text-zinc-400 hover:text-[#E7CB73]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 relative z-50">
          <Link
            href={cta.href}
            className="group hidden md:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[14px] font-medium text-[#050506] bg-white rounded-lg btn-gold-hover"
          >
            <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
              <Calendar size={15} />
            </span>
            <span>{cta.text}</span>
          </Link>

          <button
            type="button"
            className="md:hidden relative inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 text-zinc-200 hover:text-[#E7CB73] transition-colors z-[70] cursor-pointer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <div className="w-5 h-4 relative flex justify-center items-center">
              <span
                className={`absolute w-full h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                className={`absolute w-full h-[1.5px] bg-current rounded-full transition-opacity duration-200 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute w-full h-[1.5px] bg-current rounded-full transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45" : "translate-y-1.5"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

        {/* Subtle 1px scroll progress hairline */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1px] origin-left bg-gradient-to-r from-[#D4AF37]/30 via-[#E7CB73]/75 to-[#D4AF37]/30 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        {/* Subtle champagne hairline sweep on route switch */}
        <div
          key={pathname}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-[#D4AF37]/20 via-[#F5E6BA] to-[#E7CB73]/40 animate-route-glint"
        />
      </header>

      {/* Mobile Drawer outside <header> so fixed inset-0 covers full 100dvh reliably */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 h-[100dvh] w-full bg-[#050506]/98 backdrop-blur-2xl z-[60] flex flex-col overflow-y-auto transition-all duration-300 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="w-full px-5 h-[56px] flex items-center justify-between border-b border-white/[0.08] shrink-0">
          <Link
            href="/"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => setMobileMenuOpen(false)}
            className="font-serif text-[21px] tracking-[0.01em] text-white"
          >
            {logo}
          </Link>
          <button
            type="button"
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-lg text-zinc-100 hover:text-[#E7CB73] transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex-1 flex flex-col justify-center w-full max-w-md mx-auto px-6 py-8"
        >
          <ul className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    tabIndex={mobileMenuOpen ? 0 : -1}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between py-4 min-h-[48px] text-[22px] font-serif tracking-tight transition-colors ${
                      isActive
                        ? "text-[#E7CB73]"
                        : "text-zinc-200 hover:text-[#E7CB73]"
                    }`}
                  >
                    <span>{link.name}</span>
                    <span
                      className={`text-sm ${
                        isActive ? "text-[#E7CB73]" : "text-zinc-500"
                      }`}
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            <Link
              href={cta.href}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="group flex items-center justify-center gap-2 w-full min-h-[46px] py-3 text-[14px] font-medium text-[#050506] bg-white rounded-lg btn-gold-hover"
            >
              <span className="inline-flex shrink-0 text-[#050506] transition-transform duration-300 group-hover:-rotate-6">
                <Calendar size={15} />
              </span>
              <span className="text-[#050506]">{cta.text}</span>
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
