import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function AnnouncementBar() {
  const { text, ctaText, href } = siteContent.announcement;

  return (
    <div className="relative z-50 bg-gradient-to-r from-[#0C0C0E] via-[#1C1C20] to-[#0C0C0E] border-b border-white/[0.08] py-2 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 text-[12px] tracking-[-0.01em]">
        <span className="text-zinc-300 font-normal truncate">{text}</span>
        <Link
          href={href}
          className="group inline-flex items-center gap-1 text-white font-medium hover:text-[#E7CB73] transition-colors duration-200 shrink-0"
        >
          <span>{ctaText}</span>
          <ArrowRight
            className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </div>
  );
}
