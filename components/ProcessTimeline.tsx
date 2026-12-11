"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Chart52Glass,
  CompassRound2Glass,
  MagnifyingGlass2Glass,
  SendGlass,
  Zap2Glass,
} from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const stageIcons = [
  CompassRound2Glass,
  MagnifyingGlass2Glass,
  Zap2Glass,
  SendGlass,
  Chart52Glass,
];

function formatMetricAtProgress(rawValue: string, progress: number): string {
  if (progress >= 1) return rawValue;
  const match = rawValue.match(/^([^0-9.-]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return rawValue;

  const [, prefix, numStr, suffix] = match;
  const target = Number(numStr);
  const clamped = Math.max(0, progress);

  if (suffix.startsWith("M") && target === 1) {
    const kValue = Math.min(999, Math.round(850 + 149 * clamped));
    return `${prefix}${kValue}K`;
  }

  if (numStr.includes(".")) {
    const decimals = numStr.split(".")[1]?.length ?? 1;
    const minVal = target > 5 ? Number((target * 0.85).toFixed(decimals)) : 0;
    const current = minVal + (target - minVal) * clamped;
    return `${prefix}${current.toFixed(decimals)}${suffix}`;
  }

  const startInt = Math.round(target * 0.85);
  return `${prefix}${Math.round(startInt + (target - startInt) * clamped)}${suffix}`;
}

export default function ProcessTimeline() {
  const {
    title,
    descriptionParagraphs,
    timelineHeading,
    steps,
    quote,
    metricsHeading,
    metrics,
  } = siteContent.processTimeline;

  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [quoteVisible, setQuoteVisible] = useState(false);
  const [metricProgress, setMetricProgress] = useState(0);

  const fullQuote = `\u201C${quote.text}\u201D`;
  const highlightPhrase = quote.highlight ?? "";
  const hlStart = highlightPhrase ? fullQuote.indexOf(highlightPhrase) : -1;
  const hlEnd = hlStart >= 0 ? hlStart + highlightPhrase.length : -1;

  const quoteTokens = (() => {
    const tokens: { prefix: string; highlighted: string; suffix: string }[] = [];
    let cursor = 0;
    for (const word of fullQuote.split(" ")) {
      const start = cursor;
      const end = start + word.length;
      cursor = end + 1;

      if (hlStart < 0 || end <= hlStart || start >= hlEnd) {
        tokens.push({ prefix: word, highlighted: "", suffix: "" });
        continue;
      }

      const relStart = Math.max(0, hlStart - start);
      const relEnd = Math.min(word.length, hlEnd - start);
      tokens.push({
        prefix: word.slice(0, relStart),
        highlighted: word.slice(relStart, relEnd),
        suffix: word.slice(relEnd),
      });
    }
    return tokens;
  })();

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const raf = requestAnimationFrame(() => {
        setQuoteVisible(true);
        setMetricProgress(1);
      });
      return () => cancelAnimationFrame(raf);
    }

    let rafId = 0;
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;

    const updateQuoteAndMetrics = () => {
      rafId = 0;
      const currentY = window.scrollY;
      const scrollingUp = currentY < lastScrollY;
      lastScrollY = currentY;

      const vh = window.innerHeight;

      const quoteEl = quoteRef.current;
      if (quoteEl) {
        const qRect = quoteEl.getBoundingClientRect();
        if (qRect.top >= vh + 40) {
          // Reset only when cleanly below the viewport so top->down scroll replays
          setQuoteVisible(false);
        } else if (qRect.bottom < 0 || qRect.top <= vh * 0.94) {
          // Reveal promptly as the quote enters the bottom of the viewport
          setQuoteVisible(true);
        }
      }

      const metricsEl = metricsRef.current;
      if (metricsEl) {
        const mRect = metricsEl.getBoundingClientRect();
        if (mRect.top >= vh + 40) {
          setMetricProgress(0);
        } else if (mRect.top < 0) {
          setMetricProgress(1);
        } else if (!scrollingUp) {
          const startY = vh * 0.96;
          const endY = vh * 0.72;
          const raw = (startY - mRect.top) / Math.max(1, startY - endY);
          const clamped = Math.min(1, Math.max(0, raw));
          setMetricProgress((prev) => Math.max(prev, clamped));
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateQuoteAndMetrics);
      }
    };

    const initialRaf = requestAnimationFrame(updateQuoteAndMetrics);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(initialRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      requestAnimationFrame(() => {
        setScrollProgress(1);
        setActiveStep(steps.length - 1);
      });
      return;
    }

    let rafId = 0;

    const updateTimeline = () => {
      rafId = 0;
      const firstEl = stepRefs.current[0];
      const lastEl = stepRefs.current[steps.length - 1];
      if (!firstEl || !lastEl) return;

      const triggerY =
        window.innerWidth < 1024
          ? window.innerHeight * 0.58
          : Math.max(250, window.innerHeight * 0.46);
      const startY = firstEl.getBoundingClientRect().top + 22;
      const endY = lastEl.getBoundingClientRect().top + 22;
      const total = Math.max(1, endY - startY);
      const rawProgress = (triggerY - startY) / total;
      const clamped = Math.min(1, Math.max(0, rawProgress));
      setScrollProgress(clamped);

      let reachedIndex = 0;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const stepCenterY = el.getBoundingClientRect().top + 22;
        if (stepCenterY <= triggerY) {
          reachedIndex = idx;
        }
      });
      setActiveStep(reachedIndex);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTimeline);
      }
    };

    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [steps.length]);

  const scrollToStep = (idx: number) => {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="process"
      className="pt-12 md:pt-28 pb-8 md:pb-14 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pb-10 sm:pb-20 md:pb-24">
        {/* Left Sticky Narrative + Right 5-Stage Vertical Timeline (Sticky scoped to these 5 steps) */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.86fr_1.14fr] gap-7 sm:gap-10 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-40">
            <Reveal>
              <h2 className="section-heading mb-3 sm:mb-6">
                {title.main}{" "}
                <span className="italic font-normal text-slash-gold">
                  {title.highlight}
                </span>
              </h2>
              <div className="space-y-3 text-[14px] sm:text-[15px] md:text-[16px] leading-[1.6] sm:leading-[1.7] max-w-md">
                {descriptionParagraphs.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={idx === 1 ? "text-zinc-200" : "text-zinc-400"}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-1">
            {/* Timeline Subheading clearly ranked below the primary section headline */}
            <h3 className="font-serif font-normal text-[21px] sm:text-[26px] lg:text-[28px] text-zinc-200 leading-[1.15] tracking-[-0.02em] mb-5 sm:mb-7">
              {timelineHeading}
            </h3>

            <div ref={timelineRef} className="relative">
              {/* Continuous 1px vertical rail centered through first-to-last squircle nodes */}
              <div
                aria-hidden="true"
                className="absolute left-[15.5px] sm:left-[19.5px] top-4 sm:top-5 bottom-14 sm:bottom-12 w-px bg-white/[0.08]"
              />

              {/* Smooth scroll-driven champagne-gold line fill synced to node centers */}
              <div
                aria-hidden="true"
                className="absolute left-[15.5px] sm:left-[19.5px] top-4 sm:top-5 bottom-14 sm:bottom-12 w-px origin-top bg-gradient-to-b from-[#E7CB73] via-[#D4AF37] to-[#D4AF37]/60 transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${scrollProgress})` }}
              />

              <div className="space-y-5 sm:space-y-8">
                {steps.map((step, index) => {
                  const Icon = stageIcons[index] ?? CompassRound2Glass;
                  const isReached = index <= activeStep;
                  const isCurrent = index === activeStep;

                  return (
                    <div
                      key={step.number}
                      ref={(el) => {
                        stepRefs.current[index] = el;
                      }}
                      className="group"
                    >
                      <button
                        type="button"
                        onClick={() => scrollToStep(index)}
                        className="w-full text-left grid grid-cols-[32px_1fr] sm:grid-cols-[40px_1fr] gap-3.5 sm:gap-7 items-start cursor-pointer"
                      >
                        {/* Centered squircle icon node that stays filled gold once reached */}
                        <div className="pt-0.5">
                          <div
                            className={`relative z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-lg border flex items-center justify-center transition-all duration-300 ease-out ${isCurrent
                                ? "bg-gradient-to-b from-[#49360E] via-[#2C2008] to-[#150F03] border-[#F5E6BA]/85 scale-105 shadow-[inset_0_1px_0_rgba(255,244,206,0.38),0_4px_22px_rgba(212,175,55,0.32)]"
                                : isReached
                                  ? "bg-gradient-to-b from-[#3A2B0C] via-[#241A07] to-[#120D03] border-[#F5E6BA]/55 shadow-[inset_0_1px_0_rgba(245,230,186,0.26),0_2px_14px_rgba(212,175,55,0.2)]"
                                  : "border-white/[0.12] bg-gradient-to-b from-[#131317] to-[#08080B] opacity-65 group-hover:opacity-100 group-hover:border-[#D4AF37]/40"
                              }`}
                          >
                            <span className="inline-flex scale-[0.88] sm:scale-100">
                              <Icon size={20} />
                            </span>
                          </div>
                        </div>

                        {/* Open borderless step copy with clear active / reached / upcoming hierarchy */}
                        <div className="pt-0.5 sm:pt-1">
                          <h4
                            className={`font-serif text-[20px] sm:text-[25px] tracking-[-0.02em] leading-[1.18] mb-1 sm:mb-1.5 transition-colors duration-300 ${isCurrent
                                ? "text-white"
                                : isReached
                                  ? "text-zinc-200 group-hover:text-white"
                                  : "text-zinc-300/80 group-hover:text-white"
                              }`}
                          >
                            <span
                              className={`mr-2 transition-colors duration-300 ${isCurrent
                                  ? "text-[#E7CB73]"
                                  : isReached
                                    ? "text-[#E7CB73]/85"
                                    : "text-zinc-500 group-hover:text-zinc-300"
                                }`}
                            >
                              {step.number}.
                            </span>
                            {step.title}
                          </h4>
                          <p
                            className={`text-[13px] sm:text-[14px] md:text-[15px] leading-[1.55] sm:leading-[1.65] max-w-lg transition-colors duration-300 ${isCurrent
                                ? "text-zinc-400"
                                : isReached
                                  ? "text-zinc-500"
                                  : "text-zinc-500/80 group-hover:text-zinc-400"
                              }`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Pull-Quote + Inline Brushed Gold Metrics */}
      <div className="border-t border-white/[0.07] pt-10 md:pt-24 px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <blockquote
              ref={quoteRef}
              aria-label={`“${quote.text}”`}
              className="font-serif font-normal text-[25px] sm:text-[38px] md:text-[44px] text-white leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] mb-4 sm:mb-6 text-balance"
            >
              {quoteTokens.map((token, idx) => (
                <span key={`${token.prefix}${token.highlighted}${token.suffix}-${idx}`} aria-hidden="true">
                  <span
                    style={{
                      transitionDelay: quoteVisible ? `${idx * 35}ms` : "0ms",
                      transitionDuration: quoteVisible ? "520ms" : "180ms",
                      transitionTimingFunction: "cubic-bezier(0.25, 1, 0.35, 1)",
                      willChange: quoteVisible ? "auto" : "opacity, transform, filter",
                    }}
                    className={`inline-block transition-[opacity,transform,filter] ${quoteVisible
                        ? "opacity-100 translate-y-0 blur-0"
                        : "opacity-0 translate-y-2 blur-[2.5px]"
                      }`}
                  >
                    {token.prefix}
                    {token.highlighted && (
                      <span className="italic text-slash-gold">
                        {token.highlighted}
                      </span>
                    )}
                    {token.suffix}
                  </span>
                  {idx < quoteTokens.length - 1 ? " " : ""}
                </span>
              ))}
            </blockquote>

            <Reveal delay={40}>
              <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] sm:text-[13px] text-zinc-400 mb-8 sm:mb-14">
                <Image
                  src="/maneesh_revamp.png"
                  alt="Maneesh Seepana"
                  width={24}
                  height={24}
                  className="w-6 h-6 rounded-full object-cover object-top border border-[#D4AF37]/40 bg-[#101014]"
                />
                <span className="text-white font-medium">{quote.author}</span>
                <span className="text-zinc-600 hidden sm:inline">·</span>
                <span>{quote.role}</span>
              </div>

              <div
                ref={metricsRef}
                className="pt-6 pb-4 sm:pt-10 sm:pb-6 px-4 sm:px-8 rounded-2xl bg-slash-gold-glow"
              >
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 md:gap-12 max-w-4xl mx-auto">
                  <h3 className="font-serif text-[26px] sm:text-[30px] md:text-[38px] text-white tracking-[-0.02em] leading-none text-center md:text-left shrink-0">
                    {metricsHeading}
                  </h3>

                  <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-start sm:items-center justify-center md:justify-end gap-4 sm:gap-12 md:gap-16 w-full sm:w-auto">
                    {metrics.map((metric) => {
                      const settled = metricProgress >= 1;
                      const displayValue = formatMetricAtProgress(
                        metric.value,
                        metricProgress
                      );
                      return (
                        <div
                          key={metric.label}
                          className="text-center md:text-left md:min-w-[144px]"
                        >
                          <div className="relative inline-block text-[32px] sm:text-[40px] md:text-[48px] font-medium tracking-[-0.03em] leading-none mb-1.5 sm:mb-2 tabular-nums">
                            <span
                              className={`block text-slash-silver transition-opacity duration-700 ease-out ${settled ? "opacity-0" : "opacity-100"
                                }`}
                            >
                              {displayValue}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`absolute inset-0 text-slash-gold transition-opacity duration-700 ease-out ${settled ? "opacity-100" : "opacity-0"
                                }`}
                            >
                              {displayValue}
                            </span>
                          </div>
                          <div className="text-[11.5px] sm:text-[13px] text-zinc-400 leading-snug">
                            {metric.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
