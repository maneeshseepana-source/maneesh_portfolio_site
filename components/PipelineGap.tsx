"use client";

import { Activity, Funnel, TrendingUp, Ungroup } from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const gapIcons = [Funnel, Ungroup, Activity, TrendingUp];

function GapVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      // 01. Traffic Without Conversions: Broad traffic streams dropping off before a narrow gate
      return (
        <svg
          viewBox="0 0 280 76"
          className="w-full max-w-[260px] h-[72px]"
          aria-hidden="true"
        >
          {/* Broad incoming traffic lines converging then scattering */}
          <path
            d="M16 14 C75 14, 105 28, 138 34 C155 34, 165 18, 184 12"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M16 28 C78 28, 108 35, 138 37 C156 37, 168 26, 186 22"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M16 48 C78 48, 108 41, 138 39 C156 39, 168 50, 186 54"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M16 62 C75 62, 105 48, 138 42 C155 42, 165 58, 184 64"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          {/* Narrow threshold gate */}
          <line
            x1="142"
            y1="14"
            x2="142"
            y2="31"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <line
            x1="142"
            y1="45"
            x2="142"
            y2="62"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />

          {/* Solitary thread passing through to qualified opportunity */}
          <path
            d="M16 38 L254 38"
            fill="none"
            stroke="#E7CB73"
            className="opacity-65 group-hover:opacity-100 transition-opacity duration-300"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle
            cx="256"
            cy="38"
            r="3"
            fill="#E7CB73"
            className="opacity-70 group-hover:opacity-100 transition-opacity duration-300"
          />
        </svg>
      );

    case 1:
      // 02. Disconnected Marketing: Isolated channel nodes without a unified core
      return (
        <svg
          viewBox="0 0 280 76"
          className="w-full max-w-[260px] h-[72px]"
          aria-hidden="true"
        >
          {/* Broken dashed links showing missing orchestration */}
          <line
            x1="62"
            y1="24"
            x2="128"
            y2="38"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <line
            x1="62"
            y1="54"
            x2="128"
            y2="38"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <line
            x1="218"
            y1="24"
            x2="152"
            y2="38"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <line
            x1="218"
            y1="54"
            x2="152"
            y2="38"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />

          {/* Four isolated channel nodes */}
          {[
            { cx: 52, cy: 22 },
            { cx: 52, cy: 54 },
            { cx: 228, cy: 22 },
            { cx: 228, cy: 54 },
          ].map((pt, i) => (
            <g key={i}>
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r="9"
                fill="#0A0A0D"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
              />
              <circle
                cx={pt.cx}
                cy={pt.cy}
                r="2.5"
                fill="rgba(255,255,255,0.45)"
              />
            </g>
          ))}

          {/* Missing central strategy anchor (dashed ring warming gold on hover) */}
          <circle
            cx="140"
            cy="38"
            r="12"
            fill="#070709"
            stroke="#E7CB73"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            className="opacity-40 group-hover:opacity-90 transition-opacity duration-300"
          />
          <circle
            cx="140"
            cy="38"
            r="2.5"
            fill="#E7CB73"
            className="opacity-45 group-hover:opacity-100 transition-opacity duration-300"
          />
        </svg>
      );

    case 2:
      // 03. An Inconsistent Pipeline: Boom-and-bust spike & drought waveform
      return (
        <svg
          viewBox="0 0 280 76"
          className="w-full max-w-[260px] h-[72px]"
          aria-hidden="true"
        >
          {/* Baseline horizon */}
          <line
            x1="12"
            y1="60"
            x2="268"
            y2="60"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          {/* Volatile peaks followed by dry troughs */}
          <path
            d="M14 54 C32 54, 42 16, 62 16 C82 16, 92 58, 122 58 L156 58 C176 58, 186 24, 204 24 C222 24, 232 58, 266 58"
            fill="none"
            stroke="#E7CB73"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="opacity-65 group-hover:opacity-100 transition-opacity duration-300"
          />
          <circle cx="62" cy="16" r="2.75" fill="#E7CB73" />
          <circle cx="139" cy="58" r="2.25" fill="rgba(255,255,255,0.35)" />
          <circle cx="204" cy="24" r="2.75" fill="#E7CB73" />
        </svg>
      );

    case 3:
    default:
      // 04. Rising Acquisition Costs: Diverging rising cost curve vs flattening pipeline return
      return (
        <svg
          viewBox="0 0 280 76"
          className="w-full max-w-[260px] h-[72px]"
          aria-hidden="true"
        >
          {/* Flattening pipeline return curve */}
          <path
            d="M16 56 C85 52, 155 48, 262 47"
            fill="none"
            stroke="rgba(255,255,255,0.24)"
            strokeWidth="1.3"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          {/* Rising customer acquisition cost curve */}
          <path
            d="M16 58 C95 54, 175 38, 260 14"
            fill="none"
            stroke="#E7CB73"
            strokeWidth="1.75"
            strokeLinecap="round"
            className="opacity-70 group-hover:opacity-100 transition-opacity duration-300"
          />
          <circle cx="260" cy="14" r="3" fill="#E7CB73" />
        </svg>
      );
  }
}

export default function PipelineGap() {
  const { title, description, prompt, items } = siteContent.pipelineGap;

  return (
    <section
      id="challenge"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-16 items-end mb-14 md:mb-16">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em]">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
            </h2>

            <div>
              <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.7] mb-3">
                {description}
              </p>
              <p className="font-serif italic text-[20px] md:text-[22px] text-[#E7CB73]">
                {prompt}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Architectural 2x2 Storytelling Friction Matrix */}
        <Reveal delay={70}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden">
            {items.map((item, idx) => {
              const Icon = gapIcons[idx] ?? Funnel;
              return (
                <div
                  key={item.number}
                  className="group bg-[#08080B] hover:bg-[#0C0C10] transition-colors duration-300 p-8 md:p-10 flex flex-col justify-between gap-8"
                >
                  {/* Visual Storytelling Diagram */}
                  <div className="h-24 rounded-xl bg-[#050506] border border-white/[0.05] group-hover:border-[#D4AF37]/25 transition-colors duration-300 px-5 flex items-center justify-center">
                    <GapVisual index={idx} />
                  </div>

                  {/* Diagnostic Narrative */}
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2.5">
                      <h3 className="font-serif text-[25px] sm:text-[28px] text-white tracking-[-0.02em] leading-[1.15]">
                        <span className="text-[#E7CB73] mr-2">
                          {item.number}.
                        </span>
                        {item.title}
                      </h3>
                      <span className="inline-flex shrink-0 text-zinc-600 group-hover:text-[#E7CB73] transition-colors duration-300">
                        <Icon size={16} />
                      </span>
                    </div>

                    <p className="text-[14px] md:text-[15px] text-zinc-400 group-hover:text-zinc-300 transition-colors duration-300 leading-[1.65] max-w-md">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
