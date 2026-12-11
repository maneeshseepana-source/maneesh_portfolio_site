"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  ChartBar,
  TrendingUp,
} from "runeicons-react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const colorRevealMaskRef = useRef<HTMLDivElement>(null);

  const {
    eyebrow,
    title,
    description,
    ctaText,
    ctaHref,
    frameworkTitle,
  } = siteContent.hero;

  const supportsFineHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!supportsFineHover()) return;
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

  const updatePortraitFeather = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!supportsFineHover()) return;
    const maskEl = colorRevealMaskRef.current;
    if (!maskEl) return;

    const rect = maskEl.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const gradient = `radial-gradient(135px circle at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 36%, rgba(0,0,0,0.16) 72%, transparent 100%)`;

    maskEl.style.maskImage = gradient;
    maskEl.style.webkitMaskImage = gradient;
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-x-clip overflow-y-hidden bg-[#050506] pt-4 pb-6 sm:pt-6 sm:pb-10 md:pt-8 md:pb-14 flex flex-col justify-center"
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

      <div className="relative z-10 w-full max-w-[1120px] mx-auto px-5 sm:px-6 my-auto">
        <div className="flex flex-col items-center text-center lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:items-center lg:text-left">
          {/* Left Column on Desktop; dissolved via `contents` on mobile to place portrait right beneath eyebrow pill */}
          <div className="contents lg:flex lg:flex-col lg:items-start lg:text-left lg:max-w-xl">
            <div
              className="order-1 lg:order-none inline-flex items-center px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-[#D4AF37]/40 transition-colors duration-200 text-[11.5px] sm:text-[13px] text-[#E7CB73]/95 mb-2 sm:mb-4 lg:mb-6 animate-hero-enter"
              style={{ animationDelay: "40ms" }}
            >
              {eyebrow}
            </div>

            <h1
              className="order-3 lg:order-none font-serif font-normal text-white leading-[1.03] sm:leading-[1.0] tracking-[-0.03em] mb-2.5 sm:mb-4 lg:mb-6 max-w-xl"
              style={{ fontSize: "clamp(33px, 5.8vw, 70px)" }}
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
              className="order-4 lg:order-none text-[13.5px] sm:text-[16px] md:text-[18px] text-zinc-400 leading-[1.52] sm:leading-[1.6] max-w-md sm:max-w-lg mb-5 lg:mb-8 animate-hero-enter"
              style={{ animationDelay: "260ms" }}
            >
              {description}
            </p>

            {/* Primary Book a Call CTA */}
            <div
              className="order-5 lg:order-none animate-hero-enter w-full max-w-sm sm:w-auto sm:max-w-none"
              style={{ animationDelay: "330ms" }}
            >
              <Link
                href={ctaHref}
                className="group inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 text-[14px] sm:text-[15px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] active:scale-[0.98] btn-gold-hover"
              >
                <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
                  <Calendar size={16} />
                </span>
                <span>{ctaText}</span>
                <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column on Desktop / Placed directly under Eyebrow Pill on Mobile */}
          <div
            className="order-2 lg:order-none w-full animate-hero-enter flex justify-center lg:justify-start lg:-ml-4 mt-1 mb-4 sm:mb-6 lg:my-0"
            style={{ animationDelay: "160ms" }}
          >
            <div
              onMouseEnter={updatePortraitFeather}
              onMouseMove={updatePortraitFeather}
              className="group relative w-full max-w-[270px] sm:max-w-[380px] lg:max-w-[462px] h-[215px] sm:h-[340px] lg:h-[475px]"
            >
              {/* Wide unclipped ambient champagne-gold backlight behind Maneesh */}
              <div
                className="absolute -inset-12 pointer-events-none animate-soft-breathe"
                style={{
                  background:
                    "radial-gradient(circle at 50% 38%, rgba(212,175,55,0.11), transparent 60%)",
                }}
              />

              {/* Subtle compact concentric circles behind portrait */}
              <div className="hidden sm:block absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full border border-white/[0.045] pointer-events-none" />
              <div className="hidden sm:block absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[330px] h-[330px] rounded-full border border-[#D4AF37]/[0.06] pointer-events-none" />

              {/* Compact floating micro-tag tucked cleanly outside left shoulder */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * 0.2}px, 0)`,
                }}
                className="hidden sm:block absolute top-[54%] left-0 lg:-left-2 z-20"
              >
                <div className="animate-float-gentle inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B0B0E]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#D4AF37]/40 transition-colors">
                  <span className="inline-flex shrink-0 text-[#E7CB73]">
                    <TrendingUp size={12} />
                  </span>
                  <span className="text-[10px] whitespace-nowrap">
                    <strong className="text-[#E7CB73] font-semibold">$1M+</strong>{" "}
                    <span className="text-zinc-300">Pipeline</span>
                  </span>
                </div>
              </div>

              {/* Compact floating micro-tag tucked cleanly outside right shoulder */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * -0.25}px, ${parallax.y * 0.2}px, 0)`,
                }}
                className="hidden sm:block absolute top-[41%] right-0 lg:-right-2 z-20"
              >
                <div
                  className="animate-float-gentle inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B0B0E]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#D4AF37]/40 transition-colors"
                  style={{ animationDelay: "1.6s" }}
                >
                  <span className="inline-flex shrink-0 text-[#E7CB73]">
                    <ChartBar size={12} />
                  </span>
                  <span className="text-[10px] whitespace-nowrap">
                    <strong className="text-[#E7CB73] font-semibold">$44.5K+</strong>{" "}
                    <span className="text-zinc-300">ARR</span>
                  </span>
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

                  {/* Feathered original-color spotlight reveal following cursor on hover */}
                  <div
                    ref={colorRevealMaskRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
                    style={{
                      maskImage:
                        "radial-gradient(135px circle at 50% 42%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 36%, rgba(0,0,0,0.16) 72%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(135px circle at 50% 42%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.68) 36%, rgba(0,0,0,0.16) 72%, transparent 100%)",
                    }}
                  >
                    <Image
                      src="/maneesh_revamp.png"
                      alt=""
                      fill
                      priority
                      unoptimized
                      className="object-contain object-bottom transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>
                </div>
              </div>

              {/* Balanced signature pill */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * 0.2}px, 0)`,
                }}
                className="absolute left-1/2 -translate-x-1/2 bottom-0 z-10 inline-flex items-center gap-2.5 sm:gap-3.5 px-4 py-2 sm:px-5 sm:py-2.5 max-w-[calc(100%-16px)] rounded-full bg-[#0C0C0F]/95 backdrop-blur-md border border-white/[0.1] group-hover:border-[#D4AF37]/40 transition-colors duration-300 whitespace-nowrap"
              >
                <span className="font-serif text-[16px] sm:text-[19px] text-white leading-none tracking-[0.01em]">
                  {frameworkTitle}
                </span>
                <span className="h-3.5 w-px bg-white/[0.14] shrink-0" />
                <span className="text-[12px] sm:text-[13px] font-medium text-[#E7CB73]">
                  B2B SaaS &amp; AI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
