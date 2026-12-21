import Link from "next/link";
import { ArrowUpRight, Calendar } from "runeicons-react";
import { ApproachVisual } from "@/components/ApproachPrinciples";
import Reveal from "@/components/Reveal";

const PRINCIPLES = [
  {
    number: "01",
    title: "Business Before Marketing",
    paragraphs: [
      "Marketing decisions should start with business objectives, not channel preferences.",
      "I look at the business model, product positioning, target market, competitive landscape, and sales objectives before determining what the marketing strategy should accomplish.",
    ],
  },
  {
    number: "02",
    title: "Understand Buying Behavior",
    paragraphs: [
      "Effective acquisition starts with understanding how potential customers think and make decisions.",
      "What problems are they trying to solve? What alternatives are they considering? What influences their buying decisions?",
      "Understanding these behaviors helps shape messaging, positioning, and acquisition priorities.",
    ],
  },
  {
    number: "03",
    title: "Intent Meets Demand Creation",
    paragraphs: [
      "Not every potential customer is at the same stage of their buying journey.",
      "Some are actively searching for solutions, while others need to understand a problem before considering one.",
      "I believe growth strategies should account for both: capturing existing demand and creating opportunities with audiences who haven't started actively looking.",
    ],
  },
  {
    number: "04",
    title: "Integration Over Silos",
    paragraphs: [
      "Paid acquisition, search, content, and distribution shouldn't operate independently.",
      "Their effectiveness increases when they reinforce each other through consistent positioning, messaging, and customer understanding.",
      "The goal is to create a connected marketing ecosystem rather than isolated channel performance.",
    ],
  },
  {
    number: "05",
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
      {/* Editorial Hero */}
      <section className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 px-5 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212,175,55,0.065), transparent 72%)",
          }}
        />

        <div className="relative z-10 max-w-[900px] mx-auto text-center flex flex-col items-center">
          <p className="text-[12.5px] font-medium tracking-[0.04em] text-[#E7CB73] mb-3.5 sm:mb-4">
            My Approach
          </p>

          <h1
            className="font-serif font-normal text-white leading-[1.03] tracking-[-0.03em] mb-6 sm:mb-7 text-balance"
            style={{ fontSize: "clamp(34px, 5vw, 62px)" }}
          >
            Growth Doesn&apos;t Come From Doing More.{" "}
            <span className="italic font-normal text-slash-gold-shimmer block mt-1">
              It Comes From Doing What Matters.
            </span>
          </h1>

          <div className="space-y-4 text-[15px] sm:text-[17px] text-zinc-300 leading-[1.7] max-w-2xl mb-8 sm:mb-9">
            <p>
              Every business has different customers, market conditions,
              competitive advantages, and growth constraints. That&apos;s why I
              don&apos;t believe in applying the same marketing playbook to
              every business.
            </p>
            <p className="text-zinc-400">
              My approach starts with understanding what drives growth for a
              particular business and identifying where marketing can make the
              biggest commercial impact.
            </p>
          </div>

          <Link
            href="/book-a-call"
            className="group inline-flex w-full max-w-sm sm:w-auto min-h-[48px] items-center justify-center gap-2.5 sm:gap-3 px-7 sm:px-8 py-3.5 text-[15px] font-medium text-[#050506] bg-white rounded-xl shadow-[0_0_32px_rgba(255,255,255,0.12)] active:scale-[0.98] btn-gold-hover"
          >
            <span className="inline-flex shrink-0 text-[#050506]/80 transition-transform duration-300 group-hover:-rotate-6">
              <Calendar size={16} />
            </span>
            <span>Book a Call</span>
            <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </section>

      {/* Five Principles - Open Editorial Modules Matching "/" Craft */}
      <section className="py-14 md:py-24 px-5 sm:px-6 border-t border-white/[0.07]">
        <div className="max-w-[1120px] mx-auto space-y-6 sm:space-y-8">
          {PRINCIPLES.map((item, idx) => {
            const visualFirstOnDesktop = idx % 2 === 1;

            return (
              <Reveal key={item.number} delay={idx * 40}>
                <article
                  id={`principle-${item.number}`}
                  className="scroll-mt-28 group rounded-2xl border border-white/[0.08] bg-[#08080B] hover:border-[#D4AF37]/30 hover:bg-[#0A0A0E] transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
                >
                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-center ${
                      visualFirstOnDesktop
                        ? "lg:order-2"
                        : "lg:order-1 lg:border-r lg:border-white/[0.08]"
                    }`}
                  >
                    <h2 className="font-serif font-normal text-[25px] sm:text-[32px] lg:text-[36px] text-white tracking-[-0.02em] leading-[1.12] mb-4">
                      <span className="text-[#E7CB73] mr-2.5">
                        {item.number}.
                      </span>
                      {item.title}
                    </h2>

                    <div className="space-y-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.68] max-w-xl">
                      {item.paragraphs.map((p, pIdx) => (
                        <p
                          key={p}
                          className={
                            pIdx === item.paragraphs.length - 1
                              ? "text-zinc-400"
                              : "text-zinc-300"
                          }
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Visual Story Canvas */}
                  <div
                    className={`lg:col-span-6 border-t border-white/[0.08] lg:border-t-0 p-6 sm:p-9 lg:p-11 flex items-center justify-center ${
                      visualFirstOnDesktop
                        ? "lg:order-1 lg:border-r lg:border-white/[0.08]"
                        : "lg:order-2"
                    }`}
                    style={{
                      background:
                        "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(255,255,255,0.015), transparent 80%)",
                    }}
                  >
                    <ApproachVisual index={idx} />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Closing Strategy CTA */}
      <section className="py-16 md:py-24 px-5 sm:px-6 relative overflow-hidden bg-[#050506] border-t border-white/[0.07]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212,175,55,0.065), transparent 75%)",
          }}
        />

        <Reveal>
          <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
            <h2 className="section-heading mb-4 text-balance">
              A Strategy Built Around{" "}
              <span className="italic font-normal text-slash-gold block mt-1">
                Your Business.
              </span>
            </h2>

            <p className="text-[14.5px] sm:text-[16px] text-zinc-400 leading-[1.65] max-w-xl mb-7 sm:mb-8">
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
        </Reveal>
      </section>
    </main>
  );
}
