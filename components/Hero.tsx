"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { siteContent } from "../data/siteContent";
import {
  AuthoritySignalIcon,
  CompoundCurveIcon,
  FunnelSignalIcon,
} from "./Icons";

export default function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const {
    eyebrow,
    title,
    description,
    ctaText,
    ctaHref,
    frameworkTitle,
  } = siteContent.hero;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (spotlightRef.current) {
      spotlightRef.current.style.background = `radial-gradient(620px circle at ${nx * 100}% ${ny * 100}%, rgba(212,175,55,0.065), transparent 65%)`;
    }

    setParallax({
      x: (nx - 0.5) * 10,
      y: (ny - 0.5) * 8,
    });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-[#050506] pt-6 pb-16 md:pt-8 md:pb-20 lg:min-h-[calc(100dvh-110px)] flex flex-col justify-center"
    >
      {/* Subtle cursor-reactive studio light */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-300 ease-out"
        style={{
          background:
            "radial-gradient(620px circle at 68% 38%, rgba(212,175,55,0.055), transparent 65%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1120px] mx-auto px-6 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-10 items-center">
          {/* Left Column: Staggered Editorial Entrance + Shimmer Gold Headline */}
          <div className="flex flex-col items-start text-left max-w-xl">
            <div
              className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-[#D4AF37]/40 transition-colors duration-200 text-[13px] text-[#E7CB73]/95 mb-6 animate-hero-enter"
              style={{ animationDelay: "40ms" }}
            >
              {eyebrow}
            </div>

            <h1
              className="font-serif font-normal text-white leading-[1.0] tracking-[-0.03em] mb-6"
              style={{ fontSize: "clamp(46px, 5.5vw, 70px)" }}
            >
              <span
                className="block animate-hero-enter"
                style={{ animationDelay: "110ms" }}
              >
                {title.main}
              </span>
              <span
                className="block italic font-normal text-slash-gold-shimmer mt-1 animate-hero-enter"
                style={{ animationDelay: "190ms" }}
              >
                {title.highlight}
              </span>
            </h1>

            <p
              className="text-[16.5px] md:text-[18px] text-zinc-400 leading-[1.6] max-w-lg mb-8 animate-hero-enter"
              style={{ animationDelay: "260ms" }}
            >
              {description}
            </p>

            {/* Primary Book a Call CTA */}
            <div
              className="animate-hero-enter"
              style={{ animationDelay: "330ms" }}
            >
              <Link
                href={ctaHref}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-[15px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] active:scale-[0.98] btn-gold-hover"
              >
                <Calendar
                  className="w-[18px] h-[18px] text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6"
                  strokeWidth={2}
                />
                <span>{ctaText}</span>
                <ArrowUpRight
                  className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>

          {/* Right Column: Viewport-Proportioned Portrait + Minimalist Signature Plaque */}
          <div
            className="animate-hero-enter flex justify-center lg:justify-start lg:-ml-4"
            style={{ animationDelay: "160ms" }}
          >
            <div className="group relative w-full max-w-[462px] h-[418px] sm:h-[450px] lg:h-[475px]">
              {/* Wide unclipped ambient champagne-gold backlight behind Maneesh */}
              <div
                className="absolute -inset-12 pointer-events-none animate-soft-breathe"
                style={{
                  background:
                    "radial-gradient(circle at 50% 38%, rgba(212,175,55,0.11), transparent 60%)",
                }}
              />

              {/* Subtle editorial hairline framing ring behind shoulders */}
              <div className="hidden sm:block absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-white/[0.045] pointer-events-none" />
              <div className="hidden sm:block absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border border-[#D4AF37]/[0.06] pointer-events-none" />

              {/* Subtle Floating Badge 1: Upper-Left */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.45}px, ${parallax.y * 0.35}px, 0)`,
                }}
                className="hidden sm:flex absolute top-14 -left-4 lg:-left-6 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0C0C10]/90 backdrop-blur-md border border-white/[0.09] hover:border-[#D4AF37]/40 transition-colors duration-300"
              >
                <div className="animate-float-gentle flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-200">
                    <FunnelSignalIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-white leading-tight">
                      Paid &amp; Search
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      High-intent capture
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Floating Badge 2: Upper-Right */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * -0.4}px, ${parallax.y * 0.3}px, 0)`,
                }}
                className="hidden sm:flex absolute top-24 -right-2 lg:-right-6 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0C0C10]/90 backdrop-blur-md border border-white/[0.09] hover:border-[#D4AF37]/40 transition-colors duration-300"
              >
                <div
                  className="animate-float-gentle flex items-center gap-2.5"
                  style={{ animationDelay: "1.8s" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-200">
                    <AuthoritySignalIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-white leading-tight">
                      Content &amp; Distribution
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      Category authority
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtle Floating Badge 3: Mid-Left */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * -0.35}px, 0)`,
                }}
                className="hidden sm:flex absolute bottom-24 -left-6 lg:-left-10 z-20 items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0C0C10]/90 backdrop-blur-md border border-[#D4AF37]/25 hover:border-[#D4AF37]/50 transition-colors duration-300"
              >
                <div
                  className="animate-float-gentle flex items-center gap-2.5"
                  style={{ animationDelay: "0.9s" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center text-[#E7CB73]">
                    <CompoundCurveIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[12px] font-medium text-[#E7CB73] leading-tight">
                      $44.5K+ Closed ARR
                    </div>
                    <div className="text-[10px] text-zinc-400">
                      Revenue-aligned growth
                    </div>
                  </div>
                </div>
              </div>

              {/* Outer horizontal mask feathers left & right cropped sleeves seamlessly */}
              <div
                className="relative w-full h-full transition-transform duration-500 ease-out"
                style={{
                  transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * -0.4}px, 0)`,
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
                }}
              >
                {/* Inner vertical mask fades bottom of blazer cleanly above signature pill */}
                <div
                  className="relative w-full h-full"
                  style={{
                    maskImage:
                      "linear-gradient(to top, transparent 10%, black 34%, black 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, transparent 10%, black 34%, black 100%)",
                  }}
                >
                  <Image
                    src="/maneesh_revamp.png"
                    alt="Maneesh Seepana - B2B Demand Generation Strategist"
                    fill
                    priority
                    unoptimized
                    style={{
                      filter:
                        "grayscale(0.72) sepia(0.22) contrast(1.08) brightness(0.95) saturate(1.14)",
                    }}
                    className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>

              {/* Simple, Elegant Single-Row Signature Pill */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.25}px, 0)`,
                }}
                className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 inline-flex items-center gap-4 px-6 py-3 rounded-full bg-[#0C0C0F]/95 backdrop-blur-md border border-white/[0.1] group-hover:border-[#D4AF37]/40 transition-colors duration-300 whitespace-nowrap"
              >
                <span className="font-serif text-[20px] text-white leading-none tracking-[0.01em]">
                  {frameworkTitle}
                </span>
                <span className="h-4 w-px bg-white/[0.14]" />
                <span className="text-[13px] font-medium text-[#E7CB73]">
                  $1M+ Pipeline Influenced
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
