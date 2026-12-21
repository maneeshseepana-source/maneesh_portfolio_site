"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar } from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function FinalCTA() {
  const { title, buttonText, href } = siteContent.finalCta;

  return (
    <section
      id="apply"
      className="py-16 md:py-20 px-5 sm:px-6 relative overflow-hidden bg-[#050506] border-t border-white/[0.07]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212,175,55,0.065), transparent 75%)",
        }}
      />

      <Reveal>
        <div className="relative max-w-2xl mx-auto text-center flex flex-col items-center z-10">
          <h2 className="section-heading mb-7 sm:mb-8 text-balance">
            <span className="block">{title.main}</span>
            <span className="block italic font-normal text-slash-gold mt-1">
              {title.highlight}
            </span>
          </h2>

          <Link
            href={href}
            className="group inline-flex w-full max-w-sm sm:w-auto min-h-[46px] items-center justify-center gap-2.5 px-7 py-3 text-[14.5px] font-medium text-[#050506] bg-white rounded-xl active:scale-[0.98] btn-gold-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
              <Calendar size={16} />
            </span>
            <span>{buttonText}</span>
            <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
