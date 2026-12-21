"use client";

import { useEffect, useState } from "react";
import { Layers2, Search, Send, TrendingUp, Zap } from "runeicons-react";

function useInteractiveIndex(length: number, intervalMs: number) {
  const [autoIdx, setAutoIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pinnedIdx, setPinnedIdx] = useState<number | null>(null);

  const isManual = hoveredIdx !== null || pinnedIdx !== null;

  useEffect(() => {
    if (isManual || length <= 1 || typeof window === "undefined") return;
    const isDesktop = window.innerWidth >= 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDesktop || reduced) return;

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

/** 01. Business Before Marketing */
export function BusinessFoundationVisual() {
  const foundations = [
    {
      label: "Business Model",
      detail: "Unit economics & sales cycle define acquisition guardrails",
    },
    {
      label: "Positioning",
      detail: "Differentiation settles before channel spend begins",
    },
    {
      label: "Target Market",
      detail: "Competitive landscape shapes where demand is won",
    },
    {
      label: "Sales Objectives",
      detail: "Revenue targets dictate what marketing must deliver",
    },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    foundations.length,
    2200
  );
  const activeItem = activeIdx !== null ? foundations[activeIdx] : null;

  return (
    <div
      className="relative w-full flex flex-col justify-center px-1 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[350px] mx-auto">
        <div className="flex justify-center">
          <div className="px-3.5 py-1.5 rounded-lg border border-[#D4AF37]/45 bg-[#12100A] shadow-[0_0_20px_rgba(212,175,55,0.1)] text-[11.5px] font-medium text-[#FAF0D7]">
            Business &amp; Sales Objectives
          </div>
        </div>

        <div className="flex justify-center" aria-hidden="true">
          <div className="w-px h-4 bg-gradient-to-b from-[#D4AF37]/50 to-white/15" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {foundations.map((item, idx) => {
            const isActive = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isActive;

            return (
              <button
                key={item.label}
                type="button"
                {...bindItem(idx)}
                className={`px-3 py-2.5 rounded-lg border text-[11.5px] font-medium text-center transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "border-[#D4AF37]/55 bg-[#12100A] text-[#FAF0D7] shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                    : "border-white/[0.08] bg-[#0B0B0F] text-zinc-300 hover:border-white/[0.16]"
                } ${isDimmed ? "opacity-55" : "opacity-100"}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex justify-center" aria-hidden="true">
          <div className="w-px h-4 bg-gradient-to-b from-white/15 to-white/[0.06]" />
        </div>

        <div className="flex justify-center">
          <div className="px-3.5 py-1.5 rounded-lg border border-white/[0.08] bg-[#0B0B0F] text-[10.5px] font-mono uppercase tracking-[0.12em] text-zinc-400">
            Channel Strategy Follows
          </div>
        </div>
      </div>

      <div className="hidden sm:flex h-4 mt-4 items-center justify-center text-[11px] text-center">
        {activeItem && (
          <span
            key={activeItem.label}
            className="animate-silver-to-gold-fade truncate max-w-[340px]"
          >
            {activeItem.detail}
          </span>
        )}
      </div>
    </div>
  );
}

/** 02. Understand Buying Behavior */
export function BuyingBehaviorVisual() {
  const rows = [
    {
      signal: "Problem to solve",
      shapes: "Messaging",
      question: "What problems are buyers trying to solve?",
    },
    {
      signal: "Alternatives weighed",
      shapes: "Positioning",
      question: "What alternatives are they actively comparing?",
    },
    {
      signal: "Buying triggers",
      shapes: "Priorities",
      question: "What influences their final buying decisions?",
    },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    rows.length,
    2200
  );
  const activeRow = activeIdx !== null ? rows[activeIdx] : null;

  return (
    <div
      className="relative w-full flex flex-col justify-center px-1 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[360px] mx-auto space-y-2">
        <div className="flex items-center justify-between px-1 text-[9.5px] font-mono uppercase tracking-[0.12em] text-zinc-500">
          <span>Buyer Insight</span>
          <span>Strategy Focus</span>
        </div>

        {rows.map((row, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <button
              key={row.signal}
              type="button"
              {...bindItem(idx)}
              className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-left transition-all duration-200 cursor-pointer ${
                isActive
                  ? "border-[#D4AF37]/55 bg-[#12100A] shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                  : "border-white/[0.08] bg-[#0B0B0F] hover:border-white/[0.16]"
              } ${isDimmed ? "opacity-55" : "opacity-100"}`}
            >
              <span
                className={`text-[12px] font-medium ${
                  isActive ? "text-white" : "text-zinc-300"
                }`}
              >
                {row.signal}
              </span>
              <span
                className={`text-[10.5px] font-mono px-2 py-0.5 rounded border shrink-0 transition-colors duration-200 ${
                  isActive
                    ? "border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#E7CB73]"
                    : "border-white/[0.08] bg-[#121217] text-zinc-400"
                }`}
              >
                &rarr; {row.shapes}
              </span>
            </button>
          );
        })}
      </div>

      <div className="hidden sm:flex h-4 mt-4 items-center justify-center text-[11px] text-center">
        {activeRow && (
          <span
            key={activeRow.signal}
            className="animate-silver-to-gold-fade truncate max-w-[340px]"
          >
            {activeRow.question}
          </span>
        )}
      </div>
    </div>
  );
}

/** 03. Intent Meets Demand Creation */
export function IntentDualEngineVisual() {
  const tracks = [
    {
      label: "Active Intent Capture",
      sub: "Buyers actively searching for a solution",
      badge: "In-Market",
      width: "88%",
      isGold: true,
      detail: "Captures high-intent buyers evaluating options today",
    },
    {
      label: "Future Demand Creation",
      sub: "Audiences understanding the problem early",
      badge: "Pre-Search",
      width: "72%",
      isGold: false,
      detail: "Builds category trust before active search starts",
    },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    tracks.length,
    2400
  );
  const activeTrack = activeIdx !== null ? tracks[activeIdx] : null;

  return (
    <div
      className="relative w-full flex flex-col justify-center px-1 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[360px] mx-auto space-y-2.5">
        {tracks.map((track, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <button
              key={track.label}
              type="button"
              {...bindItem(idx)}
              className={`w-full text-left rounded-xl border p-3.5 transition-all duration-200 cursor-pointer ${
                isActive
                  ? track.isGold
                    ? "border-[#D4AF37]/55 bg-[#12100A] shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                    : "border-white/25 bg-[#111116]"
                  : "border-white/[0.08] bg-[#0B0B0F] hover:border-white/[0.16]"
              } ${isDimmed ? "opacity-55" : "opacity-100"}`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`text-[12px] font-medium ${
                    track.isGold ? "text-[#FAF0D7]" : "text-zinc-200"
                  }`}
                >
                  {track.label}
                </span>
                <span
                  className={`font-mono text-[9.5px] uppercase tracking-wider px-2 py-0.5 rounded border ${
                    track.isGold
                      ? "border-[#D4AF37]/40 text-[#E7CB73]"
                      : "border-white/[0.1] text-zinc-400"
                  }`}
                >
                  {track.badge}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400 mb-2.5">{track.sub}</p>
              <div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
                <div
                  style={{ width: track.width }}
                  className={`h-full rounded-full transition-opacity duration-200 ${
                    track.isGold
                      ? "animate-soft-breathe bg-gradient-to-r from-[#D4AF37] to-[#F5E6BA]"
                      : "animate-funnel-pulse origin-left bg-gradient-to-r from-zinc-500/75 to-zinc-300/80"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="hidden sm:flex h-4 mt-4 items-center justify-center text-[11px] text-center">
        {activeTrack && (
          <span
            key={activeTrack.label}
            className={`truncate max-w-[340px] ${
              activeTrack.isGold
                ? "animate-silver-to-gold-fade"
                : "animate-silver-to-warm-fade"
            }`}
          >
            {activeTrack.detail}
          </span>
        )}
      </div>
    </div>
  );
}

/** 04. Integration Over Silos */
export function ConnectedEcosystemVisual() {
  const channels = [
    {
      name: "Paid",
      Icon: Zap,
      detail: "Accelerates reach using insights from search & content",
    },
    {
      name: "Search",
      Icon: Search,
      detail: "Captures active buying intent and real buyer language",
    },
    {
      name: "Content",
      Icon: Layers2,
      detail: "Strengthens positioning across every evaluation stage",
    },
    {
      name: "Distribution",
      Icon: Send,
      detail: "Compounds visibility across buyer-relevant touchpoints",
    },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    channels.length,
    2200
  );
  const activeChannel = activeIdx !== null ? channels[activeIdx] : null;

  return (
    <div
      className="relative w-full flex flex-col justify-center px-1 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[350px] mx-auto">
        <div className="grid grid-cols-2 gap-2.5">
          {channels.map(({ name, Icon }, idx) => {
            const isActive = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isActive;

            return (
              <button
                key={name}
                type="button"
                {...bindItem(idx)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-left transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "border-[#D4AF37]/55 bg-[#12100A] shadow-[0_0_18px_rgba(212,175,55,0.1)]"
                    : "border-white/[0.08] bg-[#0B0B0F] hover:border-white/[0.16]"
                } ${isDimmed ? "opacity-55" : "opacity-100"}`}
              >
                <span
                  className={`inline-flex items-center justify-center w-6 h-6 rounded-md border shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "border-[#D4AF37]/45 bg-[#D4AF37]/15 text-[#E7CB73]"
                      : "border-white/[0.08] bg-[#141419] text-[#E7CB73]/85"
                  }`}
                >
                  <Icon size={12} />
                </span>
                <span
                  className={`text-[12px] font-medium ${
                    isActive ? "text-white" : "text-zinc-300"
                  }`}
                >
                  {name}
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-hidden="true"
          className="relative h-px w-full bg-white/[0.08] my-3 overflow-hidden"
        >
          <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#E7CB73]/80 to-transparent animate-circuit-right" />
        </div>

        <div className="rounded-lg border border-[#D4AF37]/30 bg-[#100E09] px-3.5 py-2 text-center">
          <span className="text-[11px] font-medium text-[#FAF0D7]">
            Shared Positioning, Messaging &amp; Customer Insight
          </span>
        </div>
      </div>

      <div className="hidden sm:flex h-4 mt-4 items-center justify-center text-[11px] text-center">
        {activeChannel && (
          <span
            key={activeChannel.name}
            className="animate-silver-to-gold-fade truncate max-w-[340px]"
          >
            {activeChannel.detail}
          </span>
        )}
      </div>
    </div>
  );
}

/** 05. Commercial Outcomes Over Vanity Metrics */
export function CommercialOutcomesVisual() {
  const vanity = ["Impressions", "Clicks", "Traffic", "Engagement"];
  const outcomes = [
    {
      label: "Audience Quality",
      detail: "Right-fit buyers matching your target ICP",
    },
    {
      label: "Conversion Rate",
      detail: "Interest turning cleanly into qualified pipeline",
    },
    {
      label: "Acquisition Efficiency",
      detail: "Sustainable CAC across paid and organic growth",
    },
    {
      label: "Qualified Pipeline",
      detail: "Commercial opportunities that drive real revenue",
    },
  ];

  const { activeIdx, bindItem, onContainerLeave } = useInteractiveIndex(
    outcomes.length,
    2200
  );
  const activeOutcome = activeIdx !== null ? outcomes[activeIdx] : null;

  return (
    <div
      className="relative w-full flex flex-col justify-center px-1 sm:px-6"
      onMouseLeave={onContainerLeave}
    >
      <div className="w-full max-w-[360px] mx-auto space-y-2.5">
        <div className="rounded-lg border border-white/[0.06] bg-[#08080B] px-3 py-2">
          <div className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-zinc-500 mb-1.5">
            Leading Indicators
          </div>
          <div className="flex flex-wrap gap-1.5">
            {vanity.map((item) => (
              <span
                key={item}
                className="px-2 py-0.5 rounded bg-white/[0.025] border border-white/[0.06] text-[10.5px] text-zinc-500"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex justify-center" aria-hidden="true">
          <div className="w-px h-3 bg-gradient-to-b from-white/15 to-[#E7CB73]/60" />
        </div>

        <div className="rounded-xl border border-[#D4AF37]/35 bg-[#110F09] p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#E7CB73]">
              Commercial Outcomes
            </span>
            <span className="inline-flex text-[#E7CB73]">
              <TrendingUp size={12} />
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {outcomes.map((item, idx) => {
              const isActive = activeIdx === idx;
              const isDimmed = activeIdx !== null && !isActive;

              return (
                <button
                  key={item.label}
                  type="button"
                  {...bindItem(idx)}
                  className={`px-2.5 py-1.5 rounded-md border text-[11px] font-medium text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "border-[#E7CB73]/60 bg-[#1A150B] text-white"
                      : "border-[#D4AF37]/25 bg-[#0A0906] text-[#FAF0D7] hover:border-[#D4AF37]/45"
                  } ${isDimmed ? "opacity-60" : "opacity-100"}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="hidden sm:flex h-4 mt-4 items-center justify-center text-[11px] text-center">
        {activeOutcome && (
          <span
            key={activeOutcome.label}
            className="animate-silver-to-gold-fade truncate max-w-[340px]"
          >
            {activeOutcome.detail}
          </span>
        )}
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
