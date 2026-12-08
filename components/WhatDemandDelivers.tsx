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
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.65]">
              {subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-stretch">
          {/* Left: Structured Editorial Thesis */}
          <Reveal delay={60}>
            <div className="studio-card rounded-xl divide-y divide-white/[0.08] h-full flex flex-col justify-between">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="p-7 md:p-8 flex-1 flex flex-col justify-center"
                >
                  <h3 className="text-[17px] font-medium text-white tracking-[-0.01em] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: Highlight Principle + Key Stats */}
          <Reveal delay={140}>
            <div className="studio-card-featured rounded-xl p-7 md:p-8 h-full flex flex-col justify-between gap-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E7CB73] mb-4">
                  Core Principle
                </p>
                <blockquote className="font-serif italic text-[28px] md:text-[34px] text-white leading-[1.18] tracking-[-0.02em]">
                  &ldquo;{quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[28px] md:text-[32px] font-medium text-slash-gold tracking-[-0.03em] leading-none mb-1.5">
                      {stat.value}
                    </div>
                    <div className="text-[12px] text-zinc-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
