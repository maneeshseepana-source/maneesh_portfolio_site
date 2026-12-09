"use client";

import { useState } from "react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

function useInteractiveIndex() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  return {
    activeIdx: pinnedIdx ?? hoveredIdx,
    bindItem: (idx: number) => ({
      onMouseEnter: () => setHoveredIdx(idx),
      onFocus: () => setHoveredIdx(idx),
      onBlur: () => setHoveredIdx(null),
      onClick: () => setPinnedIdx((prev) => (prev === idx ? null : idx)),
    }),
    onContainerLeave: () => setHoveredIdx(null),
  };
}

function TrafficLeakVisual() {
  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex();

  const stages = [
    {
      label: "Website Visitors",
      widthClass: "w-full",
      barWidth: "92%",
      status: "High",
      detail: "Broad awareness brings steady clicks to the top",
      isGold: false,
      delay: "0s",
    },
    {
      label: "Page Engagement",
      widthClass: "w-[84%] mx-auto",
      barWidth: "62%",
      status: "Drop-Off",
      detail: "Unclear positioning stalls commercial intent mid-page",
      isGold: false,
      delay: "0.45s",
    },
    {
      label: "Sales Opportunities",
      widthClass: "w-[68%] mx-auto",
      barWidth: "10%",
      status: "Trickle",
      detail: "Only a fraction convert into qualified pipeline",
      isGold: true,
      delay: "0.9s",
    },
  ];

  const activeStage = activeIdx !== null ? stages[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center px-4 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[340px] mx-auto space-y-2">
        {stages.map((stage, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <button
              key={stage.label}
              type="button"
              {...bindItem(idx)}
              className={`block text-left ${stage.widthClass} rounded-lg border px-3 py-1.5 transition-all duration-200 cursor-pointer ${
                isActive
                  ? stage.isGold
                    ? "border-[#D4AF37]/55 bg-[#12100A] shadow-[0_0_20px_rgba(212,175,55,0.12)]"
                    : "border-white/25 bg-[#111116]"
                  : "border-white/[0.08] bg-[#0B0B0F] hover:border-white/[0.16]"
              } ${isDimmed ? "opacity-50" : "opacity-100"}`}
            >
              <div className="flex items-center justify-between text-[10.5px] mb-1">
                <span
                  className={
                    stage.isGold || isActive
                      ? stage.isGold
                        ? "text-[#E7CB73] font-medium"
                        : "text-white font-medium"
                      : "text-zinc-400"
                  }
                >
                  {stage.label}
                </span>
                <span
                  className={`font-mono text-[9.5px] uppercase tracking-wider ${
                    stage.isGold
                      ? "text-[#E7CB73]/90"
                      : isActive
                        ? "text-zinc-300"
                        : "text-zinc-600"
                  }`}
                >
                  {stage.status}
                </span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-white/[0.04] overflow-hidden">
                <div
                  style={{ width: stage.barWidth, animationDelay: stage.delay }}
                  className={`h-full rounded-full transition-opacity duration-200 ${
                    stage.isGold
                      ? "animate-soft-breathe bg-gradient-to-r from-[#D4AF37] to-[#F5E6BA] shadow-[0_0_10px_rgba(231,203,115,0.4)]"
                      : "animate-funnel-pulse origin-left bg-gradient-to-r from-zinc-500/70 to-zinc-300/75"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="h-4 mt-2 flex items-center justify-center text-[11px] text-center">
        <span
          className={`transition-colors duration-200 truncate max-w-[330px] ${
            activeStage ? "text-[#E7CB73]/90" : "text-zinc-600"
          }`}
        >
          {activeStage ? activeStage.detail : "Hover or tap a funnel stage to inspect"}
        </span>
      </div>
    </div>
  );
}

function DisconnectedChannelsVisual() {
  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex();

  const islands = [
    {
      channel: "Paid Ads",
      metric: "Clicks",
      fill: "w-3/4",
      detail: "Buys traffic independently of organic demand",
      restTransform: "-rotate-3 -translate-y-1.5",
      delay: "0s",
    },
    {
      channel: "SEO",
      metric: "Rankings",
      fill: "w-2/3",
      detail: "Targets keywords disconnected from sales calls",
      restTransform: "rotate-2 translate-y-1.5",
      delay: "1.1s",
    },
    {
      channel: "Content",
      metric: "Posts",
      fill: "w-3/5",
      detail: "Publishes articles without conversion pathways",
      restTransform: "rotate-3 -translate-y-1",
      delay: "2.2s",
    },
    {
      channel: "Social",
      metric: "Views",
      fill: "w-1/2",
      detail: "Builds surface impressions without capture",
      restTransform: "-rotate-2 translate-y-1.5",
      delay: "3.3s",
    },
  ];

  const activeIsland = activeIdx !== null ? islands[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center px-3"
      onMouseLeave={onContainerLeave}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-[368px] py-2">
        {islands.map((item, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <button
              key={item.channel}
              type="button"
              {...bindItem(idx)}
              style={{ animationDelay: item.delay }}
              className={`text-left rounded-lg border px-3 py-2.5 shadow-[0_12px_26px_rgba(0,0,0,0.6)] transition-all duration-300 cursor-pointer ${
                isActive
                  ? "rotate-0 translate-y-0 scale-[1.04] border-[#D4AF37]/55 bg-gradient-to-b from-[#191610] to-[#0B0A08] shadow-[0_14px_30px_rgba(212,175,55,0.12)]"
                  : `animate-float-gentle ${item.restTransform} border-white/[0.1] bg-gradient-to-b from-[#14141A] to-[#0A0A0D] hover:border-white/25`
              } ${isDimmed ? "opacity-45" : "opacity-100"}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[10.5px] font-medium truncate ${
                    isActive ? "text-white" : "text-zinc-200"
                  }`}
                >
                  {item.channel}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-200 ${
                    isActive ? "bg-[#E7CB73]" : "bg-zinc-600"
                  }`}
                />
              </div>
              <div
                className={`text-[9.5px] font-mono uppercase tracking-[0.08em] mb-2 ${
                  isActive ? "text-[#E7CB73]/90" : "text-zinc-500"
                }`}
              >
                {item.metric}
              </div>
              <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className={`h-full ${item.fill} rounded-full transition-colors duration-200 ${
                    isActive
                      ? "bg-gradient-to-r from-[#D4AF37] to-[#F5E6BA]"
                      : "bg-white/20"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="h-4 mt-2 flex items-center justify-center text-[11px] text-center">
        <span
          className={`transition-colors duration-200 truncate max-w-[340px] ${
            activeIsland ? "text-[#E7CB73]/90" : "text-zinc-600"
          }`}
        >
          {activeIsland
            ? `${activeIsland.channel}: ${activeIsland.detail}`
            : "Select any channel to see why it operates in isolation"}
        </span>
      </div>
    </div>
  );
}

function InconsistentPipelineVisual() {
  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex();

  const months = [
    { label: "Jan", height: "86%", strong: true, summary: "Peak month", delay: "0s" },
    { label: "Feb", height: "14%", strong: false, summary: "Pipeline drought", delay: "0.3s" },
    { label: "Mar", height: "9%", strong: false, summary: "Dry quarter end", delay: "0.6s" },
    { label: "Apr", height: "78%", strong: true, summary: "Temporary spike", delay: "0.9s" },
    { label: "May", height: "12%", strong: false, summary: "Deal flow stalls", delay: "1.2s" },
    { label: "Jun", height: "88%", strong: true, summary: "Feast cycle", delay: "1.5s" },
  ];

  const activeMonth = activeIdx !== null ? months[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between px-5 sm:px-8 py-2"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[320px] mx-auto flex items-center justify-between text-[10.5px] h-4">
        <span className="text-zinc-500 font-mono uppercase tracking-[0.1em] text-[9.5px]">
          {activeMonth ? `${activeMonth.label} Snapshot` : "Monthly Pipeline"}
        </span>
        <span
          className={`text-[11px] transition-colors duration-200 ${
            activeMonth
              ? activeMonth.strong
                ? "text-[#E7CB73]"
                : "text-zinc-400"
              : "text-zinc-600"
          }`}
        >
          {activeMonth ? activeMonth.summary : "Hover bars to inspect swings"}
        </span>
      </div>

      <div className="w-full max-w-[320px] mx-auto">
        <div className="h-[92px] flex items-end gap-2.5 sm:gap-3.5 border-b border-white/[0.1] pb-2">
          {months.map((m, idx) => {
            const isActive = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isActive;

            return (
              <button
                key={m.label}
                type="button"
                aria-label={`${m.label}: ${m.summary}`}
                {...bindItem(idx)}
                className={`group/bar relative flex-1 h-full flex items-end cursor-pointer transition-opacity duration-200 ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <div
                  style={{ height: m.height, animationDelay: m.delay }}
                  className={`w-full rounded-t-md transition-all duration-200 ${
                    m.strong
                      ? `animate-soft-breathe border-t border-x ${
                          isActive
                            ? "border-[#F5E6BA] bg-gradient-to-b from-[#F5E6BA] via-[#D4AF37]/60 to-[#D4AF37]/15 shadow-[0_0_16px_rgba(231,203,115,0.28)]"
                            : "border-[#F5E6BA]/50 bg-gradient-to-b from-[#E7CB73]/90 via-[#D4AF37]/40 to-[#D4AF37]/5"
                        }`
                      : `border-t border-x ${
                          isActive
                            ? "border-zinc-400/60 bg-white/[0.12]"
                            : "border-white/[0.08] bg-white/[0.04]"
                        }`
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-6 gap-2.5 sm:gap-3.5 pt-2 text-center">
          {months.map((m, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={m.label}
                type="button"
                {...bindItem(idx)}
                className={`text-[10px] font-mono cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? m.strong
                      ? "text-[#F5E6BA]"
                      : "text-white"
                    : m.strong
                      ? "text-[#E7CB73]/90"
                      : "text-zinc-600"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RisingCostsVisual() {
  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex();

  const quarters = [
    {
      label: "Q1",
      spendPct: 44,
      customerPct: 30,
      spendState: "Baseline",
      customerState: "Steady",
    },
    {
      label: "Q2",
      spendPct: 62,
      customerPct: 32,
      spendState: "Climbing",
      customerState: "Flat",
    },
    {
      label: "Q3",
      spendPct: 80,
      customerPct: 33,
      spendState: "High",
      customerState: "Flat",
    },
    {
      label: "Q4",
      spendPct: 96,
      customerPct: 33,
      spendState: "Rising Fast",
      customerState: "Stagnant",
    },
  ];

  const activeQuarter = activeIdx !== null ? quarters[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center px-5 sm:px-8"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[320px] mx-auto">
        {/* Subtle Quarter Scrubber */}
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[9.5px] font-mono uppercase tracking-[0.1em] text-zinc-500">
            {activeQuarter ? `${activeQuarter.label} Efficiency` : "Spend vs. Returns"}
          </span>

          <div
            role="group"
            aria-label="Quarter cost comparison"
            className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#0B0B0F] p-0.5 gap-0.5"
          >
            {quarters.map((q, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={q.label}
                  type="button"
                  {...bindItem(idx)}
                  className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#D4AF37]/20 text-[#E7CB73]"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {q.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {/* Top Meter: Rising Marketing & CAC Spend */}
          <div>
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="text-zinc-200 font-medium">Marketing Spend</span>
              <span className="text-[#E7CB73] text-[10px] font-mono tracking-wider uppercase">
                {activeQuarter ? activeQuarter.spendState : "Rising"}
              </span>
            </div>
            <div className="relative h-3 w-full rounded-full bg-white/[0.05] border border-white/[0.08] overflow-hidden p-[2px]">
              {activeQuarter ? (
                <div
                  style={{ width: `${activeQuarter.spendPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#A88435] via-[#D4AF37] to-[#F5E6BA] transition-[width] duration-300 ease-out"
                />
              ) : (
                <div className="animate-cac-surge origin-left h-full w-full rounded-full bg-gradient-to-r from-[#A88435] via-[#D4AF37] to-[#F5E6BA]" />
              )}
            </div>
          </div>

          {/* Bottom Meter: Flat New Customer Acquisition */}
          <div>
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="text-zinc-400">Customers Acquired</span>
              <span className="text-zinc-500 text-[10px] font-mono tracking-wider uppercase">
                {activeQuarter ? activeQuarter.customerState : "Stagnant"}
              </span>
            </div>
            <div className="relative h-3 w-full rounded-full bg-white/[0.04] border border-white/[0.06] overflow-hidden p-[2px]">
              {activeQuarter ? (
                <div
                  style={{ width: `${activeQuarter.customerPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-zinc-600 to-zinc-400 transition-[width] duration-300 ease-out"
                />
              ) : (
                <div className="animate-returns-stall origin-left h-full w-full rounded-full bg-gradient-to-r from-zinc-600 to-zinc-400" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GapVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <TrafficLeakVisual />;
    case 1:
      return <DisconnectedChannelsVisual />;
    case 2:
      return <InconsistentPipelineVisual />;
    case 3:
    default:
      return <RisingCostsVisual />;
  }
}

export default function PipelineGap() {
  const { title, description, prompt, items } = siteContent.pipelineGap;

  return (
    <section
      id="challenge"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-16 items-end mb-14 md:mb-16">
            <h2 className="section-heading">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
            </h2>

            <div>
              <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.7] mb-3">
                {description}
              </p>
              <p className="font-serif italic text-[20px] md:text-[22px] text-[#E7CB73]">
                {prompt}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Architectural 2x2 Interactive Storytelling Matrix */}
        <Reveal delay={70}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden">
            {items.map((item, idx) => (
              <div
                key={item.number}
                className="group bg-[#08080B] hover:bg-[#0B0B0F] transition-colors duration-300 p-7 sm:p-8 md:p-10 flex flex-col justify-between gap-7"
              >
                {/* Interactive Visual Canvas */}
                <div
                  className="h-[164px] relative flex items-center justify-center rounded-xl"
                  style={{
                    background:
                      "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(255,255,255,0.02), transparent 80%)",
                  }}
                >
                  <GapVisual index={idx} />
                </div>

                {/* Editorial Diagnostic Copy */}
                <div>
                  <h3 className="font-serif text-[25px] sm:text-[28px] text-white tracking-[-0.02em] leading-[1.15] mb-2.5">
                    <span className="text-[#E7CB73] mr-2">{item.number}.</span>
                    {item.title}
                  </h3>

                  <p className="text-[14px] md:text-[15px] text-zinc-400 group-hover:text-zinc-300 transition-colors duration-300 leading-[1.65] max-w-md">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
