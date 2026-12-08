"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Calendar } from "lucide-react";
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
      className="relative w-full overflow-hidden bg-[#050506] pt-10 pb-16 md:pt-14 md:pb-24"
    >
      <div className="relative z-10 max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-12 items-center">
          {/* Left Column: Clean Editorial Copy + Upgraded Book a Call Primary CTA */}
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
                fontSize: "clamp(46px, 5.4vw, 68px)",
                animationDelay: "100ms",
              }}
            >
              <span className="block">{title.main}</span>
              <span className="block italic font-normal text-slash-gold mt-1">
                {title.highlight}
              </span>
            </h1>

            <p
              className="text-[16px] md:text-[17px] text-zinc-400 leading-[1.65] max-w-lg mb-9 animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              {description}
            </p>

            {/* Elevated Book a Call Primary CTA + Secondary Action */}
            <div
              className="flex flex-wrap items-center gap-4 animate-fade-up"
              style={{ animationDelay: "220ms" }}
            >
              <Link
                href={ctaHref}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] btn-gold-hover"
              >
                <Calendar className="w-4 h-4 text-[#050506]/80" strokeWidth={2} />
                <span>{ctaText}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>

              <Link
                href={secondaryLinkHref}
                className="group inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/[0.12] bg-white/[0.02] text-[13px] font-medium text-zinc-300 hover:text-[#E7CB73] hover:border-[#D4AF37]/40 transition-all duration-200"
              >
                <span>{secondaryLinkText}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Scaled-Up Studio Portrait Melted Seamlessly into #050506 */}
          <div
            className="animate-fade-up flex justify-center lg:justify-end"
            style={{ animationDelay: "140ms" }}
          >
            <div className="group relative w-full max-w-[470px] h-[500px] sm:h-[545px]">
              {/* Alpha-feathered portrait scaled up cleanly so Maneesh commands the frame */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 72% 78% at 50% 42%, #000000 44%, transparent 92%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 72% 78% at 50% 42%, #000000 44%, transparent 92%)",
                }}
              >
                <Image
                  src="/maneesh-studio.jpg"
                  alt="Maneesh Seepana - B2B Demand Generation Strategist"
                  fill
                  priority
                  unoptimized
                  className="object-cover object-[50%_10%] scale-[1.12] origin-top transition-transform duration-700 ease-out group-hover:scale-[1.14]"
                />
              </div>

              {/* Seamless bottom fade into #050506 */}
              <div
                className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, #050506 16%, rgba(5,5,6,0.75) 54%, transparent 100%)",
                }}
              />

              {/* Glass Identity Bar aligned strictly flush with grid right edge */}
              <div className="absolute inset-x-0 bottom-0 rounded-xl bg-[#0D0D10]/90 backdrop-blur-md border border-white/[0.1] group-hover:border-[#D4AF37]/30 transition-colors duration-300 px-5 py-3.5 z-10 shadow-[0_18px_45px_rgba(0,0,0,0.75)] flex items-center justify-between gap-4">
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

        {/* Clean Monochrome Capability Strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.07]">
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
