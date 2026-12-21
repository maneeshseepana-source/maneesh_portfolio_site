"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, TrendingUp } from "runeicons-react";

const PILLARS = [
  {
    number: "01",
    title: "Business Objectives",
    sub: "Revenue goals before channel selection",
    href: "#principle-01",
  },
  {
    number: "02",
    title: "Buying Behavior",
    sub: "Problems, alternatives & decision triggers",
    href: "#principle-02",
  },
  {
    number: "03",
    title: "Intent + Demand",
    sub: "Capture active search & educate early",
    href: "#principle-03",
  },
  {
    number: "04",
    title: "Connected System",
    sub: "Paid, search, content & distribution aligned",
    href: "#principle-04",
  },
] as const;

const NOISE_ITEMS = ["Siloed Channels", "Generic Playbooks", "Vanity Metrics"];

function ApproachSystemDiagram() {
  const [autoIdx, setAutoIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    if (hoveredIdx !== null || typeof window === "undefined") return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rafId = window.requestAnimationFrame(() => {
      setAutoIdx((prev) => prev ?? 0);
    });
    const id = window.setInterval(() => {
      setAutoIdx((prev) => ((prev ?? 0) + 1) % PILLARS.length);
    }, 2200);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(id);
    };
  }, [hoveredIdx]);

  const activeIdx = hoveredIdx ?? autoIdx;

  return (
    <div className="relative w-full max-w-[440px] rounded-2xl border border-white/[0.09] bg-[#08080B] p-4 sm:p-6 overflow-hidden">
      {/* Subtle warm studio glow at bottom outcome layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 92%, rgba(212,175,55,0.11), transparent 70%)",
        }}
      />

      <div className="relative z-10">
        {/* Layer 1: Scattered "Doing More" baseline */}
        <div className="rounded-xl border border-white/[0.06] bg-[#050507] px-3.5 py-2.5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.13em] text-zinc-500">
              Doing More
            </span>
            <span className="text-[10.5px] text-zinc-500">
              Scattered effort
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {NOISE_ITEMS.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md bg-white/[0.025] border border-white/[0.06] text-[11px] text-zinc-500 line-through decoration-zinc-600/70"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Transition Hairline */}
        <div className="flex justify-center py-1.5" aria-hidden="true">
          <div className="w-px h-4 bg-gradient-to-b from-white/15 to-[#E7CB73]/65" />
        </div>

        {/* Layer 2: Focused "What Matters" 4-Part Operating Sequence */}
        <div
          className="rounded-xl border border-white/[0.09] bg-[#0B0B10] p-3 sm:p-3.5"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
            <span className="text-[10px] font-mono uppercase tracking-[0.13em] text-[#E7CB73]">
              Doing What Matters
            </span>
            <span className="text-[10.5px] text-zinc-400">
              Click any step
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PILLARS.map((pillar, idx) => {
              const isActive = activeIdx === idx;
              const isDimmed = activeIdx !== null && !isActive;

              return (
                <a
                  key={pillar.number}
                  href={pillar.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className={`group rounded-lg border px-3 py-2.5 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[#D4AF37]/55 bg-[#131009] shadow-[0_0_18px_rgba(212,175,55,0.1)]"
                      : "border-white/[0.07] bg-[#08080C] hover:border-white/[0.18]"
                  } ${isDimmed ? "opacity-65" : "opacity-100"}`}
                >
                  <div className="flex items-center justify-between gap-1.5 mb-0.5">
                    <span className="text-[12px] font-medium text-white group-hover:text-[#FAF0D7] transition-colors">
                      <span className="text-[#E7CB73] mr-1.5 font-mono text-[11px]">
                        {pillar.number}.
                      </span>
                      {pillar.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-[1.35]">
                    {pillar.sub}
                  </p>
                </a>
              );
            })}
          </div>
        </div>

        {/* Converging Line to Commercial Outcome */}
        <div className="flex justify-center py-1.5" aria-hidden="true">
          <div className="w-px h-4 bg-gradient-to-b from-[#E7CB73]/70 to-[#D4AF37]" />
        </div>

        {/* Layer 3: Commercial Outcome Bar */}
        <a
          href="#principle-05"
          className="group flex items-center justify-between gap-3 rounded-xl border border-[#D4AF37]/45 bg-[#14110A] hover:border-[#E7CB73]/75 px-4 py-3 transition-colors duration-200 shadow-[0_8px_28px_rgba(212,175,55,0.1)]"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg card-metallic-gold text-[#050506] shrink-0">
              <TrendingUp size={13} />
            </span>
            <div className="min-w-0">
              <div className="text-[12.5px] font-medium text-[#FAF0D7] truncate">
                <span className="text-[#E7CB73] font-mono text-[11px] mr-1.5">
                  05.
                </span>
                Commercial Outcomes
              </div>
              <div className="text-[11px] text-zinc-400 truncate">
                Qualified sales pipeline &amp; revenue growth
              </div>
            </div>
          </div>

          <span className="inline-flex shrink-0 text-[#E7CB73] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight size={14} />
          </span>
        </a>
      </div>
    </div>
  );
}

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
      className="relative w-full overflow-x-clip overflow-y-hidden bg-[#050506] pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 px-5 sm:px-6"
    >
      {/* Subtle cursor-reactive studio light */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-[background] duration-300 ease-out"
        style={{
          background:
            "radial-gradient(620px circle at 28% 44%, rgba(212,175,55,0.055), transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto">
        <div className="flex flex-col items-center text-center lg:grid lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:items-center lg:text-left">
          {/* Right Narrative Column on Desktop (Order 1 & 3-4 on mobile via `contents`) */}
          <div className="contents lg:order-2 lg:flex lg:flex-col lg:items-start lg:text-left lg:max-w-xl">
            <div className="order-1 lg:order-none w-full">
              <h1
                className="font-serif font-normal text-white leading-[1.08] tracking-[-0.03em] mb-4 sm:mb-5 text-balance"
                style={{ fontSize: "clamp(32px, 4.3vw, 52px)" }}
              >
                <span className="block animate-hero-enter">
                  My Approach: Growth Doesn&apos;t Come From Doing More.
                </span>
                <span
                  className="block italic font-normal text-slash-gold-shimmer mt-1.5 animate-hero-enter"
                  style={{ animationDelay: "120ms" }}
                >
                  It Comes From Doing What Matters.
                </span>
              </h1>
            </div>

            <p
              className="order-3 lg:order-none text-[15px] sm:text-[16px] md:text-[17.5px] text-zinc-400 leading-[1.64] max-w-md sm:max-w-lg mb-7 lg:mb-8 animate-hero-enter"
              style={{ animationDelay: "200ms" }}
            >
              Every business has different customers, market conditions,
              competitive advantages, and growth constraints. That&apos;s why I
              don&apos;t believe in applying the same marketing playbook to
              every business.
            </p>

            <div
              className="order-4 lg:order-none w-full max-w-sm sm:w-auto sm:max-w-none flex flex-col sm:flex-row items-center gap-4 sm:gap-6 animate-hero-enter"
              style={{ animationDelay: "260ms" }}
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

          {/* Left Visual Column on Desktop (Order 2 below headline on Mobile) */}
          <div
            className="order-2 lg:order-1 w-full flex justify-center lg:justify-start my-6 sm:my-7 lg:my-0 animate-hero-enter"
            style={{ animationDelay: "150ms" }}
          >
            <ApproachSystemDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}
