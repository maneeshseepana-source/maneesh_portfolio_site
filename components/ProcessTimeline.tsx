"use client";

import { CheckCircle2, Compass, Layers, LineChart, Rocket } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function ProcessTimeline() {
  const { title, description, steps, quote, metrics } =
    siteContent.processTimeline;

  const renderStepGraphic = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="space-y-2 w-full">
            <div className="flex items-center justify-between text-[10px] text-zinc-400">
              <span>Positioning Audit</span>
              <span className="text-emerald-400">Mapped</span>
            </div>
            <div className="rounded-lg bg-[#141418] border border-white/[0.07] group-hover:border-[#D4AF37]/25 transition-colors p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-3.5 h-3.5 text-zinc-300 group-hover:text-[#E7CB73] transition-colors" />
                <span className="text-[11px] text-zinc-200">
                  Buyer Intent Gaps
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400">01</span>
            </div>
            <div className="rounded-lg bg-[#141418] border border-white/[0.07] p-2.5 flex items-center justify-between">
              <span className="text-[11px] text-zinc-400">
                Pipeline Baseline
              </span>
              <span className="text-[10px] font-mono text-zinc-500">Ready</span>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-2 w-full">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] text-zinc-300">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>Blueprint Locked</span>
            </div>
            <div className="rounded-lg bg-[#141418] border border-white/[0.07] group-hover:border-[#D4AF37]/25 transition-colors p-3 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-medium text-white">
                  Revenue Architecture
                </div>
                <div className="text-[10px] text-zinc-500 mt-0.5">
                  Search + Narrative + Capture
                </div>
              </div>
              <Layers className="w-4 h-4 text-zinc-300 group-hover:text-[#E7CB73] transition-colors" />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-2 w-full">
            <div className="rounded-lg bg-[#141418] border border-white/[0.07] p-2.5 flex items-center justify-between">
              <span className="text-[11px] text-zinc-200">Buyer-Intent SEO</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-lg bg-[#141418] border border-white/[0.07] p-2.5 flex items-center justify-between">
              <span className="text-[11px] text-zinc-200">
                Authority Content
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-lg bg-[#141418] border border-white/[0.07] p-2.5 flex items-center justify-between">
              <span className="text-[11px] text-zinc-200">
                Video Storytelling
              </span>
              <Rocket className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#E7CB73] transition-colors" />
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full flex flex-col justify-between h-full">
            <div className="flex items-center justify-between text-[10px] text-zinc-400 mb-3">
              <span>Pipeline Signals</span>
              <LineChart className="w-3.5 h-3.5 text-zinc-300 group-hover:text-[#E7CB73] transition-colors" />
            </div>
            <div className="flex items-end gap-1.5 h-16">
              {[32, 46, 58, 74, 94].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-sm transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    background:
                      idx >= 3
                        ? "linear-gradient(180deg, rgba(231,203,115,0.72), rgba(212,175,55,0.2))"
                        : "rgba(255,255,255,0.12)",
                  }}
                />
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="process"
      className="py-20 md:py-28 px-6 bg-[#08080A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered Header */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[44px] md:text-[58px] text-white leading-[0.98] tracking-[-0.03em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal">{title.highlight}</span>
              <br />
              {title.suffix}
            </h2>
            <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] font-light max-w-md mx-auto">
              {description}
            </p>
          </div>
        </Reveal>

        {/* 4-Card Modern Execution Showcase */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24 md:mb-28">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 70}>
              <div className="group studio-card rounded-2xl p-5 flex flex-col justify-between min-h-[250px] h-full">
                <div className="h-36 rounded-xl bg-[#0A0A0D] border border-white/[0.06] p-3.5 flex items-center justify-center mb-5">
                  {renderStepGraphic(index)}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h3 className="text-[15px] font-medium text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.01em]">
                      {step.title}
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-500 group-hover:text-[#D4AF37] transition-colors">
                      {step.step}
                    </span>
                  </div>
                  <p className="text-[13px] text-zinc-400 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Editorial Pull-Quote + 4 Horizontal Metrics */}
        <Reveal>
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="font-serif font-normal text-[30px] sm:text-[38px] md:text-[44px] text-white leading-[1.12] tracking-[-0.025em] mb-6 text-balance">
              &ldquo;{quote.text}&rdquo;
            </blockquote>

            <div className="inline-flex items-center gap-2.5 text-[12px] text-zinc-400 mb-6">
              <span className="w-5 h-5 rounded-full bg-white/[0.1] border border-[#D4AF37]/30 flex items-center justify-center text-[10px] font-serif text-[#E7CB73]">
                M
              </span>
              <span className="text-white font-medium">{quote.author}</span>
              <span className="text-zinc-500">{quote.role}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 mb-12">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
              <span className="w-5 h-1 rounded-full bg-[#D4AF37]/80" />
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            </div>

            <div className="relative py-8 px-4 rounded-2xl bg-slash-gold-glow">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                {metrics.map((metric) => (
                  <div key={metric.label} className="group text-center">
                    <div className="text-[34px] md:text-[42px] font-medium text-slash-gold tracking-[-0.03em] leading-none mb-2 transition-transform duration-300 group-hover:scale-[1.03]">
                      {metric.value}
                    </div>
                    <div className="text-[12px] text-zinc-400 font-light">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
