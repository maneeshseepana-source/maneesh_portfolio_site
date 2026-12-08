"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, TrendingUp } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function WhatDemandDelivers() {
  const {
    title,
    subtitle,
    cards,
    footerStats,
    footerTag,
    footerLinkText,
    footerLinkHref,
  } = siteContent.whatDemandDelivers;

  const [featured, second, third] = cards;

  return (
    <section
      id="philosophy"
      className="py-20 md:py-28 px-6 bg-[#08080A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Left-Aligned Editorial Header */}
        <Reveal>
          <div className="max-w-xl mb-10 md:mb-12">
            <h2 className="font-serif font-normal text-[36px] md:text-[46px] text-white leading-[1.06] tracking-[-0.025em] mb-3.5">
              {title.main}{" "}
              <span className="italic font-normal">{title.highlight}</span>
            </h2>
            <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] font-light">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 3-Card Showcase Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Card 1: Featured Wide Card (2 cols) */}
          <Reveal delay={60} className="lg:col-span-2">
            <div className="studio-card rounded-2xl p-6 md:p-7 min-h-[270px] h-full flex flex-col justify-between overflow-hidden group">
              <div
                className="absolute inset-0 pointer-events-none opacity-60"
                style={{
                  background:
                    "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08), transparent 60%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-4 mb-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] group-hover:border-[#D4AF37]/30 transition-colors text-[11px] text-zinc-300">
                  <TrendingUp className="w-3.5 h-3.5 text-white group-hover:text-[#E7CB73] transition-colors" />
                  <span>{featured.tag}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Revenue Intent</span>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-3 gap-2.5 my-auto py-3">
                {["Search Intent", "Authority", "Qualified Demo"].map(
                  (step, i) => (
                    <div
                      key={step}
                      className="rounded-lg bg-[#0A0A0D]/90 border border-white/[0.07] group-hover:border-white/[0.14] transition-all duration-300 px-3 py-2.5"
                    >
                      <div className="text-[10px] font-mono text-zinc-500 group-hover:text-[#E7CB73]/80 transition-colors mb-1">
                        0{i + 1}
                      </div>
                      <div className="text-[12px] font-medium text-zinc-200">
                        {step}
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="relative z-10 pt-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[16px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1">
                    {featured.title}
                  </h3>
                  <p className="text-[13px] text-zinc-400 font-light leading-relaxed max-w-md">
                    {featured.description}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Portrait Card */}
          <Reveal delay={140} className="lg:col-span-1">
            <div className="studio-card rounded-2xl p-6 min-h-[270px] h-full flex flex-col justify-between overflow-hidden group">
              <div className="relative z-10 flex items-center justify-between mb-6">
                <span className="text-[11px] text-zinc-400 font-medium">
                  {second.tag}
                </span>
                <Search
                  className="w-4 h-4 text-zinc-400 group-hover:text-[#E7CB73] transition-colors"
                  strokeWidth={1.6}
                />
              </div>

              <div className="relative z-10 my-auto space-y-2">
                {[
                  "Problem-aware queries",
                  "Category comparisons",
                  "Solution pages",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-md bg-black/40 border border-white/[0.06] group-hover:border-white/[0.12] transition-colors px-2.5 py-2 text-[12px] text-zinc-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#E7CB73] transition-colors shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>

              <div className="relative z-10 pt-5">
                <h3 className="text-[15px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1">
                  {second.title}
                </h3>
                <p className="text-[12px] text-zinc-400 font-light leading-relaxed">
                  {second.description}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Portrait Card */}
          <Reveal delay={220} className="lg:col-span-1">
            <div className="studio-card rounded-2xl p-6 min-h-[270px] h-full flex flex-col justify-between overflow-hidden group">
              <div className="relative z-10 flex items-center justify-between mb-6">
                <span className="text-[11px] text-zinc-400 font-medium">
                  {third.tag}
                </span>
                <span className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-[#E7CB73] transition-colors" />
              </div>

              <div className="relative z-10 my-auto flex items-end gap-2 h-20 px-1">
                {[28, 42, 55, 72, 92].map((h, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t-sm transition-all duration-500 group-hover:brightness-125"
                    style={{
                      height: `${h}%`,
                      background:
                        idx === 4
                          ? "linear-gradient(180deg, rgba(231,203,115,0.7), rgba(212,175,55,0.16))"
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10 pt-5">
                <h3 className="text-[15px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em] mb-1">
                  {third.title}
                </h3>
                <p className="text-[12px] text-zinc-400 font-light leading-relaxed">
                  {third.description}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Micro-Metrics & Action Row */}
        <Reveal delay={260}>
          <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
            <div className="flex flex-wrap items-center gap-8 md:gap-12">
              {footerStats.map((stat) => (
                <div key={stat.value} className="group">
                  <div className="text-[22px] md:text-[26px] font-medium text-slash-gold tracking-[-0.03em]">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="px-3 py-1 rounded-full border border-white/[0.1] bg-white/[0.03] text-[11px] text-zinc-400">
                {footerTag}
              </span>
              <Link
                href={footerLinkHref}
                className="group inline-flex items-center gap-1.5 text-[12px] text-zinc-300 hover:text-[#E7CB73] transition-colors"
              >
                <span>{footerLinkText}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
