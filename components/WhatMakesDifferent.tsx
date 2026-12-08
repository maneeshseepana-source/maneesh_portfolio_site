"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ShieldCheck, X } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function WhatMakesDifferent() {
  const {
    accordionTitle,
    accordionSubtitle,
    pillars,
    comparisonTitle,
    mostAgencies,
    myDemandEngine,
  } = siteContent.whatMakesDifferent;

  const [activeIndex, setActiveIndex] = useState(0);
  const activePillar = pillars[activeIndex] ?? pillars[0];

  return (
    <section
      id="differentiation"
      className="py-20 md:py-28 px-6 bg-[#08080A] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* PART A: Interactive Split Diagram + Accordion */}
        <div className="mb-24 md:mb-32">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-serif font-normal text-[44px] md:text-[58px] text-white leading-[0.98] tracking-[-0.03em] mb-4">
                {accordionTitle.main}{" "}
                <span className="italic font-normal">
                  {accordionTitle.highlight}
                </span>
              </h2>
              <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] font-light max-w-lg mx-auto">
                {accordionSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
            {/* Left: Dynamic Architectural Node Diagram */}
            <Reveal delay={80}>
              <div className="studio-card rounded-2xl p-6 md:p-8 min-h-[340px] flex flex-col justify-between overflow-hidden">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span className="text-[#E7CB73]/90">{activePillar.code}</span>
                  <span className="inline-flex items-center gap-1.5 text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {activePillar.status}
                  </span>
                </div>

                {/* Animated hub & nodes when switching accordion item */}
                <div
                  key={activePillar.code}
                  className="my-auto py-6 flex flex-col items-center animate-fade-up"
                  style={{ animationDuration: "380ms" }}
                >
                  <div className="px-4 py-2 rounded-lg bg-[#1A1A20] border border-white/[0.12] text-[12px] font-medium text-white shadow-lg mb-4">
                    Qualified Pipeline
                  </div>

                  <div className="w-px h-5 bg-gradient-to-b from-white/20 to-[#D4AF37]/50" />

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#08080A] text-[12px] font-medium shadow-[0_0_25px_rgba(212,175,55,0.18)] mb-4">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="font-serif text-[14px]">Maneesh</span>
                    <span className="text-zinc-600">·</span>
                    <span>Demand Engine</span>
                  </div>

                  <div className="w-48 h-px bg-white/[0.12] mb-4" />

                  <div className="grid grid-cols-3 gap-2.5 w-full">
                    {activePillar.nodes.map((node) => (
                      <div
                        key={node}
                        className="rounded-lg bg-[#0B0B0F] border border-white/[0.08] hover:border-[#D4AF37]/35 transition-colors px-2.5 py-2.5 text-center"
                      >
                        <div className="text-[11px] font-medium text-zinc-200">
                          {node}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[11px] text-zinc-500 text-center">
                  {activePillar.title}
                </div>
              </div>
            </Reveal>

            {/* Right: Hairline-Divided Interactive Accordion */}
            <Reveal delay={140}>
              <div className="divide-y divide-white/[0.09] border-b border-white/[0.09]">
                {pillars.map((pillar, idx) => {
                  const isOpen = idx === activeIndex;
                  return (
                    <div
                      key={pillar.title}
                      className={`transition-colors duration-200 ${
                        isOpen ? "bg-white/[0.015]" : "hover:bg-white/[0.01]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-expanded={isOpen}
                        className="w-full py-5 px-2 flex items-center justify-between text-left gap-4 cursor-pointer group"
                      >
                        <span
                          className={`text-[15px] font-medium transition-colors duration-200 ${
                            isOpen
                              ? "text-[#E7CB73]"
                              : "text-zinc-300 group-hover:text-[#E7CB73]"
                          }`}
                        >
                          {pillar.title}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 text-[#E7CB73]"
                              : "text-zinc-400 group-hover:text-[#E7CB73]"
                          }`}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen
                            ? "grid-rows-[1fr] opacity-100 pb-5"
                            : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden px-2">
                          <p className="text-[13px] md:text-[14px] text-zinc-400 leading-[1.65] font-light pr-6">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>

        {/* PART B: Open 2-Column Comparison */}
        <Reveal>
          <div>
            <div className="max-w-lg mb-8">
              <h2 className="font-serif font-normal text-[36px] md:text-[46px] text-white leading-[1.06] tracking-[-0.025em]">
                <span className="italic font-normal">
                  {comparisonTitle.highlight}
                </span>{" "}
                {comparisonTitle.main}
              </h2>
            </div>

            <div className="border-t border-white/[0.09] pt-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
              {/* Left Column: Most Agencies */}
              <div className="flex flex-col">
                <div className="text-[13px] font-medium text-zinc-300 mb-2">
                  {mostAgencies.title}
                </div>
                <div className="font-serif text-[38px] text-zinc-400 leading-none mb-3">
                  {mostAgencies.subtitle}
                </div>
                <p className="text-[13px] text-zinc-500 leading-relaxed max-w-sm mb-6 font-light">
                  {mostAgencies.description}
                </p>

                <Link
                  href={mostAgencies.ctaHref}
                  className="w-full max-w-sm inline-flex items-center justify-center py-2.5 px-5 rounded-full border border-white/[0.16] text-[13px] text-zinc-300 hover:text-[#E7CB73] hover:border-[#D4AF37]/45 transition-all duration-200 mb-8"
                >
                  {mostAgencies.ctaText}
                </Link>

                <ul className="space-y-3">
                  {mostAgencies.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] text-zinc-400 font-light"
                    >
                      <X className="w-3.5 h-3.5 text-zinc-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: My Demand Engine */}
              <div className="flex flex-col">
                <div className="text-[13px] font-medium text-[#E7CB73] mb-2">
                  {myDemandEngine.title}
                </div>
                <div className="font-serif text-[38px] text-slash-gold leading-none mb-3">
                  {myDemandEngine.subtitle}
                </div>
                <p className="text-[13px] text-zinc-400 leading-relaxed max-w-sm mb-6 font-light">
                  {myDemandEngine.description}
                </p>

                <Link
                  href={myDemandEngine.ctaHref}
                  className="w-full max-w-sm inline-flex items-center justify-center py-2.5 px-5 rounded-full bg-white text-[#08080A] text-[13px] font-medium btn-gold-hover mb-8"
                >
                  {myDemandEngine.ctaText}
                </Link>

                <ul className="space-y-3">
                  {myDemandEngine.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] text-zinc-200 font-light group"
                    >
                      <Check className="w-3.5 h-3.5 text-[#E7CB73] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
