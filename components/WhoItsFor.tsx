"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronsUpDown,
  Layers,
  Megaphone,
  Search,
  Workflow,
} from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const channelCurves: Record<string, number[]> = {
  SEO: [28, 36, 48, 64, 80, 94],
  "AI Search": [22, 34, 52, 68, 84, 96],
  Paid: [56, 62, 68, 72, 78, 82],
  Content: [24, 32, 46, 62, 78, 92],
};

const channelTabs = ["SEO", "AI Search", "Paid", "Content"] as const;

const demandStreams = [
  { label: "Positioning", sub: "Market narrative", icon: Layers },
  { label: "Search Capture", sub: "High-intent SEO", icon: Search },
  { label: "Authority", sub: "Founder LinkedIn", icon: Megaphone },
  { label: "Conversion", sub: "Qualified demos", icon: Workflow },
];

const timelineEvents = [
  {
    stage: "Week 1-2",
    badge: "DISCOVERY",
    badgeClass: "bg-[#2C365A]/80 text-[#9FB5F5]",
    title: "Buyer searches category alternatives",
    subtitle: "High-intent organic & AI search touchpoints captured",
  },
  {
    stage: "Week 3-6",
    badge: "AUTHORITY",
    badgeClass: "bg-[#4A341C]/85 text-[#E5A75E]",
    title: "Founder narrative builds conviction",
    subtitle: "LinkedIn, case proof, and video storytelling align buyers",
  },
  {
    stage: "60-90 Days",
    badge: "QUALIFIED",
    badgeClass: "bg-[#193B2C]/85 text-[#75D4A5]",
    title: "Sales-qualified demo is booked",
    subtitle: "Pipeline contribution tracked directly to revenue",
  },
];

const alignmentRows = [
  {
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=160&h=160&q=80",
    profile: "Growth-Stage SaaS",
    stage: "Active sales motion",
    channels: "SEO, Paid, CRO",
    status: "Pipeline Fit",
    pillTone: "bg-[#243248]/80 text-[#9BB6E6]",
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=160&h=160&q=80",
    profile: "AI Platforms",
    stage: "Post-traction",
    channels: "AI Search, Content",
    status: "Category Fit",
    pillTone: "bg-[#1A382C]/80 text-[#7FD3AA]",
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=160&h=160&q=80",
    profile: "Founder-Led Tech",
    stage: "Domain expert",
    channels: "LinkedIn, Video",
    status: "Authority Fit",
    pillTone: "bg-[#3C2F1C]/80 text-[#DFBA78]",
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=160&h=160&q=80",
    profile: "Ready-to-Scale",
    stage: "Sales + Marketing",
    channels: "Full Demand Engine",
    status: "1-Yr Exclusive",
    pillTone: "bg-[#243248]/80 text-[#9BB6E6]",
  },
  {
    avatar:
      "https://images.unsplash.com/photo-1491528323818-fdd1faba62cc?auto=format&fit=facearea&facepad=2&w=160&h=160&q=80",
    profile: "Idea / Hack Stage",
    stage: "Pre-validation",
    channels: "Short-term experiments",
    status: "Not a Fit",
    pillTone: "bg-white/[0.06] text-zinc-400",
  },
];

export default function WhoItsFor() {
  const { title, description } = siteContent.whoItsFor;
  const [activeTab, setActiveTab] =
    useState<(typeof channelTabs)[number]>("SEO");
  const [chartPaused, setChartPaused] = useState(false);
  const [activeStream, setActiveStream] = useState(0);
  const [activeStep, setActiveStep] = useState(2);

  useEffect(() => {
    const streamTimer = setInterval(() => {
      setActiveStream((prev) => (prev + 1) % demandStreams.length);
      setActiveStep((prev) => (prev + 1) % timelineEvents.length);
    }, 2400);
    return () => clearInterval(streamTimer);
  }, []);

  useEffect(() => {
    if (chartPaused) return;
    const chartTimer = setInterval(() => {
      setActiveTab((prev) => {
        const idx = channelTabs.indexOf(prev);
        return channelTabs[(idx + 1) % channelTabs.length];
      });
    }, 3400);
    return () => clearInterval(chartTimer);
  }, [chartPaused]);

  const bars = channelCurves[activeTab] ?? channelCurves.SEO;

  return (
    <section
      id="who-its-for"
      className="py-24 md:py-32 px-6 bg-[#08080A] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[46px] lg:text-[54px] text-white leading-[1.02] tracking-[-0.03em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>{" "}
              {title.suffix}
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.6]">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Top 3-Column Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {/* Card 1: Auto-Looping Demand Streams */}
          <Reveal delay={60}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[340px] h-full">
              <div className="rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-3.5 space-y-2 mb-5">
                {demandStreams.map((row, idx) => {
                  const Icon = row.icon;
                  const isActive = idx === activeStream;
                  return (
                    <div
                      key={row.label}
                      className={`rounded-lg border px-3 py-2 flex items-center justify-between transition-all duration-500 ${
                        isActive
                          ? "bg-[#1A191E] border-[#D4AF37]/35 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
                          : "bg-[#141418] border-white/[0.07]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-500 ${
                            isActive
                              ? "bg-[#D4AF37]/20 text-[#E7CB73]"
                              : "bg-white/[0.06] text-zinc-300"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <div className="text-[12px] font-medium text-white leading-tight">
                            {row.label}
                          </div>
                          <div className="text-[10px] text-zinc-500">
                            {row.sub}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 transition-all duration-500 ${
                          isActive
                            ? "text-[#E7CB73] translate-x-0.5 -translate-y-0.5"
                            : "text-zinc-500"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Growth-Stage SaaS.
                </strong>{" "}
                B2B SaaS companies with active sales motions looking to scale predictable inbound pipeline.
              </p>
            </div>
          </Reveal>

          {/* Card 2: Auto-Cycling Pipeline Attribution Chart */}
          <Reveal delay={130}>
            <div
              className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[340px] h-full"
              onMouseEnter={() => setChartPaused(true)}
              onMouseLeave={() => setChartPaused(false)}
            >
              <div className="rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-4 flex flex-col justify-between h-[222px] mb-5">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-zinc-500">
                      Pipeline attribution
                    </span>
                    <span className="text-[10px] text-[#E7CB73]">
                      Compounding
                    </span>
                  </div>
                  <div className="text-[18px] font-medium text-white tracking-[-0.02em] mb-3">
                    Qualified Opportunities
                  </div>

                  <div className="flex items-center gap-3 border-b border-white/[0.08] pb-2 mb-3">
                    {channelTabs.map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveTab(tab)}
                        className={`text-[10px] transition-colors cursor-pointer ${
                          activeTab === tab
                            ? "text-white font-medium underline underline-offset-4 decoration-[#E7CB73]"
                            : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative h-24 flex items-end gap-2 pt-2">
                  <div className="absolute inset-x-0 top-2 border-t border-dashed border-white/[0.06]" />
                  <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-white/[0.06]" />
                  {bars.map((height, idx) => (
                    <div
                      key={idx}
                      className="flex-1 h-full flex flex-col justify-end items-center gap-1"
                    >
                      <div
                        className="w-full rounded-t-sm transition-all duration-700 ease-out"
                        style={{
                          height: `${height}%`,
                          background:
                            idx >= 4
                              ? "linear-gradient(180deg, #E7CB73 0%, rgba(212,175,55,0.18) 100%)"
                              : "linear-gradient(180deg, #7C96FF 0%, rgba(124,150,255,0.14) 100%)",
                        }}
                      />
                      <span className="text-[9px] text-zinc-600">
                        M{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Revenue Attribution.
                </strong>{" "}
                Look past clicks and impressions to measure qualified leads, CAC, and pipeline impact.
              </p>
            </div>
          </Reveal>

          {/* Card 3: AI Startups & Animated Chevron Discovery */}
          <Reveal delay={200}>
            <div className="group studio-card rounded-2xl p-6 flex flex-col justify-between min-h-[340px] h-full">
              <div className="rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-4 flex flex-col items-center justify-center h-[222px] mb-5">
                <div className="text-[10px] text-zinc-500 mb-4 text-center">
                  High-intent category discovery
                </div>

                <div className="flex items-center justify-center gap-3 w-full">
                  <div className="w-24 rounded-xl border border-white/[0.1] bg-[#141418] p-3 text-center">
                    <div className="w-7 h-7 mx-auto mb-2 rounded-lg bg-white/[0.07] flex items-center justify-center text-white">
                      <Search className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-[11px] font-medium text-white">
                      AI Search
                    </div>
                    <div className="text-[9px] text-zinc-500 mt-0.5">
                      Buyer intent
                    </div>
                  </div>

                  <div className="flex items-center gap-0.5 text-[12px] font-mono text-[#E7CB73]">
                    <span
                      className="animate-chevron-wave"
                      style={{ animationDelay: "0ms" }}
                    >
                      &gt;
                    </span>
                    <span
                      className="animate-chevron-wave"
                      style={{ animationDelay: "180ms" }}
                    >
                      &gt;
                    </span>
                    <span
                      className="animate-chevron-wave"
                      style={{ animationDelay: "360ms" }}
                    >
                      &gt;
                    </span>
                  </div>

                  <div className="w-24 rounded-xl border border-[#D4AF37]/35 bg-[#151419] p-3 text-center relative overflow-hidden">
                    <div className="animate-sheen-loop absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#E7CB73]/20 to-transparent pointer-events-none" />
                    <div className="w-7 h-7 mx-auto mb-2 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center font-serif italic text-[15px] text-[#E7CB73]">
                      M
                    </div>
                    <div className="text-[11px] font-medium text-white">
                      Your Brand
                    </div>
                    <div className="text-[9px] text-[#E7CB73]/80 mt-0.5">
                      Category leader
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">AI Startups.</strong>{" "}
                Cut through market noise and establish category authority where modern buyers research solutions.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bottom 2-Column Wide Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Bottom Left: Loop-Animated Glowing Timeline */}
          <Reveal delay={100}>
            <div className="group studio-card rounded-2xl p-6 md:p-7 flex flex-col justify-between min-h-[340px] h-full overflow-hidden">
              <div className="relative h-60 mb-5 overflow-hidden">
                <div className="ml-2 mt-1 rounded-tl-xl border-t border-l border-white/[0.08] bg-[#111115]/80 p-5 h-full relative">
                  {/* Vertical Track + Traveling Gold Pulse */}
                  <div className="absolute left-[29px] top-9 bottom-10 w-px bg-white/[0.12] overflow-hidden">
                    <div className="w-full h-14 bg-gradient-to-b from-transparent via-[#E7CB73] to-transparent animate-timeline-beam" />
                  </div>

                  <div className="space-y-4 relative z-10">
                    {timelineEvents.map((ev, idx) => {
                      const isCurrent = idx === activeStep;
                      return (
                        <div key={ev.badge} className="flex items-start gap-3.5">
                          <div
                            className={`mt-1 w-[18px] h-[18px] rounded-full border flex items-center justify-center shrink-0 bg-[#0E0E12] transition-all duration-500 ${
                              isCurrent
                                ? "border-[#E7CB73] shadow-[0_0_12px_rgba(212,175,55,0.45)]"
                                : "border-white/25"
                            }`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full transition-colors duration-500 ${
                                isCurrent ? "bg-[#E7CB73]" : "bg-zinc-400"
                              }`}
                            />
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-[10px] text-zinc-500">
                                {ev.stage}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-medium tracking-wide ${ev.badgeClass}`}
                              >
                                {ev.badge}
                              </span>
                            </div>
                            <div
                              className={`text-[13px] font-medium leading-snug truncate transition-colors duration-500 ${
                                isCurrent ? "text-[#E7CB73]" : "text-white"
                              }`}
                            >
                              {ev.title}
                            </div>
                            <div className="text-[11px] text-zinc-500 leading-snug truncate">
                              {ev.subtitle}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, #0E0E11 4%, transparent 32%), linear-gradient(to left, #0E0E11 2%, transparent 28%)",
                    }}
                  />
                </div>
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Founder-Led &amp; Ready-to-Scale Teams.
                </strong>{" "}
                Turn domain expertise into a compounding inbound system that aligns marketing directly with sales pipeline.
              </p>
            </div>
          </Reveal>

          {/* Bottom Right: Floating Header Pill + Portrait Headshots Table */}
          <Reveal delay={180}>
            <div className="group studio-card rounded-2xl p-6 md:p-7 flex flex-col justify-between min-h-[340px] h-full overflow-hidden">
              <div className="relative h-60 mb-5 overflow-hidden">
                <div className="rounded-lg border border-white/[0.09] bg-[#16161B]/95 px-3.5 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.45)] grid grid-cols-[1.35fr_1fr_1fr_auto] items-center gap-2 text-[10px] text-zinc-400 mb-2">
                  <span className="inline-flex items-center gap-1">
                    Company profile{" "}
                    <ChevronsUpDown className="w-2.5 h-2.5 text-zinc-500" />
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Stage{" "}
                    <ChevronsUpDown className="w-2.5 h-2.5 text-zinc-500" />
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Primary focus{" "}
                    <ChevronsUpDown className="w-2.5 h-2.5 text-zinc-500" />
                  </span>
                  <span className="inline-flex items-center gap-1">
                    Alignment{" "}
                    <ChevronsUpDown className="w-2.5 h-2.5 text-zinc-500" />
                  </span>
                </div>

                <div className="space-y-0.5 px-1">
                  {alignmentRows.map((row) => (
                    <div
                      key={row.profile}
                      className="grid grid-cols-[1.35fr_1fr_1fr_auto] items-center gap-2 px-2.5 py-1.5 rounded-lg hover:bg-white/[0.03] transition-colors text-[11px]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Image
                          src={row.avatar}
                          alt={`${row.profile} portrait`}
                          width={24}
                          height={24}
                          className="w-6 h-6 rounded-full object-cover object-top shrink-0 border border-white/[0.14] bg-zinc-800"
                        />
                        <span className="font-medium text-zinc-200 truncate">
                          {row.profile}
                        </span>
                      </div>
                      <span className="text-zinc-400 truncate">{row.stage}</span>
                      <span className="text-zinc-400 truncate">
                        {row.channels}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap ${row.pillTone}`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #0E0E11 10%, transparent 100%)",
                  }}
                />
              </div>

              <p className="text-[13px] leading-[1.6] text-zinc-400">
                <strong className="text-white font-medium">
                  Selective Partnerships.
                </strong>{" "}
                Built for teams ready to invest in compounding systems rather than early-stage guesswork or quick hacks.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
