"use client";

import { useEffect, useState } from "react";
import {
  Compass,
  Layers2,
  Search,
  Send,
  TrendingUp,
  Zap,
} from "runeicons-react";

function useCycleIndex(length: number, intervalMs: number) {
  const [autoIdx, setAutoIdx] = useState<number | null>(null);
  const [manualIdx, setManualIdx] = useState<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || window.innerWidth < 768) return;

    const rafId = window.requestAnimationFrame(() => {
      setAutoIdx(0);
    });
    const id = window.setInterval(() => {
      setAutoIdx((prev) => ((prev ?? 0) + 1) % length);
    }, intervalMs);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(id);
    };
  }, [length, intervalMs]);

  return {
    activeIdx: manualIdx ?? autoIdx,
    setManualIdx,
  };
}

/** 01. Business Before Marketing */
export function BusinessFoundationVisual() {
  const foundations = [
    "Business Model",
    "Positioning",
    "Target Market",
    "Sales Objectives",
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(foundations.length, 2400);

  return (
    <div className="w-full max-w-[380px] mx-auto select-none">
      {/* Top North Star */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E7CB73]/45 bg-[#14110A] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
          <span className="inline-flex text-[#E7CB73]">
            <Compass size={14} />
          </span>
          <span className="text-[12px] font-medium text-[#FAF0D7]">
            Business &amp; Revenue Goals
          </span>
        </div>
      </div>

      {/* Stem Connector */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="w-px h-5 bg-gradient-to-b from-[#E7CB73]/60 to-white/20" />
      </div>

      {/* 4 Strategic Pillars */}
      <div className="grid grid-cols-2 gap-2">
        {foundations.map((label, idx) => {
          const active = activeIdx === null || activeIdx === idx;
          return (
            <button
              key={label}
              type="button"
              onClick={() =>
                setManualIdx((prev) => (prev === idx ? null : idx))
              }
              className={`px-3 py-2.5 rounded-lg border text-[11.5px] font-medium transition-all duration-300 cursor-pointer ${
                active
                  ? "border-[#D4AF37]/45 bg-[#110F0A] text-white"
                  : "border-white/[0.07] bg-[#0B0B0F] text-zinc-400"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Converging Stem into Channel Priorities */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="w-px h-5 bg-gradient-to-b from-white/20 to-white/[0.06]" />
      </div>

      <div className="flex justify-center">
        <div className="px-3.5 py-1.5 rounded-lg border border-white/[0.08] bg-[#09090D] text-[11px] font-mono uppercase tracking-[0.12em] text-zinc-400">
          Channel Strategy Follows
        </div>
      </div>
    </div>
  );
}

/** 02. Understand Buying Behavior */
export function BuyingBehaviorVisual() {
  const rows = [
    { question: "Problem to solve", shapes: "Messaging" },
    { question: "Alternatives weighed", shapes: "Positioning" },
    { question: "Buying triggers", shapes: "Priorities" },
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(rows.length, 2500);

  return (
    <div className="w-full max-w-[390px] mx-auto space-y-2.5 select-none">
      <div className="flex items-center justify-between px-1 text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-500">
        <span>Buyer Insight</span>
        <span>Strategy Output</span>
      </div>

      {rows.map((row, idx) => {
        const focused = activeIdx === null || activeIdx === idx;
        const highlighted = activeIdx === idx;
        return (
          <button
            key={row.question}
            type="button"
            onClick={() =>
              setManualIdx((prev) => (prev === idx ? null : idx))
            }
            className={`w-full flex flex-wrap items-center justify-between gap-2 px-3 sm:px-3.5 py-2.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
              highlighted
                ? "border-[#D4AF37]/50 bg-[#14110A]"
                : focused
                  ? "border-white/[0.1] bg-[#0C0C10]"
                  : "border-white/[0.06] bg-[#08080C] opacity-65"
            }`}
          >
            <span className="text-[12px] sm:text-[12.5px] text-zinc-200 font-medium">
              {row.question}
            </span>
            <span
              className={`text-[11px] sm:text-[11.5px] font-mono px-2 sm:px-2.5 py-1 rounded-md border shrink-0 transition-colors duration-300 ${
                highlighted
                  ? "border-[#E7CB73]/50 bg-[#E7CB73]/10 text-[#E7CB73]"
                  : "border-white/[0.08] bg-[#121217] text-[#E7CB73]/90"
              }`}
            >
              &rarr; {row.shapes}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** 03. Intent Meets Demand Creation */
export function IntentDualEngineVisual() {
  const tracks = [
    {
      label: "Active Intent Capture",
      sub: "Buyers evaluating solutions now",
      badge: "In-Market",
      width: "w-[88%]",
      gold: true,
    },
    {
      label: "Future Demand Creation",
      sub: "Educating buyers before they search",
      badge: "Pre-Search",
      width: "w-[74%]",
      gold: false,
    },
  ];

  return (
    <div className="w-full max-w-[390px] mx-auto space-y-3 select-none">
      {tracks.map((track) => (
        <div
          key={track.label}
          className={`rounded-xl border p-3.5 ${
            track.gold
              ? "border-[#D4AF37]/35 bg-[#110F0A]"
              : "border-white/[0.1] bg-[#0B0B0F]"
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[12.5px] font-medium text-white">
              {track.label}
            </span>
            <span
              className={`text-[10px] font-mono uppercase tracking-[0.12em] px-2 py-0.5 rounded-full border ${
                track.gold
                  ? "border-[#E7CB73]/40 text-[#E7CB73]"
                  : "border-white/[0.12] text-zinc-400"
              }`}
            >
              {track.badge}
            </span>
          </div>
          <p className="text-[11.5px] text-zinc-400 mb-2.5">{track.sub}</p>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className={`h-full rounded-full ${track.width} ${
                track.gold
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#F5E6BA]"
                  : "bg-gradient-to-r from-zinc-500 to-zinc-300"
              }`}
            />
          </div>
        </div>
      ))}

      <div className="flex items-center justify-center gap-2 pt-0.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#E7CB73]">
        <span>Unified Pipeline Flow</span>
      </div>
    </div>
  );
}

/** 04. Integration Over Silos */
export function ConnectedEcosystemVisual() {
  const channels = [
    { name: "Paid", Icon: Zap },
    { name: "Search", Icon: Search },
    { name: "Content", Icon: Layers2 },
    { name: "Distribution", Icon: Send },
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(channels.length, 2200);

  return (
    <div className="w-full max-w-[390px] mx-auto select-none">
      {/* Unified System Hub */}
      <div className="grid grid-cols-2 gap-2.5 mb-3">
        {channels.map(({ name, Icon }, idx) => {
          const isActive = activeIdx === null || activeIdx === idx;
          return (
            <button
              key={name}
              type="button"
              onClick={() =>
                setManualIdx((prev) => (prev === idx ? null : idx))
              }
              className={`flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl border transition-all duration-300 cursor-pointer ${
                activeIdx === idx
                  ? "border-[#E7CB73]/55 bg-[#15120B] text-white"
                  : isActive
                    ? "border-white/[0.1] bg-[#0B0B10] text-zinc-200"
                    : "border-white/[0.06] bg-[#08080C] text-zinc-400"
              }`}
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-[#141419] border border-white/[0.08] text-[#E7CB73] shrink-0">
                <Icon size={12} />
              </span>
              <span className="text-[11.5px] sm:text-[12px] font-medium truncate">
                {name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Reinforcing Core */}
      <div className="flex flex-col items-center">
        <div
          aria-hidden="true"
          className="w-2/3 h-px bg-gradient-to-r from-transparent via-[#E7CB73]/45 to-transparent mb-2.5"
        />
        <div className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#100E09] px-3.5 py-2.5 text-center">
          <span className="text-[11.5px] font-medium text-[#FAF0D7]">
            Shared Positioning, Messaging &amp; Customer Insight
          </span>
        </div>
      </div>
    </div>
  );
}

/** 05. Commercial Outcomes Over Vanity Metrics */
export function CommercialOutcomesVisual() {
  const vanity = ["Impressions", "Clicks", "Raw Traffic"];
  const outcomes = [
    "Audience Quality",
    "Conversion Rate",
    "CAC Efficiency",
    "Qualified Pipeline",
  ];

  return (
    <div className="w-full max-w-[390px] mx-auto space-y-3 select-none">
      {/* Recessed Vanity Layer */}
      <div className="rounded-xl border border-white/[0.06] bg-[#08080B] px-3.5 py-2.5">
        <div className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-zinc-500 mb-2">
          Leading Indicators Only
        </div>
        <div className="flex flex-wrap gap-1.5">
          {vanity.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] text-zinc-500"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Downward Filter Seam */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="w-px h-3.5 bg-gradient-to-b from-white/15 to-[#E7CB73]/70" />
      </div>

      {/* Illuminated Commercial Outcomes Layer */}
      <div className="rounded-xl border border-[#D4AF37]/40 bg-[#120F09] px-3.5 py-3 shadow-[0_8px_28px_rgba(212,175,55,0.08)]">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#E7CB73]">
            What Actually Drives Revenue
          </span>
          <span className="inline-flex text-[#E7CB73]">
            <TrendingUp size={13} />
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {outcomes.map((item) => (
            <div
              key={item}
              className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#0B0A07] border border-[#D4AF37]/25 text-[11px] sm:text-[11.5px] font-medium text-[#FAF0D7] text-center sm:text-left"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ApproachVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <BusinessFoundationVisual />;
    case 1:
      return <BuyingBehaviorVisual />;
    case 2:
      return <IntentDualEngineVisual />;
    case 3:
      return <ConnectedEcosystemVisual />;
    case 4:
    default:
      return <CommercialOutcomesVisual />;
  }
}
