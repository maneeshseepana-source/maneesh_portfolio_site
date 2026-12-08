"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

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
          <div className="max-w-xl mb-10">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[50px] text-white leading-[1.06] tracking-[-0.025em]">
              <span className="italic font-normal text-slash-gold">
                {comparisonTitle.highlight}
              </span>{" "}
              {comparisonTitle.main}
            </h2>
          </div>

          <div className="border-t border-white/[0.09] pt-10 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Most Agencies */}
            <div className="flex flex-col">
              <div className="text-[13px] font-medium text-zinc-400 mb-2">
                {mostAgencies.title}
              </div>
              <div className="font-serif text-[38px] text-zinc-400 leading-none mb-3">
                {mostAgencies.subtitle}
              </div>
              <p className="text-[14px] text-zinc-500 leading-[1.6] max-w-sm mb-6">
                {mostAgencies.description}
              </p>

              <Link
                href={mostAgencies.ctaHref}
                className="w-full max-w-sm inline-flex items-center justify-center py-2.5 px-5 rounded-lg border border-white/[0.14] text-[13px] font-medium text-zinc-300 hover:text-[#E7CB73] hover:border-[#D4AF37]/45 transition-colors duration-200 mb-8"
              >
                {mostAgencies.ctaText}
              </Link>

              <ul className="space-y-3.5">
                {mostAgencies.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] text-zinc-400"
                  >
                    <X className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* My Demand Engine */}
            <div className="flex flex-col">
              <div className="text-[13px] font-medium text-[#E7CB73] mb-2">
                {myDemandEngine.title}
              </div>
              <div className="font-serif text-[38px] text-slash-gold leading-none mb-3">
                {myDemandEngine.subtitle}
              </div>
              <p className="text-[14px] text-zinc-400 leading-[1.6] max-w-sm mb-6">
                {myDemandEngine.description}
              </p>

              <Link
                href={myDemandEngine.ctaHref}
                className="w-full max-w-sm inline-flex items-center justify-center py-2.5 px-5 rounded-lg bg-white text-[#050506] text-[13px] font-medium btn-gold-hover mb-8"
              >
                {myDemandEngine.ctaText}
              </Link>

              <ul className="space-y-3.5">
                {myDemandEngine.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[14px] text-zinc-200"
                  >
                    <Check className="w-4 h-4 text-[#E7CB73] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
