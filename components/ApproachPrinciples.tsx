"use client";

import { useEffect, useState } from "react";
import {
  Check,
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
    manualIdx,
    setManualIdx,
  };
}

/** 01. Business Before Marketing */
export function BusinessFoundationVisual() {
  const foundations = [
    {
      label: "Business Model",
      lens: "ACV, sales cycle length, and unit economics set acquisition guardrails.",
    },
    {
      label: "Positioning",
      lens: "How your product differentiates before a single ad dollar is spent.",
    },
    {
      label: "Target Market",
      lens: "Exact buyer segment and competitive dynamics shaping demand capture.",
    },
    {
      label: "Sales Objectives",
      lens: "Pipeline and revenue targets that dictate channel priorities.",
    },
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(foundations.length, 2600);
  const highlightedIdx = activeIdx ?? 0;

  return (
    <div className="w-full max-w-[420px] mx-auto select-none">
      {/* Top North Star */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl border border-[#E7CB73]/50 bg-gradient-to-b from-[#1A160C] to-[#110E08] shadow-[0_6px_28px_rgba(212,175,55,0.16)]">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-md card-metallic-gold text-[#050506]">
            <Compass size={12} />
          </span>
          <span className="text-[12.5px] font-medium text-[#FAF0D7] tracking-[-0.01em]">
            Business &amp; Sales Objectives
          </span>
        </div>
      </div>

      {/* Animated Vertical Trace */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="relative w-px h-6 bg-white/15 overflow-hidden">
          <div className="absolute inset-x-0 h-3 bg-gradient-to-b from-transparent via-[#F5E6BA] to-transparent animate-timeline-beam" />
        </div>
      </div>

      {/* 4 Strategic Evaluation Nodes */}
      <div className="grid grid-cols-2 gap-2.5">
        {foundations.map((item, idx) => {
          const isFocused = activeIdx === idx;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() =>
                setManualIdx((prev) => (prev === idx ? null : idx))
              }
              aria-pressed={isFocused}
              className={`group relative px-3.5 py-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                isFocused
                  ? "border-[#E7CB73]/60 bg-gradient-to-b from-[#17130A] to-[#0E0C08] shadow-[0_8px_24px_rgba(212,175,55,0.12)]"
                  : "border-white/[0.09] bg-[#0B0B10]/90 hover:border-[#D4AF37]/35"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[12px] font-medium transition-colors ${
                    isFocused ? "text-[#FAF0D7]" : "text-zinc-300"
                  }`}
                >
                  {item.label}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isFocused
                      ? "bg-[#E7CB73] shadow-[0_0_8px_rgba(231,203,115,0.9)]"
                      : "bg-zinc-600"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Diagnostic Lens Readout */}
      <div className="mt-2.5 rounded-xl border border-white/[0.08] bg-[#08080C]/90 px-3.5 py-2.5 min-h-[54px] flex items-center">
        <p className="text-[11.5px] leading-[1.45] text-zinc-300">
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E7CB73] mr-2">
            {foundations[highlightedIdx].label}:
          </span>
          {foundations[highlightedIdx].lens}
        </p>
      </div>

      {/* Converging Trace into Channel Execution */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="w-px h-4 bg-gradient-to-b from-[#D4AF37]/45 to-white/10" />
      </div>

      <div className="flex justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/[0.1] bg-[#09090D] text-[10.5px] font-mono uppercase tracking-[0.14em] text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E7CB73]/80" />
          <span>Channel Strategy Follows</span>
        </div>
      </div>
    </div>
  );
}

/** 02. Understand Buying Behavior */
export function BuyingBehaviorVisual() {
  const rows = [
    {
      signal: "Problem to solve",
      question: "What problems are they trying to solve?",
      shapes: "Messaging",
    },
    {
      signal: "Alternatives weighed",
      question: "What alternatives are they considering?",
      shapes: "Positioning",
    },
    {
      signal: "Buying triggers",
      question: "What influences their buying decisions?",
      shapes: "Priorities",
    },
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(rows.length, 2600);

  return (
    <div className="w-full max-w-[420px] mx-auto space-y-2.5 select-none">
      <div className="flex items-center justify-between px-1 text-[10px] font-mono uppercase tracking-[0.15em] text-zinc-500">
        <span>Customer Signal</span>
        <span>Strategy Output</span>
      </div>

      {rows.map((row, idx) => {
        const highlighted = activeIdx === idx;
        const dimOthers = activeIdx !== null && activeIdx !== idx;
        return (
          <button
            key={row.signal}
            type="button"
            onClick={() =>
              setManualIdx((prev) => (prev === idx ? null : idx))
            }
            aria-pressed={highlighted}
            className={`w-full flex flex-col gap-1.5 px-3.5 py-3 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
              highlighted
                ? "border-[#D4AF37]/55 bg-gradient-to-r from-[#16120A] to-[#0D0C0A] shadow-[0_8px_24px_rgba(212,175,55,0.1)]"
                : dimOthers
                  ? "border-white/[0.06] bg-[#08080C]/85 opacity-70 hover:opacity-100"
                  : "border-white/[0.1] bg-[#0C0C11] hover:border-[#D4AF37]/35"
            }`}
          >
            <div className="w-full flex items-center justify-between gap-2">
              <span className="text-[12.5px] text-white font-medium">
                {row.signal}
              </span>
              <span
                className={`text-[11px] font-mono px-2.5 py-1 rounded-md border shrink-0 transition-colors duration-300 ${
                  highlighted
                    ? "border-[#E7CB73]/55 bg-[#E7CB73]/15 text-[#FAF0D7]"
                    : "border-white/[0.09] bg-[#121218] text-[#E7CB73]/90"
                }`}
              >
                &rarr; {row.shapes}
              </span>
            </div>
            <p
              className={`text-[11.5px] leading-[1.4] transition-colors duration-300 ${
                highlighted ? "text-zinc-300" : "text-zinc-500"
              }`}
            >
              {row.question}
            </p>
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
      sub: "Buyers actively searching for solutions right now",
      badge: "In-Market",
      width: "w-[88%]",
      gold: true,
    },
    {
      label: "Future Demand Creation",
      sub: "Educating audiences before they start actively looking",
      badge: "Pre-Search",
      width: "w-[74%]",
      gold: false,
    },
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(tracks.length, 2800);

  return (
    <div className="w-full max-w-[420px] mx-auto space-y-3 select-none">
      {tracks.map((track, idx) => {
        const focused = activeIdx === idx;
        return (
          <button
            key={track.label}
            type="button"
            onClick={() =>
              setManualIdx((prev) => (prev === idx ? null : idx))
            }
            aria-pressed={focused}
            className={`w-full text-left rounded-xl border p-3.5 sm:p-4 transition-all duration-300 cursor-pointer ${
              track.gold
                ? focused
                  ? "border-[#E7CB73]/60 bg-gradient-to-br from-[#19150B] to-[#0E0C08] shadow-[0_8px_26px_rgba(212,175,55,0.12)]"
                  : "border-[#D4AF37]/35 bg-[#120F09] hover:border-[#E7CB73]/55"
                : focused
                  ? "border-white/30 bg-[#121218]"
                  : "border-white/[0.1] bg-[#0B0B10] hover:border-white/20"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[12.5px] font-medium text-white">
                {track.label}
              </span>
              <span
                className={`text-[10px] font-mono uppercase tracking-[0.12em] px-2.5 py-0.5 rounded-full border shrink-0 ${
                  track.gold
                    ? "border-[#E7CB73]/45 bg-[#E7CB73]/10 text-[#E7CB73]"
                    : "border-white/[0.14] bg-white/[0.04] text-zinc-300"
                }`}
              >
                {track.badge}
              </span>
            </div>
            <p className="text-[11.5px] text-zinc-400 mb-3 leading-[1.4]">
              {track.sub}
            </p>
            <div className="relative h-2 w-full rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${track.width} ${
                  track.gold
                    ? "bg-gradient-to-r from-[#C69F48] via-[#E7CB73] to-[#F7E9C2] animate-funnel-pulse"
                    : "bg-gradient-to-r from-zinc-600 via-zinc-400 to-zinc-200"
                }`}
              />
            </div>
          </button>
        );
      })}

      {/* Convergence Bar */}
      <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0D0B07] px-3.5 py-2.5 flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-mono uppercase tracking-[0.13em] text-[#E7CB73]">
          Combined Horizon
        </span>
        <span className="text-[11.5px] font-medium text-[#FAF0D7]">
          Capture Today + Create Tomorrow
        </span>
      </div>
    </div>
  );
}

/** 04. Integration Over Silos */
export function ConnectedEcosystemVisual() {
  const channels = [
    {
      name: "Paid Acquisition",
      short: "Paid",
      Icon: Zap,
      role: "Captures active demand & validates positioning at speed.",
    },
    {
      name: "Search",
      short: "Search",
      Icon: Search,
      role: "Intercepts high-intent evaluation & compounds organic discovery.",
    },
    {
      name: "Content",
      short: "Content",
      Icon: Layers2,
      role: "Clarifies product value & equips buyers across every touchpoint.",
    },
    {
      name: "Distribution",
      short: "Distribution",
      Icon: Send,
      role: "Turns insights and assets into consistent market visibility.",
    },
  ];
  const { activeIdx, setManualIdx } = useCycleIndex(channels.length, 2400);
  const currentIdx = activeIdx ?? 0;

  return (
    <div className="w-full max-w-[420px] mx-auto select-none">
      {/* 2x2 Connected Node Grid */}
      <div className="grid grid-cols-2 gap-2.5 mb-3">
        {channels.map(({ short, Icon }, idx) => {
          const isFocused = activeIdx === idx;
          return (
            <button
              key={short}
              type="button"
              onClick={() =>
                setManualIdx((prev) => (prev === idx ? null : idx))
              }
              aria-pressed={isFocused}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                isFocused
                  ? "border-[#E7CB73]/60 bg-gradient-to-br from-[#17130A] to-[#0D0B08] text-white shadow-[0_8px_24px_rgba(212,175,55,0.12)]"
                  : "border-white/[0.09] bg-[#0B0B10] text-zinc-200 hover:border-[#D4AF37]/35"
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-7 h-7 rounded-lg shrink-0 transition-all duration-300 ${
                  isFocused
                    ? "card-metallic-gold text-[#050506]"
                    : "bg-[#14141B] border border-white/[0.09] text-[#E7CB73]"
                }`}
              >
                <Icon size={13} />
              </span>
              <span className="text-[12px] font-medium truncate">{short}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Circuit Connector */}
      <div
        aria-hidden="true"
        className="relative h-px w-full bg-white/[0.08] overflow-hidden mb-3"
      >
        <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#E7CB73] to-transparent animate-circuit-right" />
      </div>

      {/* Reinforcing Ecosystem Core */}
      <div className="rounded-xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#131009] to-[#0B0906] px-4 py-3 text-center shadow-[0_8px_28px_rgba(212,175,55,0.08)]">
        <div className="text-[11.5px] font-medium text-[#FAF0D7] mb-1">
          Shared Positioning, Messaging &amp; Customer Insight
        </div>
        <p className="text-[11px] text-zinc-400 leading-[1.4]">
          <span className="text-[#E7CB73] font-medium">
            {channels[currentIdx].name}:
          </span>{" "}
          {channels[currentIdx].role}
        </p>
      </div>
    </div>
  );
}

/** 05. Commercial Outcomes Over Vanity Metrics */
export function CommercialOutcomesVisual() {
  const vanity = ["Impressions", "Clicks", "Raw Traffic", "Engagement"];
  const outcomes = [
    "Audience Quality",
    "Conversion Performance",
    "Acquisition Efficiency",
    "Qualified Sales Pipeline",
  ];

  return (
    <div className="w-full max-w-[420px] mx-auto space-y-3 select-none">
      {/* Recessed Vanity Layer */}
      <div className="rounded-xl border border-white/[0.06] bg-[#08080C] px-3.5 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9.5px] font-mono uppercase tracking-[0.14em] text-zinc-500">
            Leading Indicators Only
          </span>
          <span className="text-[9.5px] font-mono text-zinc-600">
            Surface Layer
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {vanity.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md bg-white/[0.025] border border-white/[0.06] text-[11px] text-zinc-500"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Vertical Gold Signal Filter */}
      <div className="flex justify-center" aria-hidden="true">
        <div className="relative w-px h-5 bg-white/15 overflow-hidden">
          <div className="absolute inset-x-0 h-3 bg-gradient-to-b from-transparent via-[#E7CB73] to-transparent animate-timeline-beam" />
        </div>
      </div>

      {/* Illuminated Commercial Outcomes Layer */}
      <div className="rounded-xl border border-[#D4AF37]/45 bg-gradient-to-b from-[#17130A] to-[#0D0B07] px-3.5 py-3.5 shadow-[0_10px_32px_rgba(212,175,55,0.1)]">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#E7CB73]">
            Commercial Growth Impact
          </span>
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md card-metallic-gold text-[#050506]">
            <TrendingUp size={12} />
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {outcomes.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-[#090806]/90 border border-[#D4AF37]/25 text-[11.5px] font-medium text-[#FAF0D7]"
            >
              <span className="inline-flex shrink-0 text-[#E7CB73]">
                <Check size={12} />
              </span>
              <span className="leading-tight">{item}</span>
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
