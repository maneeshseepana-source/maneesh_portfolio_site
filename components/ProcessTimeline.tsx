"use client";

import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function ProcessTimeline() {
  const { title, description, steps, quote, metrics } =
    siteContent.processTimeline;

  return (
    <section
      id="process"
      className="py-24 md:py-32 px-6 bg-[#08080A] border-t border-white/[0.07]"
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

        {/* Clean 4-Column Cadence Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 70}>
              <div className="group studio-card rounded-xl p-7 h-full flex flex-col justify-between">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-500 group-hover:text-[#E7CB73] transition-colors mb-4">
                    {step.label}
                  </span>
                  <h3 className="font-serif font-normal text-[28px] text-white tracking-[-0.02em] leading-[1.15] mb-3">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[14px] text-zinc-400 leading-[1.6]">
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

            <p className="text-[13px] text-zinc-400 mb-12">
              <span className="text-white font-medium">{quote.author}</span>
              <span className="mx-2 text-zinc-600">·</span>
              <span>{quote.role}</span>
            </p>

            <div className="py-8 px-4 rounded-2xl bg-slash-gold-glow">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                {metrics.map((metric) => (
                  <div key={metric.label} className="text-center">
                    <div className="text-[36px] md:text-[44px] font-medium text-slash-gold tracking-[-0.03em] leading-none mb-2">
                      {metric.value}
                    </div>
                    <div className="text-[12px] text-zinc-400">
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
