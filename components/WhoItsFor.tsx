"use client";

import { Minus } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";
import {
  ArchitectureLayersIcon,
  AuthoritySignalIcon,
  CompoundCurveIcon,
  DiagnoseLensIcon,
} from "./Icons";

const partnerIcons = [
  CompoundCurveIcon,
  AuthoritySignalIcon,
  DiagnoseLensIcon,
  ArchitectureLayersIcon,
];

const partnerFocusTags = [
  "Active Sales Motion",
  "Category Visibility",
  "Executive Inbound",
  "Long-Term Leverage",
];

export default function WhoItsFor() {
  const { title, description, idealClients, notFor } = siteContent.whoItsFor;

  return (
    <section
      id="who-its-for"
      className="py-24 md:py-32 px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>{" "}
              {title.suffix}
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.65]">
              {description}
            </p>
          </div>
        </Reveal>

        {/* Shared-1px 2x2 Architectural Partner Grid */}
        <Reveal delay={60}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden mb-16">
            {idealClients.map((client, idx) => {
              const Icon = partnerIcons[idx] ?? CompoundCurveIcon;
              const focusTag = partnerFocusTags[idx] ?? "";
              return (
                <div
                  key={client.title}
                  className="group bg-[#09090C] hover:bg-[#0D0D11] transition-colors duration-300 p-8 md:p-10 flex flex-col justify-between gap-10"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg border border-white/[0.08] bg-white/[0.02] group-hover:border-[#D4AF37]/35 transition-colors flex items-center justify-center text-zinc-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-500 group-hover:text-[#E7CB73] transition-colors">
                      {focusTag}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-[28px] md:text-[32px] text-white group-hover:text-[#E7CB73] transition-colors tracking-[-0.02em] leading-tight mb-2.5">
                      {client.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.65] max-w-md">
                      {client.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Open Hairline Qualification Filter (No heavy card wrappers or fake avatars) */}
        <Reveal delay={100}>
          <div className="border-t border-b border-white/[0.08] py-12 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div>
              <h3 className="font-serif font-normal text-[32px] md:text-[38px] text-white leading-[1.08] tracking-[-0.02em] mb-3">
                {notFor.title}
              </h3>
              <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.65] max-w-sm">
                {notFor.description}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-500 mb-4">
                {notFor.preList}
              </p>
              <ul className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
                {notFor.items.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 flex items-start gap-3 text-[14px] md:text-[15px] text-zinc-300"
                  >
                    <Minus
                      className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
