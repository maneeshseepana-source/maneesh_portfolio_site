"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowUpRight, Target, TrendingUp } from "lucide-react";
import { siteContent } from "../data/siteContent";

const pillarVisuals = [
  {
    code: "SYS-01",
    metricLabel: "Narrative Clarity",
    metricValue: "Category Ownable",
    bars: [42, 58, 74, 88, 96],
    signal: "ICP Positioning Locked",
  },
  {
    code: "SYS-02",
    metricLabel: "Intent Capture",
    metricValue: "High-Intent SERP",
    bars: [35, 52, 68, 84, 94],
    signal: "Buyer Search Mapped",
  },
  {
    code: "SYS-03",
    metricLabel: "Trust Velocity",
    metricValue: "Founder Authority",
    bars: [48, 60, 72, 86, 95],
    signal: "Executive Distribution",
  },
  {
    code: "SYS-04",
    metricLabel: "Inbound Pipeline",
    metricValue: "Revenue Qualified",
    bars: [40, 56, 75, 90, 98],
    signal: "Demo Flow Active",
  },
];

export default function Hero() {
  const { badge, title, description, ctas, journeyPillars, framework } =
    siteContent.hero;
  const [activePillar, setActivePillar] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePillar((prev) => (prev + 1) % journeyPillars.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [journeyPillars.length]);

  const currentVisual = pillarVisuals[activePillar] ?? pillarVisuals[0];
  const activeItem = journeyPillars[activePillar] ?? journeyPillars[0];

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#050507] pt-14 pb-20 md:pt-20 md:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Atmospheric architectural backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 bg-architectural-grid opacity-70"
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 25%, black 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 70% at 50% 25%, black 20%, transparent 100%)",
          }}
        />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full opacity-55 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(212,175,55,0.03) 45%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">
        {/* Left: Editorial Copy */}
        <div className="flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] backdrop-blur-md mb-7">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
              {badge}
            </span>
          </div>

          <h1
            className="font-serif font-normal text-[#FAFAFA] leading-[0.98] tracking-[-0.025em] mb-6 text-balance"
            style={{ fontSize: "clamp(42px, 5.2vw, 72px)" }}
          >
            {title.main}{" "}
            <span className="italic text-[#E7CB73]">{title.highlight}</span>{" "}
            {title.suffix}
          </h1>

          <p className="font-sans text-[16px] md:text-[18px] text-zinc-400 leading-[1.65] max-w-xl mb-9 font-light">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {ctas.map((cta) => {
              const isPrimary = cta.variant === "primary";
              return (
                <Link
                  key={cta.text}
                  href={cta.href}
                  className={
                    isPrimary
                      ? "group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14px] font-medium text-[#050507] bg-white hover:bg-zinc-200 rounded-full transition-all duration-200 shadow-[0_0_30px_rgba(255,255,255,0.12)]"
                      : "group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[14px] font-normal text-zinc-200 border border-white/[0.14] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/[0.28] rounded-full transition-all duration-200"
                  }
                >
                  {!isPrimary && (
                    <Activity className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.75} />
                  )}
                  <span>{cta.text}</span>
                  {isPrimary && (
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Restrained Telemetry Bar */}
          <div className="mt-10 pt-6 border-t border-white/[0.08] w-full max-w-lg grid grid-cols-3 gap-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                Traction
              </div>
              <div className="text-[15px] font-medium text-zinc-200 mt-1">
                60–90 Days
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                Vertical
              </div>
              <div className="text-[15px] font-medium text-zinc-200 mt-1">
                B2B SaaS &amp; AI
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                Exclusivity
              </div>
              <div className="text-[15px] font-medium text-[#E7CB73] mt-1">
                1-Yr Protection
              </div>
            </div>
          </div>
        </div>

        {/* Right: Cinematic Demand Engine Hardware Console */}
        <div className="relative w-full">
          <div className="relative rounded-2xl border border-white/[0.1] bg-[#0B0B0F] shadow-[0_30px_90px_rgba(0,0,0,0.85)] hairline-sheen-gold overflow-hidden">
            {/* Ambient card glow */}
            <div
              className="absolute -top-24 right-0 w-72 h-72 rounded-full pointer-events-none blur-[90px] transition-all duration-700"
              style={{
                background: "rgba(212, 175, 55, 0.12)",
                transform: `translateY(${activePillar * 18}px)`,
              }}
            />

            {/* Console Header */}
            <div className="relative z-10 px-6 py-4 border-b border-white/[0.07] flex items-center justify-between bg-white/[0.015]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#14141A] border border-white/[0.08] flex items-center justify-center">
                  <Target className="w-4 h-4 text-[#D4AF37]" strokeWidth={1.75} />
                </div>
                <div>
                  <h2 className="text-[14px] font-medium text-zinc-100 tracking-[-0.01em]">
                    {framework.title}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    {framework.subtitle}
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E7CB73]">
                  {currentVisual.code}
                </span>
              </div>
            </div>

            {/* Active Pillar Telemetry Display */}
            <div className="relative z-10 px-6 py-5 border-b border-white/[0.07] bg-gradient-to-b from-[#0E0E13] to-[#0A0A0D]">
              <div className="flex items-end justify-between gap-4 mb-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 mb-1">
                    {currentVisual.metricLabel}
                  </div>
                  <div className="font-serif text-[26px] leading-none text-white tracking-tight">
                    {currentVisual.metricValue}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[#E7CB73] font-mono text-[11px]">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{currentVisual.signal}</span>
                </div>
              </div>

              {/* Minimal architectural bar visualizer */}
              <div className="grid grid-cols-5 gap-2 items-end h-12 pt-2">
                {currentVisual.bars.map((height, idx) => (
                  <div
                    key={idx}
                    className="w-full rounded-sm bg-white/[0.04] h-full flex items-end overflow-hidden"
                  >
                    <div
                      className="w-full rounded-sm transition-all duration-500 ease-out"
                      style={{
                        height: `${height}%`,
                        background:
                          idx === currentVisual.bars.length - 1
                            ? "linear-gradient(180deg, #E7CB73 0%, #D4AF37 100%)"
                            : "rgba(255, 255, 255, 0.16)",
                      }}
                    />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[13px] text-zinc-400 leading-relaxed min-h-[40px]">
                {activeItem.desc}
              </p>
            </div>

            {/* Interactive Pillar List */}
            <div className="relative z-10 divide-y divide-white/[0.06]">
              {journeyPillars.map((pillar, idx) => {
                const isActive = idx === activePillar;
                const Icon = pillar.icon;

                return (
                  <button
                    key={pillar.title}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`w-full text-left px-6 py-3.5 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "bg-white/[0.04]"
                        : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                          isActive
                            ? "bg-[#D4AF37]/15 border-[#D4AF37]/40 text-[#E7CB73]"
                            : "bg-[#121217] border-white/[0.06] text-zinc-500"
                        }`}
                      >
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                      <span
                        className={`text-[14px] font-medium tracking-[-0.01em] transition-colors ${
                          isActive ? "text-white" : "text-zinc-400"
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-[11px] transition-colors ${
                        isActive ? "text-[#D4AF37]" : "text-zinc-600"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
