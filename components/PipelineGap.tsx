"use client";

import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

function TrafficLeakVisual() {
  const stages = [
    {
      label: "Website Visitors",
      widthClass: "w-full",
      barWidth: "92%",
      isGold: false,
      delay: "0s",
    },
    {
      label: "Page Engagement",
      widthClass: "w-[84%] mx-auto",
      barWidth: "62%",
      isGold: false,
      delay: "0.45s",
    },
    {
      label: "Sales Opportunities",
      widthClass: "w-[68%] mx-auto",
      barWidth: "10%",
      isGold: true,
      delay: "0.9s",
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex flex-col justify-center px-5 sm:px-7"
    >
      <div className="w-full max-w-[330px] mx-auto space-y-2.5">
        {stages.map((stage) => (
          <div
            key={stage.label}
            className={`${stage.widthClass} rounded-lg border border-white/[0.08] bg-[#0B0B0F] px-3 py-2`}
          >
            <div className="flex items-center justify-between text-[10.5px] mb-1.5">
              <span
                className={
                  stage.isGold ? "text-[#E7CB73] font-medium" : "text-zinc-400"
                }
              >
                {stage.label}
              </span>
              <span
                className={`font-mono text-[9.5px] uppercase tracking-wider ${
                  stage.isGold ? "text-[#E7CB73]/80" : "text-zinc-600"
                }`}
              >
                {stage.isGold ? "Trickle" : "High"}
              </span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-white/[0.04] overflow-hidden">
              <div
                style={{ width: stage.barWidth, animationDelay: stage.delay }}
                className={`h-full rounded-full ${
                  stage.isGold
                    ? "animate-soft-breathe bg-gradient-to-r from-[#D4AF37] to-[#F5E6BA] shadow-[0_0_10px_rgba(231,203,115,0.4)]"
                    : "animate-funnel-pulse origin-left bg-gradient-to-r from-zinc-500/70 to-zinc-300/75"
                }`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DisconnectedChannelsVisual() {
  const islands = [
    {
      channel: "Paid Ads",
      metric: "Clicks",
      style: "-rotate-3 -translate-y-2",
      delay: "0s",
    },
    {
      channel: "SEO",
      metric: "Rankings",
      style: "rotate-2 translate-y-2",
      delay: "1.1s",
    },
    {
      channel: "Content",
      metric: "Posts",
      style: "rotate-3 -translate-y-1",
      delay: "2.2s",
    },
    {
      channel: "Social",
      metric: "Views",
      style: "-rotate-2 translate-y-2",
      delay: "3.3s",
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex items-center justify-center px-3"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-[360px]">
        {islands.map((item) => (
          <div
            key={item.channel}
            style={{ animationDelay: item.delay }}
            className={`animate-float-gentle ${item.style} rounded-lg border border-white/[0.1] bg-gradient-to-b from-[#14141A] to-[#0A0A0D] px-3 py-3 shadow-[0_12px_26px_rgba(0,0,0,0.6)] group-hover:border-white/[0.18] transition-colors duration-300`}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10.5px] font-medium text-zinc-200 truncate">
                {item.channel}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 shrink-0" />
            </div>
            <div className="text-[9.5px] font-mono uppercase tracking-[0.08em] text-zinc-500 mb-2">
              {item.metric}
            </div>
            <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-white/20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InconsistentPipelineVisual() {
  const months = [
    { label: "Jan", height: "86%", strong: true, delay: "0s" },
    { label: "Feb", height: "14%", strong: false, delay: "0.3s" },
    { label: "Mar", height: "9%", strong: false, delay: "0.6s" },
    { label: "Apr", height: "78%", strong: true, delay: "0.9s" },
    { label: "May", height: "12%", strong: false, delay: "1.2s" },
    { label: "Jun", height: "88%", strong: true, delay: "1.5s" },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex flex-col justify-end px-6 sm:px-8 pb-3 pt-4"
    >
      <div className="w-full max-w-[320px] mx-auto">
        <div className="h-[96px] flex items-end gap-3.5 border-b border-white/[0.1] pb-2">
          {months.map((m) => (
            <div
              key={m.label}
              style={{ height: m.height, animationDelay: m.delay }}
              className={`flex-1 rounded-t-md transition-all duration-300 ${
                m.strong
                  ? "animate-soft-breathe border-t border-x border-[#F5E6BA]/50 bg-gradient-to-b from-[#E7CB73]/90 via-[#D4AF37]/40 to-[#D4AF37]/5"
                  : "border-t border-x border-white/[0.08] bg-white/[0.04]"
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-6 gap-3.5 pt-2 text-center">
          {months.map((m) => (
            <span
              key={m.label}
              className={`text-[10px] font-mono ${
                m.strong ? "text-[#E7CB73]/90" : "text-zinc-600"
              }`}
            >
              {m.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function RisingCostsVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full flex flex-col justify-center px-6 sm:px-8"
    >
      <div className="w-full max-w-[320px] mx-auto space-y-5">
        {/* Top Meter: Rising Marketing & CAC Spend */}
        <div>
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span className="text-zinc-200 font-medium">Marketing Spend</span>
            <span className="text-[#E7CB73] text-[10px] font-mono tracking-wider uppercase">
              Rising
            </span>
          </div>
          <div className="relative h-3.5 w-full rounded-full bg-white/[0.05] border border-white/[0.08] overflow-hidden p-[2px]">
            <div className="animate-cac-surge origin-left h-full w-full rounded-full bg-gradient-to-r from-[#A88435] via-[#D4AF37] to-[#F5E6BA]" />
          </div>
        </div>

        {/* Bottom Meter: Flat New Customer Acquisition */}
        <div>
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span className="text-zinc-400">Customers Acquired</span>
            <span className="text-zinc-500 text-[10px] font-mono tracking-wider uppercase">
              Stagnant
            </span>
          </div>
          <div className="relative h-3.5 w-full rounded-full bg-white/[0.04] border border-white/[0.06] overflow-hidden p-[2px]">
            <div className="animate-returns-stall origin-left h-full w-full rounded-full bg-gradient-to-r from-zinc-600 to-zinc-400" />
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
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em]">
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

        {/* Architectural 2x2 Visual Storytelling Matrix */}
        <Reveal delay={70}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden">
            {items.map((item, idx) => (
              <div
                key={item.number}
                className="group bg-[#08080B] hover:bg-[#0B0B0F] transition-colors duration-300 p-7 sm:p-8 md:p-10 flex flex-col justify-between gap-7"
              >
                {/* Open Sculptural Visual Canvas */}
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
