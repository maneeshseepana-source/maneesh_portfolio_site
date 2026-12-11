"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CircleCheck1Glass,
  CircleX1Glass,
} from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

function splitContrastItem(raw: string): { label: string; detail: string } {
  const idx = raw.indexOf(" - ");
  if (idx === -1) return { label: raw, detail: "" };
  const label = raw.slice(0, idx).trim();
  const detailRaw = raw.slice(idx + 3).trim();
  const detail = detailRaw.charAt(0).toUpperCase() + detailRaw.slice(1);
  return { label, detail };
}

export default function WhatMakesDifferent() {
  const { comparisonTitle, mostAgencies, myDemandEngine } =
    siteContent.whatMakesDifferent;

  return (
    <section
      id="differentiation"
      className="py-12 md:py-24 px-4 sm:px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[940px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
            <h2 className="section-heading">
              <span className="italic font-normal text-slash-gold">
                {comparisonTitle.highlight}
              </span>{" "}
              {comparisonTitle.main}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-3.5 sm:gap-5 items-stretch">
            {/* Left Recessed Card: Most Agencies */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#070709] p-4 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="text-[10px] sm:text-[10.5px] font-mono uppercase tracking-[0.16em] text-zinc-500 mb-1.5 sm:mb-2">
                  {mostAgencies.title}
                </div>
                <h3 className="font-serif text-[23px] sm:text-[28px] text-zinc-400 leading-[1.1] tracking-[-0.02em] mb-1.5 sm:mb-2">
                  {mostAgencies.subtitle}
                </h3>
                <p className="text-[12.5px] sm:text-[13px] text-zinc-500 leading-[1.55] sm:leading-[1.6] max-w-sm mb-4 sm:mb-6">
                  {mostAgencies.description}
                </p>

                <ul className="space-y-2.5 sm:space-y-3.5">
                  {mostAgencies.items.map((item) => {
                    const { label, detail } = splitContrastItem(item);
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 sm:gap-3 text-[12.5px] sm:text-[13px]"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-5 h-5 mt-0.5 opacity-60 shrink-0"
                        >
                          <CircleX1Glass size={18} />
                        </span>
                        <div>
                          <div className="text-zinc-300 font-medium leading-snug mb-0.5">
                            {label}
                          </div>
                          {detail && (
                            <div className="text-[12px] sm:text-[12.5px] text-zinc-500 leading-snug sm:leading-relaxed">
                              {detail}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Right Elevated Card: My Demand Engine */}
            <div className="studio-card-featured rounded-2xl p-4 sm:p-7 relative overflow-hidden flex flex-col justify-between">
              {/* Subtle top ambient gold light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E7CB73]/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-36"
                style={{
                  background:
                    "radial-gradient(ellipse 75% 80% at 50% 0%, rgba(212,175,55,0.09), transparent 75%)",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 sm:gap-3 mb-1.5 sm:mb-2">
                  <span className="text-[10px] sm:text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#E7CB73]">
                    {myDemandEngine.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-full border border-[#D4AF37]/30 bg-[#14110A] text-[9px] sm:text-[9.5px] font-mono uppercase tracking-[0.12em] text-[#E7CB73]/90">
                    1-Year Exclusivity
                  </span>
                </div>

                <h3 className="font-serif italic text-[24px] sm:text-[30px] text-slash-gold leading-[1.1] tracking-[-0.02em] mb-1.5 sm:mb-2">
                  {myDemandEngine.subtitle}
                </h3>
                <p className="text-[12.5px] sm:text-[13px] md:text-[13.5px] text-zinc-300 leading-[1.55] sm:leading-[1.6] max-w-md mb-4 sm:mb-6">
                  {myDemandEngine.description}
                </p>

                <ul className="space-y-2.5 sm:space-y-3.5">
                  {myDemandEngine.items.map((item) => {
                    const { label, detail } = splitContrastItem(item);
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 sm:gap-3 text-[12.5px] sm:text-[13px]"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-5 h-5 mt-0.5 shrink-0 [filter:sepia(0.55)_saturate(1.7)_hue-rotate(-8deg)_brightness(1.06)]"
                        >
                          <CircleCheck1Glass size={18} />
                        </span>
                        <div>
                          <div className="text-white font-medium leading-snug mb-0.5">
                            {label}
                          </div>
                          {detail && (
                            <div className="text-[12px] sm:text-[12.5px] text-zinc-400 leading-snug sm:leading-relaxed">
                              {detail}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative z-10 mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[12px] text-zinc-400">
                  Personally architected &amp; led by{" "}
                  <span className="text-zinc-200">Maneesh Seepana</span>
                </span>
                <Link
                  href={myDemandEngine.ctaHref}
                  className="group inline-flex w-full sm:w-auto min-h-[44px] sm:min-h-0 items-center justify-center gap-2 py-2.5 sm:py-2 px-5 rounded-lg bg-white text-[#050506] text-[13px] sm:text-[12.5px] font-medium btn-gold-hover shrink-0"
                >
                  <span>Book a Call</span>
                  <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={13} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
