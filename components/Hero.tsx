"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Calendar } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const [activeChannel, setActiveChannel] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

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
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveChannel((prev) => (prev + 1) % portraitChannels.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isPaused, portraitChannels.length]);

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

  const currentChannel =
    portraitChannels[activeChannel] ?? portraitChannels[0];

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-[#050506] pt-10 pb-16 md:pt-14 md:pb-24"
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

      <div className="relative z-10 max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-10 items-center">
          {/* Left Column: Staggered Editorial Entrance + Shimmer Gold Headline */}
          <div className="flex flex-col items-start text-left max-w-xl">
            <div
              className="inline-flex items-center px-3.5 py-1 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-[#D4AF37]/40 transition-colors duration-200 text-[12px] text-[#E7CB73]/95 mb-6 animate-hero-enter"
              style={{ animationDelay: "40ms" }}
            >
              {eyebrow}
            </div>

            <h1
              className="font-serif font-normal text-white leading-[1.0] tracking-[-0.03em] mb-6"
              style={{ fontSize: "clamp(46px, 5.4vw, 68px)" }}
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
              className="text-[16px] md:text-[17px] text-zinc-400 leading-[1.65] max-w-lg mb-9 animate-hero-enter"
              style={{ animationDelay: "260ms" }}
            >
              {description}
            </p>

            {/* Primary CTA Button + Clean Text Link */}
            <div
              className="flex flex-wrap items-center gap-7 animate-hero-enter"
              style={{ animationDelay: "330ms" }}
            >
              <Link
                href={ctaHref}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[14px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] active:scale-[0.98] btn-gold-hover"
              >
                <Calendar
                  className="w-4 h-4 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6"
                  strokeWidth={2}
                />
                <span>{ctaText}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>

              <Link
                href={secondaryLinkHref}
                className="group relative inline-flex items-center gap-2 py-1 text-[13px] font-medium text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#D4AF37]/60 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
              >
                <span>{secondaryLinkText}</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Shifted slightly left with subtle cursor depth parallax */}
          <div
            className="animate-hero-enter flex justify-center lg:justify-start lg:-ml-4"
            style={{ animationDelay: "160ms" }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="group relative w-full max-w-[460px] h-[500px] sm:h-[545px]">
              {/* Subtle breathing champagne rim light behind Maneesh */}
              <div
                className="absolute inset-8 rounded-full pointer-events-none blur-3xl animate-soft-breathe"
                style={{
                  background:
                    "radial-gradient(circle at 52% 40%, rgba(212,175,55,0.14), transparent 68%)",
                }}
              />

              {/* Alpha-feathered portrait with micro-parallax depth */}
              <div
                className="relative w-full h-full overflow-hidden transition-transform duration-500 ease-out"
                style={{
                  transform: `translate3d(${parallax.x * -0.5}px, ${parallax.y * -0.4}px, 0)`,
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
                  className="object-cover object-[48%_10%] scale-[1.12] origin-top transition-transform duration-700 ease-out group-hover:scale-[1.14]"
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

              {/* Interactive Glass Identity Card (clicks cycle Core Focus) */}
              <button
                type="button"
                onClick={() =>
                  setActiveChannel((prev) => (prev + 1) % portraitChannels.length)
                }
                style={{
                  transform: `translate3d(${parallax.x * 0.35}px, ${parallax.y * 0.25}px, 0)`,
                }}
                className="absolute inset-x-2 bottom-0 rounded-xl bg-[#0D0D10]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#D4AF37]/40 transition-all duration-300 px-5 py-3.5 z-10 shadow-[0_18px_45px_rgba(0,0,0,0.75)] flex items-center justify-between gap-4 text-left cursor-pointer active:scale-[0.99]"
              >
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
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Capability Strip with Spotlight Dimming Hover */}
        <div
          className="mt-14 pt-8 border-t border-white/[0.07] animate-hero-enter"
          style={{ animationDelay: "400ms" }}
        >
          <p className="text-[12px] text-zinc-500 text-center mb-6">
            {capabilitiesLabel}
          </p>
          <div className="group/strip grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {capabilities.map((item) => (
              <div
                key={item}
                className="py-2 text-[14px] font-medium tracking-[-0.015em] text-zinc-400 transition-all duration-200 cursor-default group-hover/strip:opacity-40 hover:!opacity-100 hover:text-[#E7CB73] hover:-translate-y-0.5"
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
