"use client";

import { ArrowRight, Check, Minus } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function WhoItsFor() {
  const { title, description, idealClients, notFor } = siteContent.whoItsFor;
  const [saas, ai, founder, scale] = idealClients;

  return (
    <section
      id="who-its-for"
      className="py-20 md:py-28 px-6 bg-[#08080A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[44px] md:text-[58px] text-white leading-[0.98] tracking-[-0.03em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal">{title.highlight}</span>{" "}
              {title.suffix}
            </h2>
            <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] font-light max-w-lg mx-auto">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Top 3-Column Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Card 1: Growth-Stage SaaS */}
          <Reveal delay={60}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[290px] h-full">
              <div className="h-36 rounded-xl bg-[#0B0B0F] border border-white/[0.06] p-3.5 flex flex-col justify-between mb-5">
                <div className="flex items-center justify-between text-[11px] text-zinc-400">
                  <span>Inbound Pipeline</span>
                  <span className="px-2 py-0.5 rounded bg-white/[0.05] group-hover:border-[#D4AF37]/30 border border-transparent transition-colors text-[10px] text-zinc-300">
                    Active Sales
                  </span>
                </div>
                <div className="flex items-end gap-2 h-16">
                  {[30, 48, 40, 66, 82, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm transition-all duration-500 group-hover:brightness-125"
                      style={{
                        height: `${h}%`,
                        background:
                          i >= 4
                            ? "linear-gradient(180deg, #E7CB73, rgba(212,175,55,0.22))"
                            : "rgba(96,165,250,0.28)",
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-[15px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1">
                  {saas.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed">
                  {saas.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 2: AI Startups */}
          <Reveal delay={130}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[290px] h-full">
              <div className="h-36 rounded-xl bg-[#0B0B0F] border border-white/[0.06] p-3.5 flex flex-col justify-between mb-5">
                <div className="text-[11px] text-zinc-400">Category Signal</div>
                <div className="space-y-2">
                  {["Differentiated Narrative", "Search Ownership"].map(
                    (item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between rounded-md bg-[#141418] border border-white/[0.07] group-hover:border-white/[0.14] transition-colors px-2.5 py-2 text-[11px] text-zinc-200"
                      >
                        <span>{item}</span>
                        <Check className="w-3.5 h-3.5 text-emerald-400 group-hover:text-[#E7CB73] transition-colors" />
                      </div>
                    )
                  )}
                </div>
              </div>
              <div>
                <h3 className="text-[15px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1">
                  {ai.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed">
                  {ai.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Founder-Led Tech */}
          <Reveal delay={200}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[290px] h-full">
              <div className="h-36 rounded-xl bg-[#0B0B0F] border border-white/[0.06] p-3.5 flex flex-col justify-between mb-5">
                <div className="text-[10px] font-mono text-zinc-500 text-center">
                  Founder Distribution Flow
                </div>
                <div className="flex items-center justify-center gap-3 my-auto">
                  <div className="rounded-lg bg-[#141418] border border-white/[0.08] px-3 py-2 text-center">
                    <div className="text-[11px] font-medium text-white">
                      Expertise
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      POV &amp; Insights
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#E7CB73] group-hover:translate-x-0.5 transition-all duration-300" />
                  <div className="rounded-lg bg-[#141418] border border-white/[0.12] group-hover:border-[#D4AF37]/35 transition-colors px-3 py-2 text-center">
                    <div className="text-[11px] font-medium text-white">
                      Pipeline
                    </div>
                    <div className="text-[10px] text-emerald-400">
                      Inbound Calls
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-[15px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1">
                  {founder.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed">
                  {founder.description}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom 2-Column Wide Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Wide Card: Ready-to-Scale Teams */}
          <Reveal delay={120}>
            <div className="group studio-card rounded-2xl p-6 md:p-7 flex flex-col justify-between min-h-[300px] h-full">
              <div className="h-44 rounded-xl bg-[#0B0B0F] border border-white/[0.06] p-5 flex flex-col justify-between mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400">
                    Compounding Revenue Engine
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-mono text-zinc-300">
                    UNIFIED
                  </span>
                </div>

                <div className="rounded-lg bg-[#141418] border border-white/[0.08] group-hover:border-[#D4AF37]/30 transition-colors p-3.5">
                  <div className="flex items-center justify-between text-[12px] text-zinc-200 mb-2">
                    <span>Marketing + Sales Alignment</span>
                    <span className="text-[10px] font-mono text-emerald-400">
                      6–12m Compounding
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <div className="h-full w-4/5 group-hover:w-11/12 transition-all duration-700 rounded-full bg-gradient-to-r from-zinc-400 via-[#E7CB73] to-white" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1.5">
                  {scale.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed">
                  {scale.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Wide Card: Qualification Filter */}
          <Reveal delay={200}>
            <div className="group studio-card rounded-2xl p-6 md:p-7 flex flex-col justify-between min-h-[300px] h-full">
              <div className="rounded-xl bg-[#0B0B0F] border border-white/[0.06] overflow-hidden mb-6">
                <div className="grid grid-cols-[1fr_auto] px-4 py-2.5 border-b border-white/[0.06] text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  <span>Engagement Criterion</span>
                  <span>Alignment</span>
                </div>
                <div className="divide-y divide-white/[0.05]">
                  {notFor.items.map((row) => (
                    <div
                      key={row.criterion}
                      className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2.5 text-[12px] hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex items-center gap-2 text-zinc-300 truncate">
                        <Minus className="w-3 h-3 text-zinc-500 shrink-0" />
                        <span className="truncate">{row.criterion}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] text-zinc-400 shrink-0">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[16px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1.5">
                  {notFor.title}
                </h3>
                <p className="text-[13px] text-zinc-400 font-light leading-relaxed">
                  {notFor.subtitle}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
