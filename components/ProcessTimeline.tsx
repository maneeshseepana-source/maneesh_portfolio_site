"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Compass, Layers2, Search, Send, TrendingUp } from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const stageIcons = [Compass, Search, Layers2, Send, TrendingUp];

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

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

      const triggerY = Math.max(250, window.innerHeight * 0.44);
      const startY = firstEl.getBoundingClientRect().top + 36;
      const endY = lastEl.getBoundingClientRect().top + 36;
      const total = Math.max(1, endY - startY);
      const rawProgress = (triggerY - startY) / total;
      const clamped = Math.min(1, Math.max(0, rawProgress));
      setScrollProgress(clamped);

      let reachedIndex = 0;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const stepCenterY = el.getBoundingClientRect().top + 36;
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
      className="pt-24 md:pt-32 pb-14 md:pb-16 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        {/* Left Sticky Narrative + Right 5-Stage Vertical Timeline (Sticky scoped to these 5 steps) */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.86fr_1.14fr] gap-12 lg:gap-20 items-start mb-24">
          <div className="lg:sticky lg:top-36">
            <Reveal>
              <h2 className="font-serif font-normal text-[34px] sm:text-[40px] lg:text-[46px] text-white leading-[1.06] tracking-[-0.025em] mb-5">
                {title.main}{" "}
                <span className="italic font-normal text-slash-gold">
                  {title.highlight}
                </span>
              </h2>
              <div className="space-y-3 text-[15px] md:text-[16px] text-zinc-400 leading-[1.7] max-w-md">
                {descriptionParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            {/* Timeline Section Header cleanly anchored at top of 5-step flow */}
            <div className="pb-5 mb-8 border-b border-white/[0.08] flex items-baseline justify-between gap-4">
              <h3 className="font-serif font-normal text-[28px] sm:text-[32px] lg:text-[34px] text-white leading-[1.1] tracking-[-0.02em]">
                {timelineHeading}
              </h3>
            </div>

            <div ref={timelineRef} className="relative">
              {/* Continuous 1px vertical rail centered through first-to-last squircle nodes */}
              <div
                aria-hidden="true"
                className="absolute left-[19.5px] top-9 bottom-16 w-px bg-white/[0.08]"
              />

              {/* Smooth scroll-driven champagne-gold line fill synced to node centers */}
              <div
                aria-hidden="true"
                className="absolute left-[19.5px] top-9 bottom-16 w-px origin-top bg-gradient-to-b from-[#E7CB73] via-[#D4AF37] to-[#D4AF37]/60 transition-transform duration-150 ease-out"
                style={{ transform: `scaleY(${scrollProgress})` }}
              />

              <div className="space-y-4">
                {steps.map((step, index) => {
                  const Icon = stageIcons[index] ?? Compass;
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
                        className="w-full text-left grid grid-cols-[40px_1fr] gap-4 sm:gap-6 items-start cursor-pointer"
                      >
                        {/* Centered squircle icon node that stays filled gold once reached */}
                        <div className="pt-4">
                          <div
                            className={`relative z-10 w-10 h-10 rounded-lg border flex items-center justify-center transition-all duration-300 ease-out ${
                              isCurrent
                                ? "card-metallic-gold border-[#F5E6BA]/75 text-[#050506] scale-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_22px_rgba(212,175,55,0.28)]"
                                : isReached
                                  ? "card-metallic-gold border-[#F5E6BA]/55 text-[#050506] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_2px_12px_rgba(212,175,55,0.16)]"
                                  : "border-white/[0.12] bg-[#09090B] text-zinc-500 group-hover:border-[#D4AF37]/35 group-hover:text-zinc-300"
                            }`}
                          >
                            <Icon size={17} />
                          </div>
                        </div>

                        {/* Step surface with subtle active & reached illumination */}
                        <div
                          className={`rounded-xl border px-5 sm:px-6 py-4 sm:py-5 transition-all duration-300 ${
                            isCurrent
                              ? "border-[#D4AF37]/30 bg-[#0C0C10]"
                              : isReached
                                ? "border-[#D4AF37]/20 bg-[#0A0A0D]"
                                : "border-transparent bg-transparent group-hover:border-white/[0.08] group-hover:bg-white/[0.01]"
                          }`}
                        >
                          <h4
                            className={`font-serif text-[23px] sm:text-[26px] tracking-[-0.02em] leading-[1.18] mb-2 transition-colors duration-300 ${
                              isReached
                                ? "text-white"
                                : "text-zinc-500 group-hover:text-zinc-200"
                            }`}
                          >
                            <span
                              className={`mr-2 transition-colors duration-300 ${
                                isReached
                                  ? "text-[#E7CB73]"
                                  : "text-zinc-600 group-hover:text-zinc-400"
                              }`}
                            >
                              {step.number}.
                            </span>
                            {step.title}
                          </h4>
                          <p
                            className={`text-[14px] leading-[1.65] transition-colors duration-300 ${
                              isCurrent
                                ? "text-zinc-300"
                                : isReached
                                  ? "text-zinc-400"
                                  : "text-zinc-500 group-hover:text-zinc-400"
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

        {/* Editorial Pull-Quote + Inline Brushed Gold Metrics */}
        <Reveal delay={100}>
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="font-serif font-normal text-[30px] sm:text-[38px] md:text-[44px] text-white leading-[1.12] tracking-[-0.025em] mb-6 text-balance">
              &ldquo;{quote.text}&rdquo;
            </blockquote>

            <div className="inline-flex items-center justify-center gap-2.5 text-[13px] text-zinc-400 mb-14">
              <Image
                src="/maneesh_revamp.png"
                alt="Maneesh Seepana"
                width={24}
                height={24}
                className="w-6 h-6 rounded-full object-cover object-top border border-[#D4AF37]/40 bg-[#101014]"
              />
              <span className="text-white font-medium">{quote.author}</span>
              <span className="text-zinc-600">·</span>
              <span>{quote.role}</span>
            </div>

            <div className="pt-10 pb-6 px-8 rounded-2xl bg-slash-gold-glow">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 max-w-4xl mx-auto">
                <h3 className="font-serif text-[30px] md:text-[38px] text-white tracking-[-0.02em] leading-none text-center md:text-left shrink-0">
                  {metricsHeading}
                </h3>

                <div className="flex flex-wrap sm:flex-nowrap items-center justify-center md:justify-end gap-12 md:gap-16">
                  {metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="text-center md:text-left"
                    >
                      <div className="text-[40px] md:text-[48px] font-medium text-slash-gold tracking-[-0.03em] leading-none mb-2">
                        {metric.value}
                      </div>
                      <div className="text-[13px] text-zinc-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
