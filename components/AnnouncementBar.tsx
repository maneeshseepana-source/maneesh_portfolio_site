import Link from "next/link";
import { ArrowUpRight } from "runeicons-react";
import { siteContent } from "../data/siteContent";

export default function AnnouncementBar() {
  const { text, ctaText, href } = siteContent.announcement;

  return (
    <div
      className="relative z-50 overflow-hidden border-b border-[#E7CB73]/25 py-1.5 px-3 sm:py-2 sm:px-4"
      style={{
        background:
          "linear-gradient(95deg, #1E1709 0%, #4E3B16 28%, #735722 50%, #4E3B16 72%, #1E1709 100%)",
      }}
    >
      {/* Subtle animated metallic gold shimmer sweep */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-44 animate-banner-shimmer"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255, 244, 206, 0.22), transparent)",
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto flex items-center justify-center gap-2 sm:gap-2.5 text-center text-[12px] sm:text-[13px] leading-tight tracking-[-0.01em]">
        <span className="text-[#FAF0D7]/90 font-normal">{text}</span>
        <span aria-hidden="true" className="text-[#E7CB73]/55">
          &middot;
        </span>

        {/* Inline Text CTA with Underline + Arrow Flight */}
        <Link
          href={href}
          className="group relative inline-flex items-center gap-1 font-medium text-[#FFF6DC] hover:text-white transition-colors duration-200 shrink-0"
        >
          <span className="underline decoration-[#F5E6BA]/55 underline-offset-[3px] group-hover:decoration-white transition-colors duration-200">
            {ctaText}
          </span>
          <span
            aria-hidden="true"
            className="relative inline-flex w-3 h-3 overflow-hidden shrink-0"
          >
            <span className="inline-flex transition-transform duration-300 ease-out group-hover:translate-x-3 group-hover:-translate-y-3 text-[#F5E6BA]">
              <ArrowUpRight size={12} />
            </span>
            <span className="absolute inset-0 inline-flex -translate-x-3 translate-y-3 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 text-white">
              <ArrowUpRight size={12} />
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}
