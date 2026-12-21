"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Compass,
  Layers2,
  Search,
  TrendingUp,
  Zap,
} from "runeicons-react";

const PILLAR_ICONS = [
  {
    label: "Objectives",
    href: "#principle-01",
    Icon: Compass,
  },
  {
    label: "Buyer Insight",
    href: "#principle-02",
    Icon: Search,
  },
  {
    label: "Intent & Demand",
    href: "#principle-03",
    Icon: Zap,
  },
  {
    label: "Integration",
    href: "#principle-04",
    Icon: Layers2,
  },
  {
    label: "Outcomes",
    href: "#principle-05",
    Icon: TrendingUp,
  },
] as const;

export default function ApproachHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const supportsFineHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!supportsFineHover()) return;
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(620px circle at ${nx * 100}% ${ny * 100}%, rgba(212,175,55,0.065), transparent 65%)`;
    }
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full overflow-x-clip overflow-y-hidden bg-[#050506] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 px-5 sm:px-6"
    >
      {/* Subtle ambient top & cursor-reactive studio spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-[background] duration-300 ease-out"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212,175,55,0.065), transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[900px] mx-auto text-center flex flex-col items-center">
        {/* Centered Headline */}
        <h1
          className="font-serif font-normal text-white leading-[1.08] tracking-[-0.03em] text-balance animate-hero-enter"
          style={{ fontSize: "clamp(32px, 4.7vw, 58px)" }}
        >
          <span className="block">
            My Approach: Growth Doesn&apos;t Come From Doing More.
          </span>
          <span
            className="block italic font-normal text-slash-gold-shimmer mt-1.5 animate-hero-enter"
            style={{ animationDelay: "100ms" }}
          >
            It Comes From Doing What Matters.
          </span>
        </h1>

        {/* Subtle Premium Icon Ribbon Between Title and Body */}
        <nav
          aria-label="Approach principles"
          className="my-7 sm:my-9 flex flex-wrap sm:flex-nowrap items-start justify-center gap-x-5 gap-y-4 sm:gap-0 animate-hero-enter"
          style={{ animationDelay: "160ms" }}
        >
          {PILLAR_ICONS.map(({ label, href, Icon }, idx) => (
            <div key={label} className="flex items-start">
              <a
                href={href}
                className="group flex flex-col items-center gap-2 px-1.5 sm:px-2.5 rounded-lg"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-white/[0.1] bg-[#0B0B0F] text-[#E7CB73] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] group-hover:border-[#D4AF37]/50 group-hover:bg-[#13100A] group-hover:-translate-y-0.5 transition-all duration-200">
                  <Icon size={15} />
                </span>
                <span className="text-[11px] font-medium text-zinc-400 group-hover:text-[#FAF0D7] transition-colors duration-200 whitespace-nowrap">
                  {label}
                </span>
              </a>

              {idx < PILLAR_ICONS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-center h-10"
                >
                  <div className="w-6 md:w-9 h-px bg-gradient-to-r from-white/[0.06] via-[#D4AF37]/30 to-white/[0.06]" />
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Concise Centered Narrative */}
        <p
          className="text-[15px] sm:text-[16.5px] md:text-[17.5px] text-zinc-400 leading-[1.68] max-w-2xl mb-8 sm:mb-9 animate-hero-enter"
          style={{ animationDelay: "220ms" }}
        >
          Every business has different customers, market conditions, competitive
          advantages, and growth constraints. That&apos;s why I don&apos;t
          believe in applying the same marketing playbook to every business.
        </p>

        {/* Primary & Secondary CTAs */}
        <div
          className="w-full max-w-sm sm:w-auto sm:max-w-none flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 animate-hero-enter"
          style={{ animationDelay: "270ms" }}
        >
          <Link
            href="/book-a-call"
            className="group inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 sm:gap-3 px-7 sm:px-8 py-3.5 text-[15px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] active:scale-[0.98] btn-gold-hover"
          >
            <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
              <Calendar size={16} />
            </span>
            <span>Book a Call</span>
            <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={16} />
            </span>
          </Link>

          <a
            href="#principles"
            className="inline-flex items-center gap-1.5 py-2 text-[13.5px] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
          >
            <span>Read the 5 principles</span>
            <span aria-hidden="true">&darr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
