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
import { ApproachVisual } from "@/components/ApproachPrinciples";
import Reveal from "@/components/Reveal";

const PRINCIPLES = [
  {
    number: "01",
    tag: "Foundation",
    shortSummary: "Objectives before channels",
    visualLabel: "Strategic Alignment",
    Icon: Compass,
    pillars: [
      "Business Model",
      "Product Positioning",
      "Target Market",
      "Sales Objectives",
    ],
    title: "Business Before Marketing",
    paragraphs: [
      "Marketing decisions should start with business objectives, not channel preferences.",
      "I look at the business model, product positioning, target market, competitive landscape, and sales objectives before determining what the marketing strategy should accomplish.",
    ],
  },
  {
    number: "02",
    tag: "Buyer Insight",
    shortSummary: "Customer decision drivers",
    visualLabel: "Decision Mapping",
    Icon: Search,
    pillars: [
      "Core Problems",
      "Evaluated Alternatives",
      "Buying Triggers",
      "Messaging Clarity",
    ],
    title: "Understand Buying Behavior",
    paragraphs: [
      "Effective acquisition starts with understanding how potential customers think and make decisions.",
      "What problems are they trying to solve? What alternatives are they considering? What influences their buying decisions?",
      "Understanding these behaviors helps shape messaging, positioning, and acquisition priorities.",
    ],
  },
  {
    number: "03",
    tag: "Demand Engine",
    shortSummary: "Capture & demand creation",
    visualLabel: "Dual-Horizon Model",
    Icon: Zap,
    pillars: [
      "Active Intent Capture",
      "Pre-Search Education",
      "Full-Journey Coverage",
    ],
    title: "Intent Meets Demand Creation",
    paragraphs: [
      "Not every potential customer is at the same stage of their buying journey.",
      "Some are actively searching for solutions, while others need to understand a problem before considering one.",
      "I believe growth strategies should account for both: capturing existing demand and creating opportunities with audiences who haven't started actively looking.",
    ],
  },
  {
    number: "04",
    tag: "Architecture",
    shortSummary: "Connected ecosystem",
    visualLabel: "System Synergy",
    Icon: Layers2,
    pillars: [
      "Paid Acquisition",
      "Search",
      "Content",
      "Distribution",
    ],
    title: "Integration Over Silos",
    paragraphs: [
      "Paid acquisition, search, content, and distribution shouldn't operate independently.",
      "Their effectiveness increases when they reinforce each other through consistent positioning, messaging, and customer understanding.",
      "The goal is to create a connected marketing ecosystem rather than isolated channel performance.",
    ],
  },
  {
    number: "05",
    tag: "Measurement",
    shortSummary: "Revenue over vanity",
    visualLabel: "Revenue Filter",
    Icon: TrendingUp,
    pillars: [
      "Audience Quality",
      "Conversion Performance",
      "Acquisition Efficiency",
      "Qualified Pipeline",
    ],
    title: "Commercial Outcomes Over Vanity Metrics",
    paragraphs: [
      "Impressions, clicks, traffic, and engagement can indicate performance, but they don't tell the entire story.",
      "I place greater importance on audience quality, conversion performance, acquisition efficiency, and contribution to qualified sales pipeline.",
      "Ultimately, marketing should support business growth.",
    ],
  },
] as const;

export default function MyApproachPage() {
  return (
    <main id="main-content" className="bg-[#050506] text-white overflow-x-clip">
      {/* Band 1: Asymmetric Editorial Thesis Hero */}
      <section className="relative pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24 px-5 sm:px-6">
        {/* Ambient radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px]"
          style={{
            background:
              "radial-gradient(ellipse 68% 58% at 32% 10%, rgba(212,175,55,0.085), transparent 72%)",
          }}
        />
        {/* Subtle architectural hairline grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse 72% 72% at 50% 28%, black 20%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 72% 72% at 50% 28%, black 20%, transparent 78%)",
          }}
        />

        <div className="relative z-10 max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-14 items-center">
          {/* Narrative Thesis */}
          <div>
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E7CB73] shadow-[0_0_8px_rgba(231,203,115,0.85)]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E7CB73]">
                My Approach
              </span>
              <span className="h-px w-8 bg-[#D4AF37]/40" />
            </div>

            <h1
              className="font-serif font-normal text-white leading-[1.03] tracking-[-0.03em] mb-6 text-balance"
              style={{ fontSize: "clamp(34px, 4.8vw, 60px)" }}
            >
              Growth Doesn&apos;t Come From Doing More.{" "}
              <span className="italic font-normal text-slash-gold-shimmer block mt-1">
                It Comes From Doing What Matters.
              </span>
            </h1>

            <div className="space-y-4 text-[15px] sm:text-[16.5px] text-zinc-200 leading-[1.7] max-w-xl mb-8">
              <p>
                Every business has different customers, market conditions,
                competitive advantages, and growth constraints. That&apos;s why I
                don&apos;t believe in applying the same marketing playbook to
                every business.
              </p>
              <p className="text-zinc-400">
                My approach starts with understanding what drives growth for a
                particular business and identifying where marketing can make
                the biggest commercial impact.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <Link
                href="/book-a-call"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 px-6 py-2.5 text-[14px] font-medium text-[#050506] bg-white rounded-xl active:scale-[0.98] btn-gold-hover"
              >
                <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
                  <Calendar size={15} />
                </span>
                <span>Book a Call</span>
                <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={15} />
                </span>
              </Link>

              <a
                href="#principle-01"
                className="group inline-flex items-center gap-1.5 py-2 text-[13.5px] text-zinc-400 hover:text-[#E7CB73] transition-colors duration-200"
              >
                <span>Explore the 5 principles</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-y-0.5"
                >
                  &darr;
                </span>
              </a>
            </div>
          </div>

          {/* Architectural Operating Thesis Ledger */}
          <nav
            aria-label="Approach principles"
            className="relative studio-card-featured rounded-2xl overflow-hidden"
          >
            {/* Top champagne hairline accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-[#E7CB73]/65 to-transparent"
            />

            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] ribbed-obsidian-bg">
              <span className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-zinc-300">
                Operating Thesis
              </span>
              <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#E7CB73]">
                01 &mdash; 05
              </span>
            </div>

            <div className="divide-y divide-white/[0.06]">
              {PRINCIPLES.map((item) => (
                <a
                  key={item.number}
                  href={`#principle-${item.number}`}
                  className="group flex items-center justify-between gap-3 px-5 py-3.5 hover:bg-white/[0.025] transition-colors duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-white/[0.09] bg-[#101015] group-hover:border-[#D4AF37]/55 group-hover:text-[#E7CB73] font-mono text-[11px] text-zinc-400 shrink-0 transition-colors duration-200">
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] sm:text-[14px] font-medium text-white group-hover:text-[#FAF0D7] transition-colors truncate">
                        {item.title}
                      </div>
                      <div className="text-[11.5px] text-zinc-500 group-hover:text-zinc-400 transition-colors truncate">
                        {item.shortSummary}
                      </div>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 text-zinc-500 group-hover:text-[#E7CB73] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* Band 2: Five Interactive Architectural Principles */}
      <section className="py-12 sm:py-16 md:py-24 px-5 sm:px-6 border-t border-white/[0.07]">
        <div className="max-w-[1120px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 sm:mb-14">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E7CB73] mb-2">
                The Framework
              </p>
              <h2 className="font-serif font-normal text-[26px] sm:text-[34px] text-white leading-[1.08] tracking-[-0.02em]">
                Five Principles Behind{" "}
                <span className="italic font-normal text-slash-gold">
                  Every Engagement
                </span>
              </h2>
            </div>
            <p className="text-[12.5px] font-mono text-zinc-500">
              Interact with any model to inspect each layer
            </p>
          </div>

          <div>
            {PRINCIPLES.map((item, idx) => {
              const visualFirstOnDesktop = idx % 2 === 1;
              const Icon = item.Icon;

              return (
                <div key={item.number}>
                  <Reveal delay={40}>
                    <article
                      id={`principle-${item.number}`}
                      className="scroll-mt-28 group relative studio-card rounded-2xl overflow-hidden p-5 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-12 items-center"
                    >
                      {/* Top subtle metallic highlight line */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E7CB73]/30 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                      />

                      {/* Subtle watermark chapter index */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none hidden sm:block absolute top-5 right-7 font-serif text-[88px] lg:text-[108px] leading-none tracking-[-0.04em] text-white/[0.025] group-hover:text-[#E7CB73]/[0.05] transition-colors duration-500"
                      >
                        {item.number}
                      </span>

                      {/* Narrative Column */}
                      <div
                        className={`relative z-10 lg:col-span-6 ${
                          visualFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-4 sm:mb-5">
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl card-metallic-gold border border-[#F5E6BA]/70 text-[#050506] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_16px_rgba(212,175,55,0.22)] shrink-0 transition-transform duration-300 group-hover:scale-105">
                            <Icon size={16} />
                          </span>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#E7CB73]">
                              {item.number}.
                            </span>
                            <span className="h-px w-5 bg-[#D4AF37]/40" />
                            <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-400">
                              {item.tag}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-serif font-normal text-[28px] sm:text-[36px] lg:text-[40px] text-white leading-[1.06] tracking-[-0.025em] mb-4 sm:mb-5 text-balance">
                          {item.title}
                        </h3>

                        <div className="space-y-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.68] max-w-xl">
                          {item.paragraphs.map((p, pIdx) => (
                            <p
                              key={p}
                              className={
                                pIdx === 0
                                  ? "text-zinc-200"
                                  : pIdx === item.paragraphs.length - 1
                                    ? "text-zinc-400"
                                    : "text-zinc-300"
                              }
                            >
                              {p}
                            </p>
                          ))}
                        </div>

                        {/* Focus Pillars Strip */}
                        <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                          {item.pillars.map((pillar) => (
                            <span
                              key={pillar}
                              className="px-2.5 py-1 rounded-md border border-white/[0.08] bg-[#0B0B10] text-[11px] font-mono text-zinc-400"
                            >
                              {pillar}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Interactive Instrument Visual Column */}
                      <div
                        className={`relative z-10 lg:col-span-6 pt-6 border-t border-white/[0.07] lg:pt-0 lg:border-t-0 ${
                          visualFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div className="relative rounded-xl border border-white/[0.09] bg-[#060609] ribbed-obsidian-bg overflow-hidden">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0"
                            style={{
                              background:
                                "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(212,175,55,0.085), transparent 72%)",
                            }}
                          />

                          {/* Console Header Bar */}
                          <div className="relative z-10 flex items-center justify-between px-4 py-2.5 border-b border-white/[0.07] bg-[#09090D]/80">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#E7CB73]/85" />
                              <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-zinc-400">
                                {item.number} &middot; {item.visualLabel}
                              </span>
                            </div>
                            <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#E7CB73]/80">
                              Interactive
                            </span>
                          </div>

                          <div className="relative z-10 p-4 sm:p-6">
                            <ApproachVisual index={idx} />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>

                  {/* Sequential Spine Connector */}
                  {idx < PRINCIPLES.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex flex-col items-center py-2.5 sm:py-3.5"
                    >
                      <div className="w-px h-4 sm:h-6 bg-gradient-to-b from-[#D4AF37]/40 to-white/10" />
                      <div className="w-1.5 h-1.5 rounded-full border border-[#D4AF37]/60 bg-[#050506]" />
                      <div className="w-px h-4 sm:h-6 bg-gradient-to-b from-white/10 to-[#D4AF37]/40" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Closing Strategy CTA */}
      <section className="py-16 md:py-24 px-5 sm:px-6 relative overflow-hidden border-t border-white/[0.07]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212,175,55,0.08), transparent 75%)",
          }}
        />

        <Reveal>
          <div className="relative z-10 max-w-4xl mx-auto studio-card-featured rounded-2xl overflow-hidden p-7 sm:p-12 lg:p-14 text-center flex flex-col items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E7CB73]/65 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ribbed-obsidian-bg opacity-65"
            />

            <div className="relative z-10 flex flex-col items-center">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E7CB73] mb-3.5">
                Next Step
              </p>

              <h2 className="section-heading mb-4 text-balance">
                A Strategy Built Around{" "}
                <span className="italic font-normal text-slash-gold block mt-1">
                  Your Business.
                </span>
              </h2>

              <p className="text-[14.5px] sm:text-[16px] text-zinc-300 leading-[1.68] max-w-xl mb-8">
                There isn&apos;t a universal formula for generating demand. The
                right approach depends on your market, customers, product, and
                growth objectives.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto">
                <Link
                  href="/book-a-call"
                  className="group inline-flex w-full max-w-sm sm:w-auto min-h-[46px] items-center justify-center gap-2.5 px-7 py-3 text-[14.5px] font-medium text-[#050506] bg-white rounded-xl active:scale-[0.98] btn-gold-hover"
                >
                  <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
                    <Calendar size={16} />
                  </span>
                  <span>Book a Call</span>
                  <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>

                <Link
                  href="/audit"
                  className="group inline-flex items-center justify-center gap-1.5 py-2 text-[13.5px] text-zinc-400 hover:text-[#E7CB73] underline decoration-white/20 underline-offset-4 hover:decoration-[#E7CB73]/70 transition-colors duration-200"
                >
                  <span>Or get a Free Pipeline Audit</span>
                  <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={13} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
