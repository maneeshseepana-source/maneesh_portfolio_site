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

      <div className="relative z-10 max-w-[1120px] mx-auto flex items-center justify-center gap-2.5 sm:gap-3.5 text-center text-[12px] sm:text-[13px] leading-tight tracking-[-0.01em]">
        <span className="text-[#FAF0D7] font-normal">{text}</span>

        {/* Tactile Obsidian Pill CTA with Gold Sheen Sweep + Dual-Arrow Flight */}
        <Link
          href={href}
          className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-[#09090D]/90 hover:bg-[#100D06] border border-[#F5E6BA]/40 hover:border-[#F5E6BA]/80 px-2.5 py-1 sm:px-3.5 sm:py-1 text-[11px] sm:text-[12px] font-medium text-[#FAF0D7] hover:text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_4px_14px_rgba(0,0,0,0.35)] hover:shadow-[inset_0_1px_0_rgba(255,244,206,0.22),0_4px_18px_rgba(0,0,0,0.5)] transition-all duration-300 shrink-0"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-[#F5E6BA]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]"
          />
          <span className="relative z-10">{ctaText}</span>
          <span
            aria-hidden="true"
            className="relative z-10 inline-flex w-3 h-3 overflow-hidden shrink-0"
          >
            <span className="inline-flex transition-transform duration-300 ease-out group-hover:translate-x-3 group-hover:-translate-y-3 text-[#E7CB73]">
              <ArrowUpRight size={12} />
            </span>
            <span className="absolute inset-0 inline-flex -translate-x-3 translate-y-3 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 text-[#F5E6BA]">
              <ArrowUpRight size={12} />
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}
