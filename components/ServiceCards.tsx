"use client";

import Link from "next/link";
import { ArrowRight, Check, Layers, Shield, Sparkles } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function ServiceCards() {
  const { title, subtitle, footnote, items } = siteContent.services;
  const [pipeline, founder, category] = items;

  return (
    <section
      id="services"
      className="py-20 md:py-28 px-6 bg-[#08080A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Display Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14 md:mb-16">
            <h2 className="font-serif font-normal text-[44px] md:text-[62px] text-white leading-[0.98] tracking-[-0.03em] mb-5">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
              <br />
              {title.suffix}
            </h2>
            <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] font-light max-w-lg mx-auto">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* 2-Over-1 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Top Left: Pipeline Accelerator System */}
          <Reveal delay={60}>
            <div className="group studio-card rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[370px] h-full overflow-hidden">
              <div className="relative h-48 rounded-xl bg-[#0B0B0E] border border-white/[0.06] flex items-center justify-center overflow-hidden mb-6">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.11), transparent 65%)",
                  }}
                />

                <div className="relative flex items-center justify-center">
                  <div className="w-28 h-32 rounded-2xl border border-white/[0.14] group-hover:border-[#D4AF37]/35 bg-gradient-to-b from-[#202026] to-[#0D0D11] flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.8)] -rotate-6 transition-transform duration-500 group-hover:-rotate-12 group-hover:-translate-x-1">
                    <Shield
                      className="w-10 h-10 text-zinc-200 group-hover:text-[#E7CB73] transition-colors duration-300"
                      strokeWidth={1.25}
                    />
                  </div>
                  <div className="w-24 h-28 rounded-2xl border border-white/[0.18] group-hover:border-[#D4AF37]/40 bg-white/[0.04] backdrop-blur-md flex flex-col items-center justify-center p-3 -ml-10 translate-y-2 rotate-3 transition-transform duration-500 group-hover:rotate-6 group-hover:translate-x-1 shadow-[0_12px_35px_rgba(0,0,0,0.65)]">
                    <span className="font-serif text-[20px] text-white leading-none mb-1">
                      SEO
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                      High Intent
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1.5">
                  {pipeline.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed mb-4">
                  {pipeline.description}
                </p>
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/[0.07]">
                  {pipeline.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-1.5 text-[12px] text-zinc-300"
                    >
                      <Check className="w-3 h-3 text-zinc-400 group-hover:text-[#E7CB73] transition-colors shrink-0" />
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Top Right: Founder Magnet Machine */}
          <Reveal delay={140}>
            <div className="group studio-card rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[370px] h-full overflow-hidden">
              <div className="relative h-48 rounded-xl bg-[#0B0B0E] border border-white/[0.06] p-4 flex flex-col justify-between overflow-hidden mb-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-lg bg-[#141418] border border-white/[0.08] group-hover:border-[#D4AF37]/30 transition-colors px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 mb-1">
                      <Sparkles className="w-3 h-3 text-emerald-400 group-hover:text-[#E7CB73] transition-colors" />
                      <span>Founder Authority</span>
                    </div>
                    <div className="text-[18px] font-medium text-white tracking-[-0.02em]">
                      Executive Inbound
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-lg bg-[#141418] border border-white/[0.08] px-3 py-2">
                    <span className="text-[11px] text-zinc-300">
                      Auto-Distribute
                    </span>
                    <span className="w-7 h-4 rounded-full bg-emerald-500/85 p-0.5 flex items-center justify-end transition-transform duration-300 group-hover:scale-105">
                      <span className="w-3 h-3 rounded-full bg-white shadow" />
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg bg-[#121216] border border-white/[0.06] p-2.5">
                    <div className="text-[10px] text-zinc-500">Channel</div>
                    <div className="text-[12px] font-medium text-zinc-200 mt-0.5">
                      LinkedIn + Video
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#121216] border border-white/[0.06] p-2.5">
                    <div className="text-[10px] text-zinc-500">Output</div>
                    <div className="text-[12px] font-medium text-zinc-200 mt-0.5">
                      Inbound Pipeline
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1.5">
                  {founder.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed mb-4">
                  {founder.description}
                </p>
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/[0.07]">
                  {founder.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-1.5 text-[12px] text-zinc-300"
                    >
                      <Check className="w-3 h-3 text-zinc-400 group-hover:text-[#E7CB73] transition-colors shrink-0" />
                      <span className="truncate">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bottom Full-Width: Category Leader Blueprint */}
          <Reveal delay={180} className="md:col-span-2">
            <div className="group studio-card rounded-2xl p-6 md:p-10 min-h-[300px] grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center overflow-hidden">
              <div className="relative z-10 flex flex-col items-start">
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {(category.tiers ?? []).map((tier, idx) => (
                    <span
                      key={tier}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] transition-colors duration-300 ${
                        idx === 1
                          ? "border-amber-200/30 bg-amber-200/[0.07] text-amber-100"
                          : "border-white/[0.12] bg-white/[0.04] text-zinc-300 group-hover:border-[#D4AF37]/30"
                      }`}
                    >
                      {tier}
                    </span>
                  ))}
                </div>

                <h3 className="text-[20px] md:text-[22px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.015em] mb-2">
                  {category.title}
                </h3>
                <p className="text-[14px] text-zinc-400 font-light leading-relaxed max-w-md mb-5">
                  {category.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mb-6 w-full max-w-md">
                  {category.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-[12px] text-zinc-300"
                    >
                      <Check className="w-3.5 h-3.5 text-white group-hover:text-[#E7CB73] transition-colors shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-[#08080A] text-[13px] font-medium btn-gold-hover"
                >
                  <span>Apply for Strategy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Right: Fanned Metallic Strategy Cards that spread subtly on hover */}
              <div className="relative h-60 md:h-64 flex items-center justify-center">
                <div className="absolute w-52 h-32 rounded-xl border border-white/[0.14] bg-gradient-to-br from-[#19191D] to-[#08080A] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-transform duration-500 ease-out -translate-x-13 -translate-y-9 -rotate-[18deg] group-hover:-translate-x-16 group-hover:-translate-y-11 group-hover:-rotate-[22deg]">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[15px] text-white">
                      Positioning
                    </span>
                    <Layers className="w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    01 · Market Narrative
                  </span>
                </div>

                <div className="absolute w-52 h-32 rounded-xl border border-amber-200/35 bg-gradient-to-br from-[#C8A458] via-[#A98438] to-[#5E4718] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-transform duration-500 ease-out translate-x-11 -translate-y-4 rotate-12 group-hover:translate-x-14 group-hover:-translate-y-6 group-hover:rotate-[16deg]">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[15px] text-[#0A0A0C]">
                      Authority
                    </span>
                    <span className="text-[10px] font-mono text-[#0A0A0C]/70 font-medium">
                      CORE
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#0A0A0C]/80 uppercase tracking-wider">
                    02 · Content Clusters
                  </span>
                </div>

                <div className="absolute w-52 h-32 rounded-xl border border-white/30 bg-gradient-to-br from-[#E4E4E7] via-[#A1A1AA] to-[#52525B] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between transition-transform duration-500 ease-out translate-x-2.5 translate-y-11 -rotate-4 group-hover:translate-y-13 group-hover:-rotate-2">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-[15px] text-[#08080A]">
                      Maneesh
                    </span>
                    <span className="text-[10px] font-mono text-[#08080A]/75 font-medium">
                      BLUEPRINT
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#08080A]/80 uppercase tracking-wider">
                    03 · Category Dominance
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-[11px] text-zinc-500 leading-relaxed max-w-4xl">
          {footnote}
        </p>
      </div>
    </section>
  );
}
