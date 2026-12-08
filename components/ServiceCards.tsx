"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function ServiceCards() {
  const { title, subtitle, footnote, items } = siteContent.services;
  const [pipeline, category, founder] = items;

  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 bg-[#08080A] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>{" "}
              {title.suffix}
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.65]">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* 2-Over-1 Visual Storytelling Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Top Left: Pipeline Accelerator System (Layered Shield & Keyhole Light) */}
          <Reveal delay={60}>
            <div className="group studio-card rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[410px] h-full overflow-hidden">
              {/* Studio-lit Shield & Frosted Glass Prism Visual */}
              <div className="relative h-56 rounded-xl bg-[#0A0A0D] border border-white/[0.06] flex items-center justify-center overflow-hidden mb-7">
                <div
                  className="absolute inset-0 pointer-events-none animate-soft-breathe"
                  style={{
                    background:
                      "radial-gradient(circle at 46% 48%, rgba(212,175,55,0.22), rgba(255,255,255,0.04) 40%, transparent 70%)",
                  }}
                />

                {/* Back Obsidian Shield with Warm Gold Core */}
                <div className="relative flex items-center justify-center">
                  <svg
                    viewBox="0 0 140 164"
                    className="w-32 h-36 drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-x-1.5 group-hover:-rotate-2"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="shieldBody" x1="0" y1="0" x2="140" y2="164">
                        <stop offset="0%" stopColor="#26262C" />
                        <stop offset="55%" stopColor="#121216" />
                        <stop offset="100%" stopColor="#09090B" />
                      </linearGradient>
                      <linearGradient id="shieldEdge" x1="0" y1="0" x2="140" y2="164">
                        <stop offset="0%" stopColor="#E4E4E7" stopOpacity="0.65" />
                        <stop offset="50%" stopColor="#71717A" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.45" />
                      </linearGradient>
                      <radialGradient id="goldCore" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#F5E6BA" />
                        <stop offset="55%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#785A22" stopOpacity="0.2" />
                      </radialGradient>
                    </defs>
                    <path
                      d="M70 6L130 28V78C130 118 104 146 70 158C36 146 10 118 10 78V28L70 6Z"
                      fill="url(#shieldBody)"
                      stroke="url(#shieldEdge)"
                      strokeWidth="2"
                    />
                    <circle cx="70" cy="68" r="11" fill="url(#goldCore)" />
                    <path
                      d="M65 76H75L78 102H62L65 76Z"
                      fill="url(#goldCore)"
                    />
                  </svg>

                  {/* Overlapping Frosted Translucent Monogram Shield */}
                  <div className="animate-float-gentle w-28 h-32 -ml-11 translate-y-2 rotate-6 rounded-2xl border border-white/[0.2] bg-white/[0.045] backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.75)] flex flex-col items-center justify-center p-3 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:rotate-12">
                    <span className="font-serif italic text-[36px] leading-none text-white/85 drop-shadow-[0_2px_14px_rgba(255,255,255,0.35)]">
                      M
                    </span>
                    <span className="mt-1.5 text-[10px] tracking-[0.14em] uppercase text-zinc-300">
                      Buyer Intent
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[17px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1.5">
                  {pipeline.title}
                </h3>
                <p className="text-[13px] text-zinc-400 leading-[1.6] mb-4">
                  {pipeline.audience}. Buyer-intent SEO, conversion content, and revenue-led video storytelling.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/[0.07]">
                  {pipeline.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-1.5 text-[12px] text-zinc-300"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E7CB73]/80 shrink-0" />
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Top Right: Founder Magnet Machine (Floating Cards + SVG Growth Backdrop) */}
          <Reveal delay={130}>
            <div className="group studio-card rounded-2xl p-7 md:p-8 flex flex-col justify-between min-h-[410px] h-full overflow-hidden">
              <div className="relative h-56 rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-5 flex flex-col justify-between overflow-hidden mb-7">
                {/* Subtle Compounding Curve SVG Backdrop */}
                <svg
                  viewBox="0 0 400 180"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 155 C75 150, 120 120, 175 125 C230 130, 270 72, 330 62 C360 57, 385 32, 400 22"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="0"
                    y1="65"
                    x2="400"
                    y2="65"
                    stroke="rgba(255,255,255,0.04)"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="0"
                    y1="120"
                    x2="400"
                    y2="120"
                    stroke="rgba(255,255,255,0.04)"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Top Right Floating Card */}
                <div className="animate-float-gentle relative z-10 self-end w-56 rounded-xl border border-white/[0.12] bg-[#141418]/95 backdrop-blur-md p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="text-[11px] text-[#E7CB73] font-medium mb-1">
                    Inbound opportunity
                  </div>
                  <div className="text-[20px] font-medium text-white tracking-[-0.02em] leading-tight">
                    Founder Authority
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-1">
                    Executive LinkedIn + Video
                  </div>
                </div>

                {/* Bottom Row: Active Pill + Compounding Progress Card */}
                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-[#151519]/95 px-3.5 py-2 shadow-lg">
                    <span className="text-[11px] text-zinc-300">
                      Executive Narrative
                    </span>
                    <span className="w-7 h-4 rounded-full bg-emerald-500/90 p-0.5 flex items-center justify-end">
                      <span className="w-3 h-3 rounded-full bg-white shadow" />
                    </span>
                  </div>

                  <div className="w-40 rounded-xl border border-white/[0.1] bg-[#141418]/95 p-3 shadow-lg transition-transform duration-500 group-hover:translate-y-0.5">
                    <div className="text-[10px] text-zinc-400">
                      Traction window
                    </div>
                    <div className="text-[16px] font-medium text-slash-gold tracking-[-0.02em] mt-0.5">
                      60-90 Days
                    </div>
                    <div className="mt-2 h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                      <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5E6BA]" />
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[17px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1.5">
                  {founder.title}
                </h3>
                <p className="text-[13px] text-zinc-400 leading-[1.6] mb-4">
                  {founder.audience}. Turn domain expertise into consistent LinkedIn and video authority that drives inbound deals.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/[0.07]">
                  {founder.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-1.5 text-[12px] text-zinc-300"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E7CB73]/80 shrink-0" />
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bottom Full-Width: Category Leader Blueprint (Ribbed Obsidian + Fanned Metallic Cards) */}
          <Reveal delay={180} className="md:col-span-2">
            <div className="group studio-card-featured rounded-2xl p-7 md:p-10 min-h-[320px] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center overflow-hidden ribbed-obsidian-bg">
              {/* Left Content */}
              <div className="relative z-10 flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full border border-white/[0.14] bg-white/[0.04] text-[11px] text-zinc-300">
                    Positioning - Narrative
                  </span>
                  <span className="px-3 py-1 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[11px] text-[#E7CB73]">
                    Authority - Clusters
                  </span>
                  <span className="px-3 py-1 rounded-full border border-white/[0.14] bg-black/50 text-[11px] text-zinc-300">
                    Conversion - Pipeline
                  </span>
                </div>

                <h3 className="text-[22px] md:text-[26px] font-serif font-normal text-white tracking-[-0.02em] mb-2">
                  {category.title}
                </h3>
                <p className="text-[14px] text-zinc-400 leading-[1.6] max-w-md mb-5">
                  {category.audience}. Built for growth-stage teams unifying brand positioning, authority content clusters, and competitive visibility.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-7 w-full max-w-md">
                  {category.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-[12px] text-zinc-200"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E7CB73] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/apply?system=${encodeURIComponent(category.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#08080A] text-[13px] font-medium btn-gold-hover"
                >
                  <span>Apply for Strategy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Right: Fanned Metallic Cards (Obsidian, Brushed Gold, Brushed Silver) */}
              <div className="relative h-64 md:h-72 flex items-center justify-center">
                {/* Obsidian Card */}
                <div className="card-metallic-obsidian absolute w-56 h-36 rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between transition-transform duration-500 ease-out -translate-x-12 -translate-y-11 -rotate-[18deg] group-hover:-translate-x-16 group-hover:-translate-y-13 group-hover:-rotate-[22deg]">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[16px] text-white">
                      Positioning
                    </span>
                    <div className="w-7 h-5 rounded-sm border border-white/25 bg-gradient-to-br from-zinc-300/30 to-zinc-600/20" />
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-[11px] text-zinc-400">
                      Market Narrative
                    </span>
                    <span className="text-[10px] font-medium tracking-wider text-zinc-500">
                      TIER I
                    </span>
                  </div>
                </div>

                {/* Brushed Gold Card with looping metallic sheen */}
                <div className="card-metallic-gold absolute w-56 h-36 rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between overflow-hidden transition-transform duration-500 ease-out translate-x-14 -translate-y-3 rotate-[14deg] group-hover:translate-x-18 group-hover:-translate-y-5 group-hover:rotate-[18deg]">
                  <div className="animate-sheen-loop absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[16px] text-[#1C1406]">
                      Authority
                    </span>
                    <div className="w-7 h-5 rounded-sm border border-[#5B4112]/40 bg-[#F9EAC1]/40" />
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-[11px] text-[#2B1F09] font-medium">
                      Content Clusters
                    </span>
                    <span className="text-[10px] font-semibold tracking-wider text-[#2B1F09]/80">
                      CORE
                    </span>
                  </div>
                </div>

                {/* Brushed Silver Card */}
                <div className="card-metallic-silver absolute w-56 h-36 rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-transform duration-500 ease-out translate-x-2 translate-y-12 -rotate-[5deg] group-hover:translate-y-14 group-hover:-rotate-[2deg]">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[16px] text-[#0A0A0C]">
                      Maneesh Seepana
                    </span>
                    <div className="w-7 h-5 rounded-sm border border-zinc-700/30 bg-white/50" />
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-[11px] text-zinc-900 font-medium">
                      Category Dominance
                    </span>
                    <span className="text-[10px] font-semibold tracking-wider text-zinc-800">
                      1-YR LOCK
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-[12px] text-zinc-500 leading-relaxed max-w-4xl">
          {footnote}
        </p>
      </div>
    </section>
  );
}
