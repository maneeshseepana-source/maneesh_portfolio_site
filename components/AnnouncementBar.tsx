import Link from "next/link";
import { ArrowRight } from "runeicons-react";
import { siteContent } from "../data/siteContent";

export default function AnnouncementBar() {
  const { text, ctaText, href } = siteContent.announcement;

  return (
    <div
      className="relative z-50 overflow-hidden border-b border-[#E7CB73]/25 py-1.5 px-3 sm:py-2.5 sm:px-4"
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

      <div className="relative z-10 max-w-[1120px] mx-auto flex items-center justify-center gap-2.5 sm:gap-3.5 text-center text-[11.5px] sm:text-[13px] leading-tight tracking-[-0.01em]">
        <span className="text-[#FAF0D7] font-normal truncate hidden sm:inline">{text}</span>
        <span className="text-[#FAF0D7] font-normal truncate sm:hidden">
          One B2B partner per category
        </span>
        <Link
          href={href}
          className="group inline-flex items-center gap-1 py-0.5 text-white font-medium hover:text-[#F5E6BA] transition-colors duration-200 shrink-0"
        >
          <span>{ctaText}</span>
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight size={12} />
          </span>
        </Link>
      </div>
    </div>
  );
}
