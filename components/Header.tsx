"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteContent } from "../data/siteContent";

export default function Header() {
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
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const { logo, navLinks, secondaryCta, cta } = siteContent.header;

  return (
    <header
      className={`relative w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 border-b ${
        scrolled
          ? "bg-[#050506]/75 backdrop-blur-xl backdrop-saturate-150 border-white/[0.09] shadow-[0_14px_38px_-6px_rgba(0,0,0,0.85),0_4px_16px_rgba(0,0,0,0.55)]"
          : "bg-[#050506]/90 backdrop-blur-sm border-transparent shadow-none"
      }`}
    >
      <div className="max-w-[1120px] mx-auto px-6 h-[70px] flex items-center justify-between">
        <Link href="/" className="relative z-50 flex items-center group">
          <span className="font-serif text-[24px] tracking-[0.01em] text-white group-hover:text-[#E7CB73] transition-colors duration-200 font-normal">
            {logo}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[14px] font-normal text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6 relative z-50">
          <Link
            href={secondaryCta.href}
            className="hidden md:inline-block text-[14px] font-normal text-zinc-300 hover:text-[#E7CB73] transition-colors duration-200"
          >
            {secondaryCta.text}
          </Link>
          <Link
            href={cta.href}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-medium text-[#050506] bg-white rounded-lg btn-gold-hover"
          >
            {cta.text}
          </Link>

          <button
            className="md:hidden relative p-2 -mr-2 text-zinc-200 hover:text-[#E7CB73] transition-colors focus:outline-none z-[60]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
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

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 h-[100dvh] bg-[#050506]/98 backdrop-blur-2xl z-40 flex flex-col justify-center px-8 transition-all duration-300 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="w-full max-w-md mx-auto">
          <ul className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-5 text-2xl font-serif tracking-tight text-zinc-200 hover:text-[#E7CB73] transition-colors"
                >
                  <span>{link.name}</span>
                  <span className="text-zinc-500 text-sm">→</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href={cta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full py-3 text-[14px] font-medium text-[#050506] bg-white rounded-lg btn-gold-hover"
            >
              {cta.text}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
