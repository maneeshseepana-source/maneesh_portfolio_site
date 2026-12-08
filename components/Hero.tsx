"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiCalendar, FiLayers, FiTrendingUp } from "react-icons/fi";
import { siteContent } from "../data/siteContent";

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
                <FiCalendar
                  className="w-[17px] h-[17px] text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6"
                  strokeWidth={2}
                />
                <span>{ctaText}</span>
                <FiArrowUpRight
                  className="w-[17px] h-[17px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

              {/* Subtle compact floating pill - upper left clear of face & shoulders */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.25}px, 0)`,
                }}
                className="hidden sm:inline-flex absolute top-6 left-0 z-20 items-center gap-2 px-3 py-1.5 rounded-full bg-[#0C0C10]/85 backdrop-blur-md border border-white/[0.08] text-[11px] text-zinc-300"
              >
                <FiTrendingUp className="w-3.5 h-3.5 text-[#E7CB73]" />
                <span>Paid &amp; Search</span>
              </div>

              {/* Subtle compact floating pill - upper right clear of face & shoulders */}
              <div
                style={{
                  transform: `translate3d(${parallax.x * -0.3}px, ${parallax.y * 0.25}px, 0)`,
                }}
                className="hidden sm:inline-flex absolute top-14 right-0 z-20 items-center gap-2 px-3 py-1.5 rounded-full bg-[#0C0C10]/85 backdrop-blur-md border border-white/[0.08] text-[11px] text-zinc-300"
              >
                <FiLayers className="w-3.5 h-3.5 text-[#E7CB73]" />
                <span>Content &amp; Distribution</span>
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
