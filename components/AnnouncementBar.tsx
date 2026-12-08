import { siteContent } from "../data/siteContent";

export default function AnnouncementBar() {
  const { tickerText } = siteContent.announcement;
  return (
    <div className="bg-[#08080B] border-b border-white/[0.06] overflow-hidden py-2">
      <div className="flex animate-ticker" style={{ width: "200%" }}>
        <span className="font-mono text-[#E7CB73] text-[11px] uppercase tracking-[0.16em] whitespace-nowrap px-8">
          {tickerText}
        </span>
        <span className="font-mono text-[#E7CB73] text-[11px] uppercase tracking-[0.16em] whitespace-nowrap px-8">
          {tickerText}
        </span>
      </div>
    </div>
  );
}
