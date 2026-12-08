"use client";

import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function WhatDemandDelivers() {
  const { title, subtitle, pillars, quote, stats } =
    siteContent.whatDemandDelivers;

  return (
    <section
      id="philosophy"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-12 lg:gap-20 items-start">
        {/* Left: Sticky Editorial Title */}
        <Reveal className="lg:sticky lg:top-28">
          <div>
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.65] max-w-md">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* Right: Clean Hairline-Divided Thesis + Core Principle */}
        <Reveal delay={80}>
          <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {pillars.map((item, idx) => (
              <div
                key={item.title}
                className="py-8 first:pt-7 flex flex-col sm:flex-row gap-4 sm:gap-8"
              >
                <span className="font-mono text-[11px] tracking-[0.16em] text-zinc-500 pt-1 shrink-0">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[17px] font-medium text-white tracking-[-0.01em] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.7]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Core Principle Editorial Pull-Quote */}
            <div className="py-9">
              <div className="pl-5 border-l-2 border-[#D4AF37]/80 mb-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E7CB73] mb-3">
                  Core Principle
                </p>
                <blockquote className="font-serif italic text-[26px] md:text-[32px] text-white leading-[1.2] tracking-[-0.02em]">
                  &ldquo;{quote}&rdquo;
                </blockquote>
              </div>

              <div className="flex flex-wrap items-center gap-10 pl-5">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <span className="text-[22px] font-medium text-slash-gold tracking-[-0.02em]">
                      {stat.value}
                    </span>
                    <span className="ml-2.5 text-[12px] text-zinc-500">
                      {stat.label}
                    </span>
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
