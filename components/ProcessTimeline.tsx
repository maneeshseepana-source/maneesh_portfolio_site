"use client";

import Image from "next/image";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";
import {
  BlueprintGridIcon,
  CompoundCurveIcon,
  DeployVectorIcon,
  DiagnoseLensIcon,
} from "./Icons";

const stageIcons = [
  DiagnoseLensIcon,
  BlueprintGridIcon,
  DeployVectorIcon,
  CompoundCurveIcon,
];

export default function ProcessTimeline() {
  const { title, description, steps, quote, metricsHeading, metrics } =
    siteContent.processTimeline;

  return (
    <section
      id="process"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>{" "}
              {title.suffix}
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.65]">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Architectural 1px Shared-Border 4-Stage Matrix */}
        <Reveal delay={60}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden mb-24">
            {steps.map((step, index) => {
              const Icon = stageIcons[index] ?? DiagnoseLensIcon;
              return (
                <div
                  key={step.title}
                  className="group bg-[#09090C] hover:bg-[#0D0D11] transition-colors duration-300 p-7 md:p-8 flex flex-col justify-between min-h-[230px]"
                >
                  <div className="flex items-center justify-between mb-10">
                    <div className="w-10 h-10 rounded-lg border border-white/[0.08] bg-white/[0.02] group-hover:border-[#D4AF37]/35 transition-colors flex items-center justify-center text-zinc-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] text-zinc-600 group-hover:text-[#E7CB73] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-[26px] text-white tracking-[-0.02em] leading-tight mb-2 group-hover:text-[#E7CB73] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-[13px] md:text-[14px] text-zinc-400 leading-[1.6]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Pull-Quote + Inline Brushed Gold Metrics */}
        <Reveal delay={100}>
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="font-serif font-normal text-[30px] sm:text-[38px] md:text-[44px] text-white leading-[1.12] tracking-[-0.025em] mb-6 text-balance">
              &ldquo;{quote.text}&rdquo;
            </blockquote>

            <div className="inline-flex items-center justify-center gap-2.5 text-[13px] text-zinc-400 mb-14">
              <Image
                src="/maneesh_revamp.png"
                alt="Maneesh Seepana"
                width={24}
                height={24}
                className="w-6 h-6 rounded-full object-cover object-top border border-[#D4AF37]/40 bg-[#101014]"
              />
              <span className="text-white font-medium">{quote.author}</span>
              <span className="text-zinc-600">·</span>
              <span>{quote.role}</span>
            </div>

            <div className="py-10 px-8 rounded-2xl bg-slash-gold-glow">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 max-w-4xl mx-auto">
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
