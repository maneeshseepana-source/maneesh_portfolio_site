"use client";

import { useEffect, useState, useRef } from "react";
import { Zap } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function WhatDemandDelivers() {
  const { badge, title, paragraphs, highlightParaText } =
    siteContent.whatDemandDelivers;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="insights"
      className="py-20 md:py-28 px-6 bg-[#050507] relative overflow-hidden border-t border-white/[0.07]"
    >
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
        {/* Left: Sticky Editorial Title */}
        <div
          className={`lg:sticky lg:top-28 flex flex-col items-start transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] mb-6">
            <Zap className="w-3.5 h-3.5 text-[#D4AF37]" strokeWidth={1.75} />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              {badge}
            </span>
          </div>

          <h2 className="font-serif font-normal text-[40px] md:text-[52px] text-[#FAFAFA] leading-[1.04] tracking-[-0.025em] text-balance">
            {title.main}{" "}
            <span className="italic text-[#E7CB73]">{title.highlight}</span>
          </h2>
        </div>

        {/* Right: 1px Architectural Content Stack */}
        <div
          className={`rounded-2xl border border-white/[0.08] bg-[#09090D] divide-y divide-white/[0.08] overflow-hidden hairline-sheen transition-all duration-700 delay-150 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {paragraphs.map((para, idx) => (
            <div
              key={idx}
              className="p-7 md:p-9 flex flex-col sm:flex-row gap-4 sm:gap-7 group hover:bg-white/[0.015] transition-colors"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-zinc-500 pt-1 shrink-0">
                0{idx + 1}
              </span>
              <p className="text-[16px] md:text-[18px] text-zinc-300 leading-[1.7] font-light group-hover:text-zinc-100 transition-colors">
                {para}
              </p>
            </div>
          ))}

          {/* Editorial Pull-Quote Callout */}
          <div className="p-7 md:p-9 bg-[#0D0D12] relative hairline-sheen-gold">
            <div className="pl-5 border-l-2 border-[#D4AF37]">
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
                Core Principle
              </span>
              <p className="font-serif italic text-[26px] md:text-[32px] text-white leading-[1.2] tracking-[-0.015em]">
                &ldquo;{highlightParaText}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
