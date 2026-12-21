"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Compass,
  Layers2,
  Search,
  TrendingUp,
  Zap,
} from "runeicons-react";

const ORBIT_NODES = [
  {
    label: "Business Goals",
    href: "#principle-01",
    Icon: Compass,
    positionClass: "top-[12%] left-[4%] sm:left-[6%]",
    delay: "0s",
  },
  {
    label: "Buying Behavior",
    href: "#principle-02",
    Icon: Search,
    positionClass: "top-[12%] right-[4%] sm:right-[6%]",
    delay: "1.1s",
  },
  {
    label: "Intent & Demand",
    href: "#principle-03",
    Icon: Zap,
    positionClass: "bottom-[12%] left-[4%] sm:left-[6%]",
    delay: "2.2s",
  },
  {
    label: "Connected System",
    href: "#principle-04",
    Icon: Layers2,
    positionClass: "bottom-[12%] right-[4%] sm:right-[6%]",
    delay: "3.3s",
  },
] as const;

export default function ApproachHero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-x-clip overflow-y-hidden bg-[#050506] pt-8 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20 px-5 sm:px-6"
    >
      {/* Subtle cursor-reactive studio light matching "/" Hero */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-[background] duration-300 ease-out"
        style={{
          background:
            "radial-gradient(620px circle at 68% 42%, rgba(212,175,55,0.055), transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto">
        <div className="flex flex-col items-center text-center lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:items-center lg:text-left">
          {/* Left Narrative Column */}
          <div className="contents lg:flex lg:flex-col lg:items-start lg:text-left lg:max-w-xl">
            <div className="order-1 lg:order-none w-full">
              <p className="text-[12.5px] font-medium tracking-[0.04em] text-[#E7CB73] mb-3">
                My Approach
              </p>

              <h1
                className="font-serif font-normal text-white leading-[1.03] sm:leading-[1.01] tracking-[-0.03em] mb-4 sm:mb-5 text-balance"
                style={{ fontSize: "clamp(34px, 5vw, 60px)" }}
              >
                <span className="block animate-hero-enter">
                  Growth Doesn&apos;t Come From Doing More.
                </span>
                <span
                  className="block italic font-normal text-slash-gold-shimmer mt-1 animate-hero-enter"
                  style={{ animationDelay: "120ms" }}
                >
                  It Comes From Doing What Matters.
                </span>
              </h1>
            </div>

            <p
              className="order-3 lg:order-none text-[15px] sm:text-[16px] md:text-[17.5px] text-zinc-400 leading-[1.62] max-w-md sm:max-w-lg mb-7 lg:mb-8 animate-hero-enter"
              style={{ animationDelay: "200ms" }}
            >
              Every business has different customers, market conditions,
              competitive advantages, and growth constraints. That&apos;s why I
              don&apos;t believe in applying the same marketing playbook to
              every business.
            </p>

            <div
              className="order-4 lg:order-none w-full max-w-sm sm:w-auto sm:max-w-none flex flex-col sm:flex-row items-center gap-4 sm:gap-6 animate-hero-enter"
              style={{ animationDelay: "260ms" }}
            >
              <Link
                href="/book-a-call"
                className="group inline-flex w-full sm:w-auto min-h-[48px] items-center justify-center gap-2.5 sm:gap-3 px-7 sm:px-8 py-3.5 text-[15px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] active:scale-[0.98] btn-gold-hover"
              >
                <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
                  <Calendar size={16} />
                </span>
                <span>Book a Call</span>
                <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} />
                </span>
              </Link>

              <a
                href="#principles"
                className="inline-flex items-center gap-1.5 py-2 text-[13.5px] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
              >
                <span>Read the 5 principles</span>
                <span aria-hidden="true">&darr;</span>
              </a>
            </div>
          </div>

          {/* Right Atmospheric Concentric Model (Open Studio Canvas matching "/" Hero) */}
          <div
            className="order-2 lg:order-none w-full flex justify-center my-6 sm:my-8 lg:my-0 animate-hero-enter"
            style={{ animationDelay: "150ms" }}
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] h-[250px] sm:h-[340px] lg:h-[400px] flex items-center justify-center">
              {/* Ambient champagne backlight */}
              <div
                aria-hidden="true"
                className="absolute inset-4 pointer-events-none animate-soft-breathe"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.12), transparent 62%)",
                }}
              />

              {/* Concentric studio hairlines */}
              <div
                aria-hidden="true"
                className="absolute w-[180px] h-[180px] sm:w-[235px] sm:h-[235px] rounded-full border border-[#D4AF37]/[0.14] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] rounded-full border border-white/[0.06] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="hidden sm:block absolute w-[390px] h-[390px] rounded-full border border-white/[0.035] pointer-events-none"
              />

              {/* Center Commercial Impact Focal Disc */}
              <a
                href="#principle-05"
                style={{
                  transform: `translate3d(${parallax.x * -0.4}px, ${parallax.y * -0.35}px, 0)`,
                }}
                className="group relative z-10 w-[108px] h-[108px] sm:w-[132px] sm:h-[132px] rounded-full border border-[#E7CB73]/40 bg-[#0C0A07]/95 backdrop-blur-md shadow-[0_0_40px_rgba(212,175,55,0.15)] hover:border-[#E7CB73]/75 transition-all duration-300 flex flex-col items-center justify-center text-center px-3"
              >
                <span className="inline-flex text-[#E7CB73] mb-1.5 transition-transform duration-300 group-hover:scale-110">
                  <TrendingUp size={15} />
                </span>
                <span className="font-serif italic text-[17px] sm:text-[20px] leading-[1.08] text-slash-gold">
                  Commercial
                  <br />
                  Impact
                </span>
              </a>

              {/* Four Diagonal Principle Pills */}
              {ORBIT_NODES.map(({ label, href, Icon, positionClass, delay }, idx) => {
                const factor = idx % 2 === 0 ? 0.3 : -0.25;
                return (
                  <div
                    key={label}
                    style={{
                      transform: `translate3d(${parallax.x * factor}px, ${parallax.y * 0.25}px, 0)`,
                    }}
                    className={`absolute z-20 ${positionClass}`}
                  >
                    <a
                      href={href}
                      style={{ animationDelay: delay }}
                      className="animate-float-gentle inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#0B0B0E]/90 backdrop-blur-md border border-white/[0.1] hover:border-[#D4AF37]/45 text-[10.5px] sm:text-[11.5px] text-zinc-300 hover:text-[#FAF0D7] transition-colors duration-200 whitespace-nowrap"
                    >
                      <span className="inline-flex shrink-0 text-[#E7CB73]">
                        <Icon size={12} />
                      </span>
                      <span>{label}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
