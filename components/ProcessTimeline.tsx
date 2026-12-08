"use client";

import { useState, useEffect, useRef } from "react";
import { siteContent } from "../data/siteContent";

export default function ProcessTimeline() {
  const { title, description, steps } = siteContent.processTimeline;
  const [activeStep, setActiveStep] = useState<number>(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [fillHeight, setFillHeight] = useState(0);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowCenter = window.innerHeight * 0.55;
      let closestIndex = 0;
      let minDistance = Infinity;

      const firstStep = stepRefs.current[0];
      const lastStep = stepRefs.current[stepRefs.current.length - 1];

      stepRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const distance = Math.abs(rect.top - windowCenter);
          if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
          }
        }
      });

      setActiveStep(closestIndex);

      if (firstStep && lastStep) {
        const firstRect = firstStep.getBoundingClientRect();
        const lastRect = lastStep.getBoundingClientRect();

        const totalLineHeight = Math.max(0, lastRect.top - firstRect.top);
        setLineHeight(totalLineHeight);

        const scrollOffset = windowCenter - firstRect.top;
        const clamped = Math.max(0, Math.min(totalLineHeight, scrollOffset));
        setFillHeight(clamped);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    handleScroll();
    const timeoutId = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section
      id="process"
      className="py-20 md:py-28 px-6 border-t border-white/[0.07] bg-[#050507]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 lg:gap-20 items-start">
        {/* Sticky Intro */}
        <div className="lg:sticky lg:top-28">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] mb-4">
            Execution Cadence
          </span>
          <h2 className="font-serif font-normal text-[40px] md:text-[52px] text-[#FAFAFA] mb-5 leading-[1.04] tracking-[-0.025em]">
            {title}
          </h2>
          <p className="text-[16px] md:text-[18px] text-zinc-400 leading-[1.65] max-w-md font-light">
            {description}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-10 md:pl-14 flex flex-col gap-8">
          {/* Background track */}
          <div
            className="absolute top-[28px] left-[9px] w-px bg-white/[0.12] z-0"
            style={{ height: `${lineHeight}px` }}
          />

          {/* Active gold track */}
          <div
            className="absolute top-[28px] left-[9px] w-px bg-gradient-to-b from-[#D4AF37] to-[#E7CB73] z-10 transition-[height] duration-75"
            style={{ height: `${fillHeight}px` }}
          >
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-6 bg-[#D4AF37] opacity-60 blur-[5px] rounded-full" />
          </div>

          {steps.map((step, index) => {
            const isActive = index <= activeStep;
            const isCurrent = index === activeStep;

            return (
              <div
                key={step.title}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className="relative z-20"
              >
                {/* Node dot */}
                <div
                  className={`absolute top-6 -left-[40px] md:-left-[56px] w-5 h-5 rounded-full border bg-[#050507] transition-all duration-300 flex items-center justify-center ${
                    isActive
                      ? "border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.45)]"
                      : "border-white/20"
                  }`}
                >
                  <div
                    className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                      isActive ? "bg-[#D4AF37] scale-100" : "bg-transparent scale-0"
                    }`}
                  />
                </div>

                {/* Phase Card */}
                <div
                  className={`rounded-2xl border p-7 md:p-8 transition-all duration-500 ${
                    isCurrent
                      ? "bg-[#0C0C11] border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hairline-sheen-gold"
                      : isActive
                      ? "bg-[#09090D] border-white/[0.1]"
                      : "bg-[#07070A] border-white/[0.06] opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.2em] ${
                        isCurrent ? "text-[#E7CB73]" : "text-zinc-500"
                      }`}
                    >
                      Phase 0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-serif font-normal text-[28px] md:text-[32px] text-[#FAFAFA] tracking-[-0.015em] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[15px] md:text-[16px] text-zinc-400 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
