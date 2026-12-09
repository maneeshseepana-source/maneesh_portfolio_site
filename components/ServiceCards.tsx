"use client";

import Link from "next/link";
import { Activity, ArrowRight, Check, Funnel, Layers2 } from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const blueprintLayers = [
  {
    step: "01",
    title: "Strategic Positioning",
    detail: "Own a differentiated narrative buyers immediately recognize",
  },
  {
    step: "02",
    title: "Authority Content Clusters",
    detail: "Capture category search across Google and AI discovery",
  },
  {
    step: "03",
    title: "Competitive Visibility",
    detail: "Protected by 1-year direct competitor exclusivity",
  },
];

export default function ServiceCards() {
  const { title, subtitle, footnote, items } = siteContent.services;
  const [pipeline, category, founder] = items;

  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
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

        {/* 2-Over-1 Bespoke Demand Architecture Bento */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Top Left: Pipeline Accelerator System (Clean Buyer-Intent Flow Diagram) */}
          <Reveal delay={60}>
            <div className="group studio-card rounded-2xl p-7 md:p-8 flex flex-col justify-between h-full">
              {/* Visual Storytelling: Intent Signals -> Qualified Demo */}
              <div className="rounded-xl bg-[#08080B] border border-white/[0.06] p-5 mb-7">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex text-[#E7CB73]">
                    <Funnel size={18} />
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Intent to Pipeline
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {[
                    "High-intent search & comparison queries",
                    "Commercial paid acquisition traffic",
                    "Conversion-focused product narratives",
                  ].map((signal) => (
                    <div
                      key={signal}
                      className="rounded-lg bg-[#101014] border border-white/[0.06] group-hover:border-white/[0.11] transition-colors px-3.5 py-2 text-[12px] text-zinc-300"
                    >
                      {signal}
                    </div>
                  ))}
                </div>

                {/* Converging connector line */}
                <div className="flex flex-col items-center">
                  <div className="w-px h-4 bg-gradient-to-b from-white/15 to-[#D4AF37]/60" />
                  <div className="w-full rounded-lg border border-[#D4AF37]/30 bg-[#13110D] px-3.5 py-2 flex items-center justify-between text-[12px]">
                    <span className="text-[#E7CB73] font-medium">
                      Predictable Qualified Demos
                    </span>
                    <span className="text-zinc-400 font-mono text-[11px]">
                      Tracked
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-[26px] text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.02em] leading-tight mb-1.5">
                  {pipeline.title}
                </h3>
                <p className="text-[13px] text-zinc-400 leading-[1.6] mb-5">
                  {pipeline.audience}. Built around commercial search intent, conversion pages, and revenue-led video storytelling.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-white/[0.07] mb-6">
                  {pipeline.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-[12px] text-zinc-300"
                    >
                      <span className="inline-flex text-[#E7CB73]/80 shrink-0">
                        <Check size={14} />
                      </span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/apply?system=${encodeURIComponent(pipeline.title)}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-200 hover:text-[#E7CB73] transition-colors"
                >
                  <span>Apply for Pipeline Accelerator</span>
                  <span className="inline-flex">
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Top Right: Founder Magnet Machine (Clean Authority Distribution Diagram) */}
          <Reveal delay={130}>
            <div className="group studio-card rounded-2xl p-7 md:p-8 flex flex-col justify-between h-full">
              {/* Visual Storytelling: Founder POV -> Compounding Inbound Curve */}
              <div className="rounded-xl bg-[#08080B] border border-white/[0.06] p-5 mb-7 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex text-[#E7CB73]">
                    <Activity size={18} />
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Executive Authority
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-5">
                  {[
                    { label: "01 POV", sub: "Positioning" },
                    { label: "02 Voice", sub: "LinkedIn & Video" },
                    { label: "03 Inbound", sub: "Buyer Trust" },
                  ].map((node, idx) => (
                    <div
                      key={node.label}
                      className={`rounded-lg border px-2.5 py-2.5 ${
                        idx === 2
                          ? "border-[#D4AF37]/30 bg-[#13110D]"
                          : "border-white/[0.06] bg-[#101014]"
                      }`}
                    >
                      <div
                        className={`text-[10px] font-mono mb-0.5 ${
                          idx === 2 ? "text-[#E7CB73]" : "text-zinc-500"
                        }`}
                      >
                        {node.label}
                      </div>
                      <div className="text-[11px] font-medium text-zinc-200 truncate">
                        {node.sub}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Clean Thin-Line Compounding Authority Curve */}
                <div className="relative h-20 rounded-lg bg-[#0D0D11] border border-white/[0.05] px-3 pt-3 pb-2 overflow-hidden">
                  <svg
                    viewBox="0 0 320 64"
                    className="w-full h-full"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="authFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 58 C65 56, 110 46, 165 36 C220 26, 265 14, 320 6 L320 64 L0 64 Z"
                      fill="url(#authFill)"
                    />
                    <path
                      d="M0 58 C65 56, 110 46, 165 36 C220 26, 265 14, 320 6"
                      fill="none"
                      stroke="#E7CB73"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <div className="absolute bottom-2 left-3 text-[10px] text-zinc-500">
                    Compounding category recall before sales calls
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-serif text-[26px] text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.02em] leading-tight mb-1.5">
                  {founder.title}
                </h3>
                <p className="text-[13px] text-zinc-400 leading-[1.6] mb-5">
                  {founder.audience}. Turn founder domain expertise into executive thought leadership and inbound deal flow.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-white/[0.07] mb-6">
                  {founder.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-[12px] text-zinc-300"
                    >
                      <span className="inline-flex text-[#E7CB73]/80 shrink-0">
                        <Check size={14} />
                      </span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/apply?system=${encodeURIComponent(founder.title)}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-zinc-200 hover:text-[#E7CB73] transition-colors"
                >
                  <span>Apply for Founder Magnet</span>
                  <span className="inline-flex">
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Bottom Full-Width: Category Leader Blueprint (Clean Architectural Stack) */}
          <Reveal delay={180} className="md:col-span-2">
            <div className="group studio-card-featured rounded-2xl p-7 md:p-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-3 mb-5">
                  <span className="inline-flex text-[#E7CB73]">
                    <Layers2 size={18} />
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E7CB73]">
                    Recommended System
                  </span>
                </div>

                <h3 className="font-serif text-[30px] md:text-[34px] text-white tracking-[-0.02em] leading-tight mb-2.5">
                  {category.title}
                </h3>
                <p className="text-[14px] text-zinc-400 leading-[1.65] max-w-md mb-6">
                  {category.audience}. Unify strategic positioning, authority-driven content clusters, and competitive search visibility into one compounding moat.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-7 w-full max-w-md">
                  {category.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-2 text-[13px] text-zinc-200"
                    >
                      <span className="inline-flex text-[#E7CB73] shrink-0">
                        <Check size={14} />
                      </span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/apply?system=${encodeURIComponent(category.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-[#050506] text-[13px] font-medium btn-gold-hover"
                >
                  <span>Apply for Strategy</span>
                  <span className="inline-flex">
                    <ArrowRight size={14} />
                  </span>
                </Link>
              </div>

              {/* Right: Clean 3-Layer Architectural Stack (No fake credit card chips) */}
              <div className="space-y-3">
                {blueprintLayers.map((layer, idx) => (
                  <div
                    key={layer.step}
                    className={`rounded-xl border p-4 md:p-5 transition-all duration-300 ${
                      idx === 1
                        ? "border-[#D4AF37]/30 bg-[#12110E]"
                        : "border-white/[0.08] bg-[#0B0B0E] group-hover:border-white/[0.13]"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-[11px] text-[#E7CB73] pt-0.5 shrink-0">
                        {layer.step}
                      </span>
                      <div>
                        <div className="text-[14px] font-medium text-white mb-0.5">
                          {layer.title}
                        </div>
                        <div className="text-[12px] text-zinc-400 leading-relaxed">
                          {layer.detail}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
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
