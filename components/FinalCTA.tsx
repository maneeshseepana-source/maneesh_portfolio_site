"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function FinalCTA() {
  const { title, description, cta, href } = siteContent.finalCta;

  return (
    <section
      id="apply"
      className="py-24 md:py-32 px-6 relative overflow-hidden border-t border-white/[0.07] bg-[#050507]"
    >
      {/* Atmospheric Spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212,175,55,0.11), transparent 75%)",
        }}
      />

      <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center z-10">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] mb-6">
          Strategic Partnership
        </span>

        <h2 className="font-serif font-normal text-[42px] md:text-[62px] text-[#FAFAFA] mb-6 leading-[1.03] tracking-[-0.025em] text-balance">
          {title.main}{" "}
          <span className="block italic text-[#E7CB73] mt-1">
            {title.highlight}
          </span>
        </h2>

        <p className="text-[16px] md:text-[18px] text-zinc-400 leading-[1.65] max-w-xl mb-10 font-light">
          {description}
        </p>

        <Link
          href={href || "/apply"}
          className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 text-[14px] md:text-[15px] font-medium text-[#050507] bg-white hover:bg-zinc-200 rounded-full shadow-[0_0_35px_rgba(255,255,255,0.14)] transition-all duration-200"
        >
          <span>{cta}</span>
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </section>
  );
}
