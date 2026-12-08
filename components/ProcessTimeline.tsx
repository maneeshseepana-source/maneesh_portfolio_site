"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpDown, CheckCircle2, Globe, Search, Sparkles, TrendingUp } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const conversionPairs = [
  {
    sourceLabel: "Buyer query",
    sourceValue: "AI Search & GEO",
    sourceSub: "Category evaluation",
    targetLabel: "Pipeline output",
    targetValue: "Qualified Demo",
    targetSub: "High-intent inbound",
  },
  {
    sourceLabel: "Buyer query",
    sourceValue: "High-Intent SEO",
    sourceSub: "Comparison & solution pages",
    targetLabel: "Pipeline output",
    targetValue: "Sales Opportunity",
    targetSub: "Revenue-aligned lead",
  },
  {
    sourceLabel: "Buyer query",
    sourceValue: "Paid Acquisition",
    sourceSub: "Commercial intent capture",
    targetLabel: "Pipeline output",
    targetValue: "Pipeline Growth",
    targetSub: "CAC-disciplined acquisition",
  },
];

const acquisitionChannels = [
  {
    name: "Buyer-Intent SEO",
    note: "Capture active category demand across Google.",
    icon: Search,
  },
  {
    name: "AI Search Visibility",
    note: "Appear when buyers evaluate tools in AI engines.",
    icon: Sparkles,
  },
  {
    name: "Paid Advertising",
    note: "Accelerate high-intent pipeline with clear unit economics.",
    icon: TrendingUp,
  },
  {
    name: "Content & LinkedIn",
    note: "Build founder trust before prospects talk to sales.",
    icon: Globe,
  },
];

export default function ProcessTimeline() {
  const { steps, quote, metricsHeading, metrics } =
    siteContent.processTimeline;
  const [pairIdx, setPairIdx] = useState(0);
  const [channelIdx, setChannelIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPairIdx((prev) => (prev + 1) % conversionPairs.length);
      setChannelIdx((prev) => (prev + 1) % acquisitionChannels.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const currentPair = conversionPairs[pairIdx] ?? conversionPairs[0];
  const currentChannel =
    acquisitionChannels[channelIdx] ?? acquisitionChannels[0];

  return (
    <section
      id="process"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        {/* Centered Header (Matches Slash "Amplified with modern capabilities") */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[46px] lg:text-[56px] text-white leading-[1.0] tracking-[-0.03em] mb-4">
              Amplified with{" "}
              <span className="italic font-normal text-slash-gold">modern</span>{" "}
              execution
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.6]">
              Diagnose, architect, deploy, and optimize across the exact channels that turn buyer attention into revenue.
            </p>
          </div>
        </Reveal>

        {/* Animated 3-Card Storytelling Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-12">
          {/* Card 1: Animated Intent-to-Pipeline Transformation */}
          <Reveal delay={60}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[360px] h-full overflow-hidden">
              <div className="relative h-56 rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-4 flex flex-col justify-center gap-2.5 overflow-hidden mb-5">
                {/* Top Box */}
                <div
                  key={`src-${pairIdx}`}
                  className="rounded-xl border border-white/[0.1] bg-[#141418] px-3.5 py-3 flex items-center justify-between animate-fade-up"
                  style={{ animationDuration: "380ms" }}
                >
                  <div>
                    <div className="text-[10px] text-zinc-500">
                      {currentPair.sourceLabel}
                    </div>
                    <div className="text-[14px] font-medium text-white mt-0.5">
                      {currentPair.sourceValue}
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      {currentPair.sourceSub}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-zinc-300">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Animated Connector */}
                <div className="self-end mr-3 -my-4 z-10 w-8 h-8 rounded-lg bg-[#1A1A20] border border-[#D4AF37]/40 flex items-center justify-center text-[#E7CB73] shadow-lg">
                  <ArrowUpDown className="w-3.5 h-3.5 animate-pulse" />
                </div>

                {/* Bottom Box */}
                <div
                  key={`tgt-${pairIdx}`}
                  className="rounded-xl border border-[#D4AF37]/25 bg-[#151419] px-3.5 py-3 flex items-center justify-between animate-fade-up"
                  style={{ animationDuration: "440ms" }}
                >
                  <div>
                    <div className="text-[10px] text-[#E7CB73]/80">
                      {currentPair.targetLabel}
                    </div>
                    <div className="text-[14px] font-medium text-slash-gold mt-0.5">
                      {currentPair.targetValue}
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      {currentPair.targetSub}
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#E7CB73]">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Intent-led acquisition.
                </strong>{" "}
                Convert high-intent search, AI discovery, and paid traffic into qualified pipeline instead of vanity clicks.
              </p>
            </div>
          </Reveal>

          {/* Card 2: Animated Strategy + Execution Hub with Circuit Pulses */}
          <Reveal delay={130}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[360px] h-full overflow-hidden">
              <div className="relative h-56 rounded-xl bg-[#0A0A0D] border border-white/[0.06] flex flex-col items-center justify-center overflow-hidden mb-5">
                {/* Ambient warm radial glow behind center emblem */}
                <div
                  className="absolute w-48 h-48 rounded-full pointer-events-none blur-[42px] animate-soft-breathe"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(212,175,55,0.22), transparent 70%)",
                  }}
                />

                {/* Animated Circuit Lines Left & Right */}
                <div className="absolute inset-x-0 top-[56%] -translate-y-1/2 flex items-center justify-between pointer-events-none">
                  <div className="w-[34%] space-y-2.5">
                    <div className="relative h-px bg-white/[0.08] overflow-hidden">
                      <div className="w-12 h-full bg-gradient-to-r from-transparent via-[#E7CB73] to-transparent animate-circuit-right" />
                    </div>
                    <div className="relative h-px bg-white/[0.06] overflow-hidden">
                      <div
                        className="w-10 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent animate-circuit-right"
                        style={{ animationDelay: "1.1s" }}
                      />
                    </div>
                  </div>

                  <div className="w-[34%] space-y-2.5">
                    <div className="relative h-px bg-white/[0.08] overflow-hidden">
                      <div className="w-12 h-full bg-gradient-to-r from-transparent via-[#E7CB73] to-transparent animate-circuit-left" />
                    </div>
                    <div className="relative h-px bg-white/[0.06] overflow-hidden">
                      <div
                        className="w-10 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent animate-circuit-left"
                        style={{ animationDelay: "1.4s" }}
                      />
                    </div>
                  </div>
                </div>

                {/* Top Status Pill */}
                <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15151A] border border-white/[0.12] text-[11px] text-zinc-200 mb-5 shadow-md">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E7CB73]" />
                  <span>Strategy + Execution</span>
                </div>

                {/* Center Brushed Squircle Hub */}
                <div className="relative z-10 w-24 h-24 rounded-2xl border border-white/[0.2] bg-gradient-to-b from-[#1E1E24] to-[#0D0D11] shadow-[0_18px_50px_rgba(0,0,0,0.85)] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                  <span className="font-serif italic text-[40px] leading-none text-slash-gold">
                    M
                  </span>
                </div>
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Strategy &amp; hands-on execution.
                </strong>{" "}
                From diagnosing positioning gaps to shipping and optimizing the campaigns that move pipeline forward.
              </p>
            </div>
          </Reveal>

          {/* Card 3: Animated Channel-Agnostic Selector + Floating Callout */}
          <Reveal delay={200}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[360px] h-full overflow-hidden">
              <div className="relative h-56 rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-4 flex flex-col justify-between overflow-hidden mb-5">
                <div className="w-[74%] rounded-xl border border-white/[0.1] bg-[#121216] overflow-hidden shadow-lg">
                  <div className="px-3 py-2 border-b border-white/[0.06] text-[10px] text-zinc-500">
                    Active Channel Mix
                  </div>
                  <div className="divide-y divide-white/[0.05]">
                    {acquisitionChannels.map((ch, idx) => {
                      const Icon = ch.icon;
                      const isActive = idx === channelIdx;
                      return (
                        <button
                          key={ch.name}
                          type="button"
                          onClick={() => setChannelIdx(idx)}
                          className={`w-full px-3 py-2 flex items-center justify-between text-left transition-colors duration-300 cursor-pointer ${
                            isActive
                              ? "bg-white/[0.07] text-white"
                              : "text-zinc-400 hover:bg-white/[0.03]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 text-[11px] font-medium truncate">
                            <Icon
                              className={`w-3 h-3 shrink-0 ${
                                isActive ? "text-[#E7CB73]" : "text-zinc-500"
                              }`}
                            />
                            <span className="truncate">{ch.name}</span>
                          </span>
                          {isActive && (
                            <span className="text-[10px] text-[#E7CB73]">
                              →
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Floating Callout Card synced with active channel */}
                <div
                  key={currentChannel.name}
                  className="self-end w-[78%] -mt-8 relative z-10 rounded-xl border border-[#D4AF37]/30 bg-[#18181E]/95 backdrop-blur-md p-3 shadow-[0_14px_35px_rgba(0,0,0,0.85)] animate-fade-up"
                  style={{ animationDuration: "320ms" }}
                >
                  <div className="text-[11px] font-medium text-[#E7CB73] mb-0.5">
                    {currentChannel.name}
                  </div>
                  <div className="text-[11px] text-zinc-300 leading-snug">
                    {currentChannel.note}
                  </div>
                </div>
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Right channel mix.
                </strong>{" "}
                No one-channel bias. Every engagement pairs the exact acquisition levers matched to your market and revenue goals.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Clean 4-Stage Cadence Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <div className="studio-card rounded-xl p-5 h-full flex flex-col justify-between">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#E7CB73]/80 mb-2">
                    {step.label}
                  </span>
                  <h3 className="font-serif font-normal text-[24px] text-white tracking-[-0.02em] leading-[1.15] mb-1.5">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[13px] text-zinc-400 leading-[1.55]">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Editorial Pull-Quote + Brushed Gold 4-Metric Strip */}
        <Reveal>
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="font-serif font-normal text-[30px] sm:text-[38px] md:text-[44px] text-white leading-[1.12] tracking-[-0.025em] mb-5 text-balance">
              &ldquo;{quote.text}&rdquo;
            </blockquote>

            <div className="inline-flex items-center justify-center gap-2.5 text-[13px] text-zinc-400 mb-12">
              <Image
                src="/maneesh-studio.jpg"
                alt="Maneesh Seepana"
                width={24}
                height={24}
                className="w-6 h-6 rounded-full object-cover object-top border border-[#D4AF37]/40"
              />
              <span className="text-white font-medium">{quote.author}</span>
              <span className="text-zinc-600">·</span>
              <span>{quote.role}</span>
            </div>

            <div className="py-10 px-8 rounded-2xl bg-slash-gold-glow">
              <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-8 md:gap-12 max-w-4xl mx-auto">
                <h3 className="font-serif text-[30px] md:text-[38px] text-white tracking-[-0.02em] leading-none text-center md:text-left shrink-0">
                  {metricsHeading}
                </h3>

                <div className="flex flex-wrap sm:flex-nowrap items-center justify-center md:justify-end gap-12 md:gap-16">
                  {metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="text-center md:text-left"
                    >
                      <div className="text-[40px] md:text-[48px] font-medium text-slash-gold tracking-[-0.03em] leading-none mb-2">
                        {metric.value}
                      </div>
                      <div className="text-[13px] text-zinc-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
