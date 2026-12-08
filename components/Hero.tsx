"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function Hero() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [activePillar, setActivePillar] = useState(0);

  const {
    eyebrow,
    title,
    description,
    emailPlaceholder,
    ctaText,
    secondaryLinkText,
    secondaryLinkHref,
    capabilitiesLabel,
    capabilities,
    frameworkTitle,
    frameworkSubtitle,
    journeyPillars,
  } = siteContent.hero;

  const currentPillar = journeyPillars[activePillar] ?? journeyPillars[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (trimmed) {
      router.push(`/apply?email=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/apply");
    }
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#08080A] pt-16 pb-20 md:pt-24 md:pb-28"
    >
      {/* Clean radial studio illumination */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 75% 20%, rgba(212,175,55,0.065), rgba(255,255,255,0.02) 45%, transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-14 items-center">
          {/* Left: Clean Editorial Typography + Action */}
          <div className="flex flex-col items-start text-left max-w-xl">
            <p
              className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#E7CB73]/90 mb-5 animate-fade-up"
              style={{ animationDelay: "40ms" }}
            >
              {eyebrow}
            </p>

            <h1
              className="font-serif font-normal text-white leading-[0.98] tracking-[-0.03em] mb-6 animate-fade-up"
              style={{
                fontSize: "clamp(46px, 5.8vw, 72px)",
                animationDelay: "100ms",
              }}
            >
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>{" "}
              {title.suffix}
            </h1>

            <p
              className="text-[16px] md:text-[17px] text-zinc-400 leading-[1.65] max-w-lg mb-8 animate-fade-up"
              style={{ animationDelay: "160ms" }}
            >
              {description}
            </p>

            {/* Unified Email Quick-Apply Bar */}
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[420px] flex items-center rounded-lg border border-white/[0.14] bg-[#111114] p-1 shadow-[0_12px_36px_rgba(0,0,0,0.45)] hover:border-[#D4AF37]/40 focus-within:border-[#D4AF37]/60 transition-colors duration-200 mb-5 animate-fade-up"
              style={{ animationDelay: "220ms" }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailPlaceholder}
                aria-label="Work email"
                className="flex-1 bg-transparent px-3.5 py-2.5 text-[13px] text-white placeholder-zinc-500 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                className="px-4 py-2.5 text-[13px] font-medium text-[#08080A] bg-white rounded-md shrink-0 cursor-pointer btn-gold-hover"
              >
                {ctaText}
              </button>
            </form>

            <Link
              href={secondaryLinkHref}
              className="group inline-flex items-center gap-2 text-[13px] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200 animate-fade-up"
              style={{ animationDelay: "260ms" }}
            >
              <span>{secondaryLinkText}</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </Link>
          </div>

          {/* Right: Clean Interactive Demand Architecture Card (Real content, zero fake telemetry) */}
          <div
            className="animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <div className="studio-card rounded-xl overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              {/* Card Header */}
              <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between">
                <div>
                  <h2 className="text-[15px] font-medium text-white tracking-[-0.01em]">
                    {frameworkTitle}
                  </h2>
                  <p className="text-[12px] text-zinc-500 mt-0.5">
                    {frameworkSubtitle}
                  </p>
                </div>
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-1 text-[12px] text-zinc-400 hover:text-[#E7CB73] transition-colors"
                >
                  <span>Apply</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Active Pillar Detail Panel */}
              <div
                key={currentPillar.title}
                className="px-6 py-6 border-b border-white/[0.08] bg-[#0B0B0E] animate-fade-up"
                style={{ animationDuration: "280ms" }}
              >
                <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#E7CB73] mb-2">
                  {currentPillar.outcome}
                </div>
                <h3 className="font-serif text-[28px] text-white leading-[1.1] tracking-[-0.02em] mb-2.5">
                  {currentPillar.title}
                </h3>
                <p className="text-[13px] text-zinc-400 leading-[1.65]">
                  {currentPillar.desc}
                </p>
              </div>

              {/* Interactive Pillar Selector */}
              <div className="divide-y divide-white/[0.06]">
                {journeyPillars.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  const isActive = idx === activePillar;
                  return (
                    <button
                      key={pillar.title}
                      type="button"
                      onClick={() => setActivePillar(idx)}
                      className={`w-full px-6 py-3.5 flex items-center justify-between text-left transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? "bg-white/[0.04]"
                          : "hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`w-4 h-4 transition-colors duration-200 ${
                            isActive ? "text-[#E7CB73]" : "text-zinc-500"
                          }`}
                          strokeWidth={1.75}
                        />
                        <span
                          className={`text-[13px] font-medium transition-colors duration-200 ${
                            isActive ? "text-white" : "text-zinc-400"
                          }`}
                        >
                          {pillar.title}
                        </span>
                      </div>
                      <span
                        className={`text-[12px] transition-colors duration-200 ${
                          isActive ? "text-[#E7CB73]" : "text-zinc-600"
                        }`}
                      >
                        {pillar.outcome}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Monochrome Capability Strip */}
        <div className="mt-16 md:mt-20 pt-8 border-t border-white/[0.07]">
          <p className="text-[12px] text-zinc-500 text-center mb-6">
            {capabilitiesLabel}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {capabilities.map((item) => (
              <div
                key={item}
                className="py-2 text-[14px] font-medium tracking-[-0.015em] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200 cursor-default"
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
