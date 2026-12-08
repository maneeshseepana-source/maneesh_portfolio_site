"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function FAQ() {
  const { title, description, cta, items } = siteContent.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 px-6 border-t border-white/[0.07] bg-[#050507]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
        {/* Left Sticky Header */}
        <div className="lg:sticky lg:top-28">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
            Clarifications
          </span>
          <h2 className="font-serif font-normal text-[40px] md:text-[50px] text-[#FAFAFA] mb-4 leading-[1.05] tracking-[-0.025em]">
            {title}
          </h2>
          <p className="text-[16px] md:text-[17px] text-zinc-400 leading-[1.65] mb-8 font-light max-w-sm">
            {description}
          </p>
          <Link
            href="/apply"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 text-[13px] font-medium text-zinc-200 rounded-full border border-white/[0.14] bg-white/[0.03] hover:border-[#D4AF37]/50 hover:text-[#E7CB73] transition-all duration-200"
          >
            <span>{cta}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Right Accordion */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#08080B] divide-y divide-white/[0.07] overflow-hidden">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.q} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group w-full flex justify-between items-center text-left px-6 md:px-8 py-6 cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <span
                    className={`text-[16px] md:text-[18px] font-medium tracking-[-0.01em] pr-6 transition-colors ${
                      isOpen
                        ? "text-[#E7CB73]"
                        : "text-zinc-100 group-hover:text-white"
                    }`}
                  >
                    {item.q}
                  </span>

                  <div
                    className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E7CB73]"
                        : "border-white/[0.1] bg-white/[0.02] text-zinc-400 group-hover:text-white"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                    ) : (
                      <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                    )}
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 md:px-8 pb-6 text-zinc-400 leading-[1.7] text-[15px] md:text-[16px] font-light max-w-2xl">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
