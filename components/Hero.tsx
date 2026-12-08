"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const [activeChannel, setActiveChannel] = useState(0);

  const {
    eyebrow,
    title,
    description,
    ctaText,
    ctaHref,
    secondaryLinkText,
    secondaryLinkHref,
    capabilitiesLabel,
    capabilities,
    portraitChannels,
    frameworkTitle,
    frameworkSubtitle,
  } = siteContent.hero;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChannel((prev) => (prev + 1) % portraitChannels.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [portraitChannels.length]);

  const currentChannel =
    portraitChannels[activeChannel] ?? portraitChannels[0];

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#08080A] pt-12 pb-16 md:pt-16 md:pb-24"
    >
      {/* Unified dark studio ambient lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 58% 58% at 72% 40%, rgba(212,175,55,0.09), rgba(255,255,255,0.02) 48%, transparent 74%)",
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-10 items-center">
          {/* Left: Authoritative Editorial Copy + Anchored Telemetry */}
          <div className="flex flex-col items-start text-left max-w-xl">
            <div
              className="inline-flex items-center px-3.5 py-1 rounded-full border border-white/[0.1] bg-white/[0.03] text-[12px] text-[#E7CB73]/95 mb-6 animate-fade-up"
              style={{ animationDelay: "40ms" }}
            >
              {eyebrow}
            </div>

            <h1
              className="font-serif font-normal text-white leading-[1.0] tracking-[-0.03em] mb-6 animate-fade-up"
              style={{
                fontSize: "clamp(44px, 5.2vw, 66px)",
                animationDelay: "100ms",
              }}
            >
              <span className="block">{title.main}</span>
              <span className="block italic font-normal text-slash-gold mt-1">
                {title.highlight}
              </span>
            </h1>

            <p
              className="text-[16px] md:text-[17px] text-zinc-400 leading-[1.65] max-w-lg mb-8 animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              {description}
            </p>

            <div
              className="flex flex-wrap items-center gap-6 animate-fade-up"
              style={{ animationDelay: "220ms" }}
            >
              <Link
                href={ctaHref}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-medium text-[#08080A] bg-white rounded-lg btn-gold-hover"
              >
                <span>{ctaText}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>

              <Link
                href={secondaryLinkHref}
                className="group inline-flex items-center gap-2 text-[13px] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
              >
                <span>{secondaryLinkText}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </Link>
            </div>

            {/* Clean Anchoring Metrics Bar */}
            <div
              className="mt-11 pt-7 border-t border-white/[0.08] w-full max-w-lg grid grid-cols-3 gap-6 animate-fade-up"
              style={{ animationDelay: "280ms" }}
            >
              <div>
                <div className="text-[20px] font-medium text-slash-gold tracking-[-0.02em]">
                  60-90d
                </div>
                <div className="text-[12px] text-zinc-500 mt-0.5">
                  Initial traction
                </div>
              </div>
              <div>
                <div className="text-[20px] font-medium text-white tracking-[-0.02em]">
                  4 Levers
                </div>
                <div className="text-[12px] text-zinc-500 mt-0.5">
                  Paid, Search, Content
                </div>
              </div>
              <div>
                <div className="text-[20px] font-medium text-white tracking-[-0.02em]">
                  1 Year
                </div>
                <div className="text-[12px] text-zinc-500 mt-0.5">
                  Category exclusivity
                </div>
              </div>
            </div>
          </div>

          {/* Right: Seamless Dark-Studio Portrait Stage (No harsh rectangular border) */}
          <div
            className="animate-fade-up flex justify-center lg:justify-end"
            style={{ animationDelay: "140ms" }}
          >
            <div className="group relative w-full max-w-[440px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {/* Feathered radial mask melting portrait backdrop seamlessly into #08080A */}
                <div
                  className="relative w-full h-full"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 84% 88% at 50% 44%, black 55%, transparent 98%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 84% 88% at 50% 44%, black 55%, transparent 98%)",
                  }}
                >
                  <Image
                    src="/maneesh-studio.jpg"
                    alt="Maneesh Seepana - B2B Demand Generation Strategist"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-top brightness-[0.98] contrast-[1.03] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                {/* Soft bottom vignette so blazer fades cleanly under glass bar */}
                <div
                  className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #08080A 14%, rgba(8,8,10,0.68) 54%, transparent 100%)",
                  }}
                />

                {/* Quiet Floating Glass Signature & Live Channel Focus (No duplicate CTA) */}
                <div className="absolute inset-x-3 bottom-2 rounded-xl bg-[#111115]/88 backdrop-blur-md border border-white/[0.1] group-hover:border-[#D4AF37]/30 transition-colors duration-300 px-4 py-3.5 z-10 shadow-[0_18px_45px_rgba(0,0,0,0.7)] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-serif text-[21px] text-white leading-tight tracking-[-0.01em]">
                      {frameworkTitle}
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">
                      {frameworkSubtitle}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                      Core Focus
                    </div>
                    <div
                      key={currentChannel}
                      className="text-[12px] font-medium text-[#E7CB73] mt-0.5 animate-fade-up"
                      style={{ animationDuration: "300ms" }}
                    >
                      {currentChannel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Monochrome Capability Strip */}
        <div className="mt-14 md:mt-16 pt-8 border-t border-white/[0.07]">
          <p className="text-[12px] text-zinc-500 text-center mb-6">
            {capabilitiesLabel}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {capabilities.map((item) => (
              <div
                key={item}
                className="py-2 text-[14px] font-medium tracking-[-0.015em] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200 cursor-default"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
