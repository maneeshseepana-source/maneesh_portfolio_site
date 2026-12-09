"use client";

import Link from "next/link";
import { ArrowUpRight, Check, X } from "runeicons-react";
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
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-12 md:mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em]">
              <span className="italic font-normal text-slash-gold">
                {comparisonTitle.highlight}
              </span>{" "}
              {comparisonTitle.main}
            </h2>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6 items-stretch">
            {/* Left Recessed Card: Most Agencies */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#070709] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 mb-3">
                  {mostAgencies.title}
                </div>
                <h3 className="font-serif text-[32px] sm:text-[34px] text-zinc-400 leading-[1.08] tracking-[-0.02em] mb-3">
                  {mostAgencies.subtitle}
                </h3>
                <p className="text-[14px] text-zinc-500 leading-[1.65] max-w-sm mb-8">
                  {mostAgencies.description}
                </p>

                <ul className="space-y-5">
                  {mostAgencies.items.map((item) => {
                    const { label, detail } = splitContrastItem(item);
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-3.5 text-[14px]"
                      >
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-white/[0.08] bg-white/[0.02] text-zinc-600 mt-0.5 shrink-0">
                          <X size={11} />
                        </span>
                        <div>
                          <div className="text-zinc-300 font-medium leading-snug mb-0.5">
                            {label}
                          </div>
                          {detail && (
                            <div className="text-[13px] text-zinc-500 leading-relaxed">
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
            <div className="studio-card-featured rounded-2xl p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between">
              {/* Subtle top ambient gold light */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E7CB73]/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-44"
                style={{
                  background:
                    "radial-gradient(ellipse 75% 80% at 50% 0%, rgba(212,175,55,0.09), transparent 75%)",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#E7CB73]">
                    {myDemandEngine.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30 bg-[#14110A] text-[10px] font-mono uppercase tracking-[0.12em] text-[#E7CB73]/90">
                    1-Year Exclusivity
                  </span>
                </div>

                <h3 className="font-serif italic text-[34px] sm:text-[38px] text-slash-gold leading-[1.08] tracking-[-0.02em] mb-3">
                  {myDemandEngine.subtitle}
                </h3>
                <p className="text-[14px] md:text-[15px] text-zinc-300 leading-[1.65] max-w-md mb-8">
                  {myDemandEngine.description}
                </p>

                <ul className="space-y-5">
                  {myDemandEngine.items.map((item) => {
                    const { label, detail } = splitContrastItem(item);
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-3.5 text-[14px]"
                      >
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/[0.12] text-[#E7CB73] mt-0.5 shrink-0">
                          <Check size={11} />
                        </span>
                        <div>
                          <div className="text-white font-medium leading-snug mb-0.5">
                            {label}
                          </div>
                          {detail && (
                            <div className="text-[13px] text-zinc-400 leading-relaxed">
                              {detail}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative z-10 mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[12px] text-zinc-400">
                  Personally architected &amp; led by{" "}
                  <span className="text-zinc-200">Maneesh Seepana</span>
                </span>
                <Link
                  href={myDemandEngine.ctaHref}
                  className="group inline-flex items-center justify-center gap-2 py-2.5 px-6 rounded-lg bg-white text-[#050506] text-[13px] font-medium btn-gold-hover shrink-0"
                >
                  <span>Book a Call</span>
                  <span className="inline-flex transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={14} />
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
