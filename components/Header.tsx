"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { siteContent } from "../data/siteContent";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#08080A]/90 backdrop-blur-xl border-white/[0.08] py-3.5"
          : "bg-[#08080A]/75 backdrop-blur-md border-transparent py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link href="/" className="relative z-50 flex items-center gap-2 group">
          <span className="font-serif text-[22px] tracking-[-0.03em] text-white group-hover:text-[#E7CB73] transition-colors duration-200 font-normal">
            {logo}
          </span>
        </Link>

        {/* Center Flat Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative py-1 text-[13px] font-normal text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#D4AF37]/70 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-5 relative z-50">
          <Link
            href={secondaryCta.href}
            className="hidden md:inline-block text-[13px] font-normal text-zinc-300 hover:text-[#E7CB73] transition-colors duration-200"
          >
            {secondaryCta.text}
          </Link>
          <Link
            href={cta.href}
            className="hidden md:inline-flex items-center justify-center px-4 py-1.5 text-[13px] font-medium text-[#08080A] bg-white rounded-md btn-gold-hover"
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

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 h-[100dvh] bg-[#08080A]/98 backdrop-blur-2xl z-40 flex flex-col justify-center px-8 transition-all duration-400 md:hidden ${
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
              className="flex items-center justify-center w-full py-3 text-[14px] font-medium text-[#08080A] bg-white rounded-md btn-gold-hover"
            >
              {cta.text}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
