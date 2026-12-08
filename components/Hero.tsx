"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Star,
  ShieldCheck,
  ArrowUpRight,
  Layers,
  Search,
  Megaphone,
  Workflow,
} from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const {
    badge,
    badgeDetail,
    title,
    description,
    emailPlaceholder,
    ctaText,
    capabilitiesLabel,
    capabilities,
  } = siteContent.hero;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (trimmed) {
      router.push(`/apply?email=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/apply");
    }
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#08080A] pt-14 pb-16 md:pt-20 md:pb-24"
    >
      {/* Subtle studio top-right rim lighting */}
      <div
        className="absolute inset-0 pointer-events-none animate-pulse-glow"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 72% 28%, rgba(255,255,255,0.065), rgba(212,175,55,0.025) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
          {/* Left: Clean Editorial Hero */}
          <div className="flex flex-col items-start text-left max-w-xl">
            {/* Compact Credential Pill */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.1] bg-white/[0.04] hover:border-[#D4AF37]/40 transition-colors duration-300 mb-7 animate-fade-up"
              style={{ animationDelay: "40ms" }}
            >
              <Star className="w-3 h-3 text-[#E7CB73] fill-[#E7CB73]" />
              <span className="text-[11px] font-medium text-white tracking-[-0.01em]">
                {badge}
              </span>
              <span className="text-[11px] text-[#E7CB73]/90">{badgeDetail}</span>
            </div>

            {/* Tight Editorial Serif Headline */}
            <h1
              className="font-serif font-normal text-white leading-[0.96] tracking-[-0.03em] mb-6 animate-fade-up"
              style={{
                fontSize: "clamp(48px, 6vw, 76px)",
                animationDelay: "120ms",
              }}
            >
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>{" "}
              {title.suffix}
            </h1>

            <p
              className="text-[16px] md:text-[18px] text-zinc-400 leading-[1.6] max-w-md mb-8 font-light animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              {description}
            </p>

            {/* Signature Inline Email Capture Box with subtle gold hover/focus */}
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[400px] flex items-center rounded-lg border border-white/[0.14] bg-[#121215] p-1 shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:border-[#D4AF37]/35 focus-within:border-[#D4AF37]/55 transition-colors duration-300 animate-fade-up"
              style={{ animationDelay: "280ms" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailPlaceholder}
                aria-label="Work email"
                className="flex-1 bg-transparent px-3.5 py-2.5 text-[13px] text-white placeholder-zinc-500 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                className="px-4 py-2.5 text-[13px] font-medium text-[#08080A] bg-white rounded-md shrink-0 cursor-pointer btn-gold-hover"
              >
                {ctaText}
              </button>
            </form>
          </div>

          {/* Right: Studio-Lit Angled Device & Metallic Executive Card Slab */}
          <div
            className="relative flex items-center justify-center lg:justify-end min-h-[340px] md:min-h-[420px] animate-fade-up"
            style={{ animationDelay: "180ms" }}
          >
            {/* Textured obsidian pedestal surface */}
            <div className="group relative w-full max-w-[490px] h-[340px] md:h-[400px] rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#D4AF37]/30 transition-colors duration-500 bg-[#101013] shadow-[0_40px_100px_rgba(0,0,0,0.85)]">
              <div className="absolute inset-0 studio-texture opacity-45" />
              <div
                className="absolute inset-0 transition-opacity duration-500 opacity-80 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle at 65% 25%, rgba(255,255,255,0.12), rgba(212,175,55,0.04) 40%, transparent 65%)",
                }}
              />

              {/* Angled Sleek Titanium Device Frame with gentle ambient float */}
              <div className="animate-float-slow absolute -right-8 top-6 w-[370px] sm:w-[410px] rounded-[34px] border border-white/[0.18] group-hover:border-[#D4AF37]/35 transition-colors duration-500 bg-gradient-to-br from-[#1C1C21] via-[#101014] to-[#08080A] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.9)]">
                {/* Inner glass bezel */}
                <div className="rounded-[24px] border border-white/[0.08] bg-gradient-to-br from-[#17171B] to-[#0A0A0D] p-5 relative overflow-hidden">
                  {/* Metallic brushed light streak */}
                  <div
                    className="absolute -top-12 -right-12 w-56 h-56 rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,255,255,0.14), transparent 70%)",
                    }}
                  />

                  {/* Top status bar */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-6">
                    <span>SYS · 01</span>
                    <div className="w-16 h-3 rounded-full bg-black/70 border border-white/[0.08]" />
                    <span className="text-[#E7CB73]/80">ACTIVE</span>
                  </div>

                  {/* Brushed Titanium Card Surface inside Device */}
                  <div className="rounded-xl border border-white/[0.15] group-hover:border-[#D4AF37]/35 transition-colors duration-500 bg-gradient-to-br from-[#27272D] via-[#1A1A1F] to-[#111114] p-5 shadow-inner relative overflow-hidden">
                    <div
                      className="absolute inset-0 pointer-events-none opacity-40"
                      style={{
                        background:
                          "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(212,175,55,0.08) 100%)",
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between mb-6">
                      <span className="font-serif text-[20px] text-white tracking-[-0.02em]">
                        Maneesh
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 group-hover:border-[#D4AF37]/40 transition-colors text-[10px] font-mono text-zinc-200">
                        <ShieldCheck className="w-3 h-3 text-[#E7CB73]" />
                        EXCLUSIVE
                      </span>
                    </div>

                    <div className="relative z-10 grid grid-cols-2 gap-3 mb-5">
                      <div className="rounded-lg bg-black/35 border border-white/[0.08] p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 mb-1">
                          <Layers className="w-3 h-3 text-zinc-300" />
                          <span>Positioning</span>
                        </div>
                        <div className="text-[12px] font-medium text-white">
                          Category Narrative
                        </div>
                      </div>
                      <div className="rounded-lg bg-black/35 border border-white/[0.08] p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 mb-1">
                          <Search className="w-3 h-3 text-zinc-300" />
                          <span>Intent SEO</span>
                        </div>
                        <div className="text-[12px] font-medium text-white">
                          Buyer Capture
                        </div>
                      </div>
                      <div className="rounded-lg bg-black/35 border border-white/[0.08] p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 mb-1">
                          <Megaphone className="w-3 h-3 text-zinc-300" />
                          <span>Authority</span>
                        </div>
                        <div className="text-[12px] font-medium text-white">
                          Founder Voice
                        </div>
                      </div>
                      <div className="rounded-lg bg-black/35 border border-white/[0.08] p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 mb-1">
                          <Workflow className="w-3 h-3 text-zinc-300" />
                          <span>Conversion</span>
                        </div>
                        <div className="text-[12px] font-medium text-white">
                          Inbound Pipeline
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/[0.1] text-[11px] text-zinc-300">
                      <span>Traction: 60–90 Days</span>
                      <span className="inline-flex items-center gap-1 font-medium text-white group-hover:text-[#E7CB73] transition-colors">
                        Demand Engine <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom & Left vignette mask so the slab blends into #08080A */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, #08080A 4%, transparent 40%), linear-gradient(to right, #08080A 0%, transparent 25%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Bottom Monochrome Capabilities Strip */}
        <div
          className="mt-14 md:mt-16 pt-8 border-t border-white/[0.06] text-center animate-fade-up"
          style={{ animationDelay: "340ms" }}
        >
          <p className="text-[12px] text-zinc-500 mb-6 tracking-[-0.01em]">
            {capabilitiesLabel}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-4">
            {capabilities.map((item) => (
              <span
                key={item}
                className="text-[14px] md:text-[15px] font-medium tracking-[-0.02em] text-zinc-400/80 hover:text-[#E7CB73] transition-colors duration-200 cursor-default"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
