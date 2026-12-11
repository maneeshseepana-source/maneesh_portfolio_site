"use client";

import { useEffect, useRef, useState } from "react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

function useInteractiveIndex(length: number, intervalMs: number) {
  const [autoIdx, setAutoIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  const isManual = hoveredIdx !== null || pinnedIdx !== null;

  useEffect(() => {
    if (isManual || length <= 1 || typeof window === "undefined") return;
    const isDesktop = window.innerWidth >= 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reduced) {
      return;
    }

    const initRaf = window.requestAnimationFrame(() => {
      setAutoIdx((prev) => prev ?? 0);
    });

    const timer = window.setInterval(() => {
      setAutoIdx((prev) => ((prev ?? 0) + 1) % length);
    }, intervalMs);

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.clearInterval(timer);
    };
  }, [isManual, length, intervalMs]);

  return {
    activeIdx: pinnedIdx ?? hoveredIdx ?? autoIdx,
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

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    stages.length,
    2100
  );
  const activeStage = activeIdx !== null ? stages[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center px-2 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[340px] mx-auto space-y-1.5 sm:space-y-2">
        {stages.map((stage, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <button
              key={stage.label}
              type="button"
              {...bindItem(idx)}
              className={`block text-left ${stage.widthClass} rounded-lg border px-1 py-1 sm:px-3 sm:py-1.5 transition-all duration-200 cursor-pointer ${
                isActive
                  ? stage.isGold
                    ? "border-transparent bg-transparent sm:border-[#D4AF37]/55 sm:bg-[#12100A] sm:shadow-[0_0_20px_rgba(212,175,55,0.12)]"
                    : "border-transparent bg-transparent sm:border-white/25 sm:bg-[#111116]"
                  : "border-transparent bg-transparent sm:border-white/[0.08] sm:bg-[#0B0B0F] sm:hover:border-white/[0.16]"
              } ${isDimmed ? "opacity-55 sm:opacity-50" : "opacity-100"}`}
            >
              <div className="flex items-center justify-between text-[10px] sm:text-[10.5px] mb-1">
                <span
                  className={
                    stage.isGold || isActive
                      ? stage.isGold
                        ? "text-[#E7CB73] font-medium"
                        : "text-zinc-200 sm:text-white font-medium"
                      : "text-zinc-500 sm:text-zinc-400"
                  }
                >
                  {stage.label}
                </span>
                <span
                  className={`font-mono text-[9px] sm:text-[9.5px] uppercase tracking-wider ${
                    stage.isGold
                      ? "text-[#E7CB73]/90"
                      : isActive
                        ? "text-zinc-400 sm:text-zinc-300"
                        : "text-zinc-600"
                  }`}
                >
                  {stage.status}
                </span>
              </div>

              <div className="h-[3px] sm:h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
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

      <div className="hidden sm:flex h-4 mt-2 items-center justify-center text-[11px] text-center">
        {activeStage && (
          <span
            key={activeStage.label}
            className={`truncate max-w-[330px] ${
              activeStage.isGold
                ? "animate-silver-to-gold-fade"
                : "animate-silver-to-warm-fade"
            }`}
          >
            {activeStage.detail}
          </span>
        )}
      </div>
    </div>
  );
}

function DisconnectedChannelsVisual() {
  const islands = [
    {
      channel: "Paid Ads",
      metric: "Clicks",
      fill: "w-3/4",
      detail: "Buys traffic independently of organic demand",
      restTransform: "sm:-rotate-3 sm:-translate-y-1.5",
      delay: "0s",
    },
    {
      channel: "SEO",
      metric: "Rankings",
      fill: "w-2/3",
      detail: "Targets keywords disconnected from sales calls",
      restTransform: "sm:rotate-2 sm:translate-y-1.5",
      delay: "1.1s",
    },
    {
      channel: "Content",
      metric: "Posts",
      fill: "w-3/5",
      detail: "Publishes articles without conversion pathways",
      restTransform: "sm:rotate-3 sm:-translate-y-1",
      delay: "2.2s",
    },
    {
      channel: "Social",
      metric: "Views",
      fill: "w-1/2",
      detail: "Builds surface impressions without capture",
      restTransform: "sm:-rotate-2 sm:translate-y-1.5",
      delay: "3.3s",
    },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    islands.length,
    1900
  );
  const activeIsland = activeIdx !== null ? islands[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col items-center justify-center px-1 sm:px-3"
      onMouseLeave={onContainerLeave}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 w-full max-w-[368px] py-0.5 sm:py-2">
        {islands.map((item, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <button
              key={item.channel}
              type="button"
              {...bindItem(idx)}
              style={{ animationDelay: item.delay }}
              className={`text-left rounded-lg border px-2.5 py-2 sm:px-3 sm:py-2.5 sm:shadow-[0_12px_26px_rgba(0,0,0,0.6)] transition-all duration-300 cursor-pointer ${
                isActive
                  ? "rotate-0 translate-y-0 sm:scale-[1.04] border-[#D4AF37]/40 bg-[#12100A]/80 sm:border-[#D4AF37]/55 sm:bg-gradient-to-b sm:from-[#191610] sm:to-[#0B0A08] sm:shadow-[0_14px_30px_rgba(212,175,55,0.12)]"
                  : `sm:animate-float-gentle ${item.restTransform} border-white/[0.07] bg-white/[0.015] sm:border-white/[0.1] sm:bg-gradient-to-b sm:from-[#14141A] sm:to-[#0A0A0D] hover:border-white/20`
              } ${isDimmed ? "opacity-55 sm:opacity-50" : "opacity-100"}`}
            >
              <div className="mb-1.5 sm:mb-2">
                <span
                  className={`block text-[10.5px] font-medium truncate ${
                    isActive ? "text-[#E7CB73] sm:text-white" : "text-zinc-300 sm:text-zinc-200"
                  }`}
                >
                  {item.channel}
                </span>
              </div>
              <div
                className={`hidden sm:block text-[9.5px] font-mono uppercase tracking-[0.08em] mb-2 ${
                  isActive ? "text-[#E7CB73]/90" : "text-zinc-500"
                }`}
              >
                {item.metric}
              </div>
              <div className="h-[3px] w-full rounded-[2px] bg-white/[0.06] overflow-hidden">
                <div
                  className={`h-full ${item.fill} rounded-[2px] transition-colors duration-200 ${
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

      <div className="hidden sm:flex h-4 mt-2 items-center justify-center text-[11px] text-center">
        {activeIsland && (
          <span
            key={activeIsland.channel}
            className="animate-silver-to-gold-fade truncate max-w-[340px]"
          >
            {activeIsland.detail}
          </span>
        )}
      </div>
    </div>
  );
}

function InconsistentPipelineVisual() {
  const months = [
    { label: "Jan", height: "86%", strong: true, summary: "Peak month", delay: "0s" },
    { label: "Feb", height: "14%", strong: false, summary: "Pipeline drought", delay: "0.3s" },
    { label: "Mar", height: "9%", strong: false, summary: "Dry quarter end", delay: "0.6s" },
    { label: "Apr", height: "78%", strong: true, summary: "Temporary spike", delay: "0.9s" },
    { label: "May", height: "12%", strong: false, summary: "Deal flow stalls", delay: "1.2s" },
    { label: "Jun", height: "88%", strong: true, summary: "Feast cycle", delay: "1.5s" },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    months.length,
    1600
  );
  const activeMonth = activeIdx !== null ? months[activeIdx] : null;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between px-2 sm:px-8 py-1.5 sm:py-2"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[320px] mx-auto flex items-center justify-between text-[10px] sm:text-[10.5px] h-4 mb-1 sm:mb-0">
        <span className="text-zinc-500 font-mono uppercase tracking-[0.1em] text-[9.5px]">
          {activeMonth ? activeMonth.label : "6-Month Rhythm"}
          {activeMonth && <span className="hidden sm:inline"> Snapshot</span>}
        </span>
        <span
          key={activeMonth ? activeMonth.label : "idle"}
          className={`text-[10.5px] sm:text-[11px] ${
            activeMonth
              ? activeMonth.strong
                ? "animate-silver-to-gold-fade"
                : "animate-silver-to-warm-fade"
              : "text-zinc-400"
          }`}
        >
          {activeMonth ? activeMonth.summary : "Peaks & Droughts"}
        </span>
      </div>

      <div className="w-full max-w-[320px] mx-auto">
        <div className="h-[62px] sm:h-[92px] flex items-end gap-2 sm:gap-3.5 border-b border-white/[0.1] pb-1.5 sm:pb-2">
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

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    quarters.length,
    1600
  );
  const displayQuarterIdx = activeIdx ?? quarters.length - 1;
  const activeQuarter = quarters[displayQuarterIdx];

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center px-2 sm:px-8"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[320px] mx-auto">
        {/* Subtle Quarter Scrubber */}
        <div className="flex items-center justify-between mb-2.5 sm:mb-3.5">
          <span className="text-[9.5px] font-mono uppercase tracking-[0.1em] text-zinc-500">
            {activeQuarter.label}
            <span className="hidden sm:inline"> Efficiency</span>
          </span>

          <div
            role="group"
            aria-label="Quarter cost comparison"
            className="inline-flex items-center rounded-md border border-white/[0.08] bg-[#0B0B0F] p-0.5 gap-0.5"
          >
            {quarters.map((q, idx) => {
              const isSelected = displayQuarterIdx === idx;
              return (
                <button
                  key={q.label}
                  type="button"
                  {...bindItem(idx)}
                  className={`px-2.5 py-1.5 sm:px-1.5 sm:py-0.5 rounded text-[9.5px] font-mono transition-colors duration-200 cursor-pointer ${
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
              <span
                key={activeQuarter.label}
                className="animate-silver-to-gold-fade text-[10px] font-mono tracking-wider uppercase"
              >
                {activeQuarter.spendState}
              </span>
            </div>
            <div className="relative h-3 w-full rounded-full bg-white/[0.05] border border-white/[0.08] overflow-hidden p-[2px]">
              <div
                style={{ width: `${activeQuarter.spendPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#A88435] via-[#D4AF37] to-[#F5E6BA] transition-[width] duration-500 ease-out"
              />
            </div>
          </div>

          {/* Bottom Meter: Flat New Customer Acquisition */}
          <div>
            <div className="flex items-center justify-between text-[11px] mb-1.5">
              <span className="text-zinc-400">Customers Acquired</span>
              <span
                key={activeQuarter.label}
                className="animate-silver-to-warm-fade text-[10px] font-mono tracking-wider uppercase"
              >
                {activeQuarter.customerState}
              </span>
            </div>
            <div className="relative h-3 w-full rounded-full bg-white/[0.04] border border-white/[0.06] overflow-hidden p-[2px]">
              <div
                style={{ width: `${activeQuarter.customerPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-zinc-600 to-zinc-400 transition-[width] duration-500 ease-out"
              />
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
  const { title, items } = siteContent.pipelineGap;
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateActiveCard = () => {
      rafId = 0;
      const anchorY = window.innerHeight * 0.45;
      let closestIdx = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - anchorY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveCard(closestIdx);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveCard);
      }
    };

    const initRaf = window.requestAnimationFrame(updateActiveCard);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToCard = (idx: number) => {
    setActiveCard(idx);
    cardRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="challenge"
      className="py-16 md:py-28 px-5 sm:px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[0.84fr_1.16fr] gap-8 sm:gap-10 lg:gap-16 items-start">
        {/* Sticky Headline Scoped Strictly to the 4 Diagnostic Animations */}
        <div className="lg:sticky lg:top-40">
          <Reveal>
            <div className="text-center lg:text-left max-w-md mx-auto lg:mx-0">
              <h2 className="section-heading text-balance">
                {title.main}{" "}
                <span className="italic font-normal text-slash-gold">
                  {title.highlight}
                </span>
              </h2>
            </div>

            <nav
              aria-label="Diagnostic stages"
              className="hidden lg:flex flex-col gap-2 mt-8 pt-6 border-t border-white/[0.07] max-w-xs"
            >
              {items.map((item, idx) => {
                const isActive = activeCard === idx;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    className={`flex items-center gap-3 py-1.5 text-left text-[13.5px] transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "text-white font-medium"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] transition-colors duration-200 ${
                        isActive ? "text-[#E7CB73]" : "text-zinc-600"
                      }`}
                    >
                      {item.number}.
                    </span>
                    <span className="truncate">{item.title}</span>
                  </button>
                );
              })}
            </nav>
          </Reveal>
        </div>

        {/* Vertically Stacked Interactive Storytelling Cards */}
        <div className="space-y-5">
          {items.map((item, idx) => {
            const isActive = activeCard === idx;

            return (
              <div
                key={item.number}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`group rounded-2xl border transition-all duration-300 p-5 sm:p-8 flex flex-col-reverse sm:flex-col gap-5 sm:gap-6 ${
                  isActive
                    ? "bg-[#08080B] border-white/[0.1] lg:bg-[#0A0A0E] lg:border-[#D4AF37]/30 lg:shadow-[0_18px_45px_rgba(0,0,0,0.45)]"
                    : "bg-[#08080B] border-white/[0.08] hover:border-white/[0.14] hover:bg-[#0A0A0E]"
                }`}
              >
                {/* Interactive Visual Canvas */}
                <div
                  className="pt-4 border-t border-white/[0.06] sm:pt-0 sm:border-t-0 sm:h-[172px] relative flex items-center justify-center rounded-none sm:rounded-xl"
                  style={{
                    background:
                      "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(255,255,255,0.015), transparent 80%)",
                  }}
                >
                  <GapVisual index={idx} />
                </div>

                {/* Editorial Diagnostic Copy (Leads on Mobile for Clean Hierarchy) */}
                <div>
                  <h3 className="font-serif text-[22px] sm:text-[28px] text-white tracking-[-0.02em] leading-[1.15] mb-2">
                    <span className="text-[#E7CB73] mr-2">{item.number}.</span>
                    {item.title}
                  </h3>

                  <p className="text-[14px] md:text-[15px] text-zinc-400 group-hover:text-zinc-300 transition-colors duration-300 leading-[1.6] sm:leading-[1.65] max-w-lg">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
