"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

  const { logo, navLinks, cta } = siteContent.header;

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#050507]/85 backdrop-blur-xl border-white/[0.08] py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
          : "bg-[#050507]/70 backdrop-blur-md border-white/[0.05] py-4"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          className="relative z-50 flex items-center gap-2.5 group"
        >
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.7)] transition-transform duration-300 group-hover:scale-125" />
          <span className="text-[#F4F4F5] text-[15px] md:text-[16px] font-medium tracking-[-0.02em]">
            {logo}
          </span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-2 py-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-4 py-1.5 text-[13px] font-normal text-zinc-400 hover:text-white rounded-full hover:bg-white/[0.06] transition-all duration-200 capitalize"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 relative z-50">
          <Link
            href={cta.href}
            className="hidden md:inline-flex group items-center gap-2 px-4 py-2 text-[13px] font-medium text-[#050507] bg-white hover:bg-zinc-200 rounded-full transition-all duration-200 shadow-[0_0_20px_rgba(255,255,255,0.12)]"
          >
            <span>{cta.text}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </Link>

          <button
            className="md:hidden relative p-2 -mr-2 text-zinc-200 hover:text-white transition-colors focus:outline-none z-[60]"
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
        className={`fixed inset-0 h-[100dvh] bg-[#050507]/98 backdrop-blur-2xl z-40 flex flex-col justify-center px-8 transition-all duration-500 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="w-full max-w-md mx-auto">
          <ul className="flex flex-col divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {navLinks.map((link, index) => (
              <li
                key={link.name}
                style={{
                  transitionDelay: mobileMenuOpen ? `${index * 60}ms` : "0ms",
                  transform: mobileMenuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: mobileMenuOpen ? 1 : 0,
                  transition: "all 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-5 text-2xl font-serif tracking-tight text-zinc-200 hover:text-[#E7CB73] transition-colors capitalize"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link
              href={cta.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3.5 text-[14px] font-medium text-[#050507] bg-white hover:bg-zinc-200 rounded-full transition-colors"
            >
              <span>{cta.text}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
