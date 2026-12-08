"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function WhatMakesDifferent() {
  const { title, mostAgencies, myDemandEngine } = siteContent.whatMakesDifferent;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      requestAnimationFrame(() => setIsVisible(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-28 px-6 border-t border-white/[0.07] bg-[#050507] relative overflow-hidden"
    >
      <div
        className={`max-w-6xl mx-auto relative z-10 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="max-w-3xl mb-14">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
            Strategic Differentiation
          </span>
          <h2 className="font-serif font-normal text-[38px] md:text-[50px] text-[#FAFAFA] leading-[1.05] tracking-[-0.025em] text-balance">
            {title}
          </h2>
        </div>

        {/* 1px shared-border architectural comparison matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
          {/* Most Agencies */}
          <div className="bg-[#07070A] p-8 md:p-11 flex flex-col">
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-white/[0.07]">
              <h3 className="font-mono text-[12px] uppercase tracking-[0.18em] text-zinc-400">
                {mostAgencies.title}
              </h3>
              <span className="w-2 h-2 rounded-full bg-zinc-700" />
            </div>

            <ul className="flex flex-col gap-7">
              {mostAgencies.items.map((point) => (
                <li key={point.title} className="flex items-start gap-4 group">
                  <div className="mt-0.5 w-7 h-7 rounded-lg bg-white/[0.03] border border-white/[0.07] flex items-center justify-center shrink-0 text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    <X className="w-3.5 h-3.5" strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-medium text-zinc-300 tracking-[-0.01em] mb-1">
                      {point.title}
                    </h4>
                    <p className="text-[14px] md:text-[15px] text-zinc-500 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* My Demand Engine */}
          <div className="bg-[#0B0B10] p-8 md:p-11 flex flex-col relative hairline-sheen-gold overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none blur-[80px]"
              style={{ background: "rgba(212, 175, 55, 0.1)" }}
            />

            <div className="relative z-10 flex items-center justify-between pb-6 mb-8 border-b border-white/[0.08]">
              <h3 className="font-mono text-[12px] uppercase tracking-[0.18em] text-[#E7CB73]">
                {myDemandEngine.title}
              </h3>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-50" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]" />
              </span>
            </div>

            <ul className="relative z-10 flex flex-col gap-7">
              {myDemandEngine.items.map((point) => (
                <li key={point.title} className="flex items-start gap-4 group">
                  <div className="mt-0.5 w-7 h-7 rounded-lg bg-[#D4AF37]/12 border border-[#D4AF37]/35 flex items-center justify-center shrink-0 text-[#E7CB73] transition-transform duration-200 group-hover:scale-105">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
                  </div>
                  <div>
                    <h4 className="text-[16px] font-medium text-white tracking-[-0.01em] mb-1">
                      {point.title}
                    </h4>
                    <p className="text-[14px] md:text-[15px] text-zinc-300 leading-relaxed font-light">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
