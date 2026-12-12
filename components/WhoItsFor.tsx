"use client";

import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const SILVER_GRADIENT =
  "linear-gradient(180deg, #f6f6fa 0%, #c8c8d4 46%, #747482 82%, #2c2c34 100%)";
const GOLD_GRADIENT =
  "linear-gradient(180deg, #fbf0cd 0%, #e7cb73 48%, #9b782b 82%, #3a2d13 100%)";

const INNER_VERTICES = [
  { left: "33.3333%", top: "50%", delay: "0s" },
  { left: "66.6667%", top: "50%", delay: "2.4s" },
];

function VertexStar({
  left,
  top,
  delay,
}: {
  left: string;
  top: string;
  delay: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ left, top }}
      className="pointer-events-none hidden sm:flex items-center justify-center absolute z-20 -translate-x-1/2 -translate-y-1/2"
    >
      <span
        style={{ animationDelay: delay }}
        className="animate-vertex-twinkle inline-flex items-center justify-center text-[#E7CB73] bg-[#050506] p-1 rounded-full"
      >
        <svg width={12} height={12} viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0 L9.45 6.55 L16 8 L9.45 9.45 L8 16 L6.55 9.45 L0 8 L6.55 6.55 Z" />
        </svg>
      </span>
    </span>
  );
}

function MetallicLogo({
  name,
  src,
  sizeClass,
  tone,
  label,
}: {
  name: string;
  src: string;
  sizeClass: string;
  tone: "silver" | "gold";
  label?: string;
}) {
  const gradient = tone === "silver" ? SILVER_GRADIENT : GOLD_GRADIENT;

  return (
    <div className="group relative flex items-center justify-center h-[92px] sm:h-[148px] px-4 sm:px-6 border-b border-r border-white/[0.06] even:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 sm:border-0">
      <div
        className={`flex items-center justify-center gap-2.5 max-w-full scale-[0.74] sm:scale-100 transition-all duration-300 ease-out group-hover:scale-[0.78] sm:group-hover:scale-[1.03] ${tone === "silver"
            ? "opacity-85 group-hover:opacity-100"
            : "opacity-90 group-hover:opacity-100"
          }`}
      >
        <div
          role="img"
          aria-label={name}
          title={name}
          className={`${sizeClass} shrink-0`}
          style={{
            background: gradient,
            WebkitMaskImage: `url("${src}")`,
            maskImage: `url("${src}")`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
        {label && (
          <span
            className="font-sans font-semibold text-[21px] sm:text-[23px] tracking-[-0.03em] leading-none whitespace-nowrap select-none"
            style={{
              background: gradient,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {label}
          </span>
        )}
      </div>
      {/* Linear-style subtle dark obsidian bottom falloff across every logo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#050506]/75 via-[#050506]/25 to-transparent transition-opacity duration-300 group-hover:opacity-35"
      />
    </div>
  );
}

function AndMoreCell() {
  return (
    <div className="group relative flex items-center justify-center h-[92px] sm:h-[148px] px-4 sm:px-6 border-b border-r border-white/[0.06] even:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 sm:border-0">
      <span
        className="font-serif italic text-[26px] sm:text-[29px] leading-none tracking-[-0.02em] opacity-90 group-hover:opacity-100 scale-[0.82] sm:scale-100 group-hover:scale-[0.86] sm:group-hover:scale-[1.03] transition-all duration-300 ease-out select-none"
        style={{
          background: GOLD_GRADIENT,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          paddingInline: "0.08em",
        }}
      >
        &amp; more
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#050506]/75 via-[#050506]/25 to-transparent transition-opacity duration-300 group-hover:opacity-35"
      />
    </div>
  );
}

export default function WhoItsFor() {
  const { title, description, logos } = siteContent.whoItsFor;
  const logoCells = [
    ...logos.slice(0, 3).map((logo) => ({ ...logo, tone: "silver" as const })),
    ...logos.slice(3, 5).map((logo) => ({ ...logo, tone: "gold" as const })),
  ];

  return (
    <section
      id="who-its-for"
      className="py-16 md:py-28 px-5 sm:px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-14 md:mb-16">
            <h2 className="section-heading mb-3 sm:mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
              {title.suffix ? ` ${title.suffix}` : ""}
            </h2>
            <p className="text-[14.5px] sm:text-[15px] md:text-[16px] text-zinc-400 leading-[1.6] sm:leading-[1.65]">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Open 2x3 Architectural Line Grid (faded extremes, stars dead-centered on interior intersections) */}
        <Reveal delay={60}>
          <div className="relative max-w-[960px] mx-auto">
            {/* Internal horizontal seam faded softly at left & right extremes */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-x-0 top-1/2 -translate-y-1/2 h-px overflow-hidden"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 12%, rgba(255,255,255,0.1) 88%, transparent 100%)",
              }}
            >
              <div
                className="h-full w-44 animate-banner-shimmer"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(231, 203, 115, 0.55), transparent)",
                }}
              />
            </div>

            {/* Internal vertical seams faded softly at top & bottom extremes */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 left-1/3 -translate-x-1/2 w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.1) 16%, rgba(255,255,255,0.1) 84%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 left-2/3 -translate-x-1/2 w-px"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.1) 16%, rgba(255,255,255,0.1) 84%, transparent 100%)",
              }}
            />

            {/* Dead-centered 4-point champagne-gold stars at the two inner cross intersections */}
            {INNER_VERTICES.map((v, i) => (
              <VertexStar
                key={i}
                left={v.left}
                top={v.top}
                delay={v.delay}
              />
            ))}

            <div className="grid grid-cols-2 sm:grid-cols-3">
              {logoCells.map((cell, idx) => (
                <MetallicLogo
                  key={`${cell.tone}-${cell.name}-${idx}`}
                  name={cell.name}
                  src={cell.src}
                  sizeClass={cell.sizeClass}
                  tone={cell.tone}
                  label={"label" in cell ? cell.label : undefined}
                />
              ))}
              <AndMoreCell />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
