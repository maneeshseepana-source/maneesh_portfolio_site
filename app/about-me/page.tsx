import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Layers2,
  Search,
  Send,
  Zap,
} from "runeicons-react";
import Reveal from "@/components/Reveal";

const DISCIPLINES = [
  {
    name: "Paid Acquisition",
    detail: "High-intent commercial capture",
    Icon: Zap,
  },
  {
    name: "Search",
    detail: "Google & AI buyer discovery",
    Icon: Search,
  },
  {
    name: "Content",
    detail: "Positioning & conversion assets",
    Icon: Layers2,
  },
  {
    name: "Distribution",
    detail: "Compounding market reach",
    Icon: Send,
  },
] as const;

const METRICS = [
  {
    value: "$1M+",
    label: "Sales Pipeline Influenced",
  },
  {
    value: "$44.5K+",
    label: "Annual Recurring Revenue Closed",
  },
] as const;

export default function AboutMePage() {
  return (
    <main id="main-content" className="bg-[#050506] text-white overflow-x-clip">
      {/* Band 1: Asymmetric Editorial Introduction & Track Record */}
      <section className="relative pt-6 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24 px-5 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
          style={{
            background:
              "radial-gradient(ellipse 68% 55% at 28% 18%, rgba(212,175,55,0.065), transparent 72%)",
          }}
        />

        <div className="relative z-10 max-w-[1120px] mx-auto flex flex-col lg:grid lg:grid-cols-[0.88fr_1.12fr] gap-8 lg:gap-14 items-center">
          {/* Dissolved via `contents` on mobile so headline leads cleanly above portrait; placed right on desktop */}
          <div className="contents lg:block lg:order-2">
            <div className="order-1 lg:order-none w-full">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E7CB73] mb-3.5 sm:mb-4">
                About Me
              </p>

              <h1
                className="font-serif font-normal text-white leading-[1.03] tracking-[-0.03em] mb-4 sm:mb-6 text-balance"
                style={{ fontSize: "clamp(34px, 4.8vw, 58px)" }}
              >
                I&apos;m{" "}
                <span className="italic font-normal text-slash-gold-shimmer">
                  Maneesh Seepana,
                </span>{" "}
                <span className="block sm:inline">
                  a Demand Generation Strategist.
                </span>
              </h1>
            </div>

            <div className="order-3 lg:order-none w-full">
              <p className="text-[16px] sm:text-[18px] text-zinc-200 leading-[1.6] max-w-xl mb-8 sm:mb-10">
                I work with B2B SaaS and AI companies, helping them connect
                marketing activities with meaningful business outcomes.
              </p>

              {/* Verified Outcomes Strip */}
              <div className="border-t border-white/[0.08] pt-6 sm:pt-7 grid grid-cols-2 gap-6 sm:gap-10 max-w-lg">
                {METRICS.map((metric) => (
                  <div key={metric.label}>
                    <div className="font-serif text-[36px] sm:text-[46px] leading-none tracking-[-0.03em] text-slash-gold mb-2">
                      {metric.value}
                    </div>
                    <p className="text-[12.5px] sm:text-[13.5px] text-zinc-400 leading-[1.4]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Editorial Portrait Card (Left on Desktop, Under Headline on Mobile) */}
          <div className="order-2 lg:order-1 w-full flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[310px] sm:max-w-[380px] lg:max-w-[420px] rounded-2xl border border-white/[0.09] bg-[#08080B] overflow-hidden pt-4 sm:pt-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 34%, rgba(212,175,55,0.12), transparent 65%)",
                }}
              />

              <div
                className="relative h-[250px] sm:h-[360px] lg:h-[420px] w-full"
                style={{
                  maskImage:
                    "linear-gradient(to top, transparent 4%, black 30%, black 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to top, transparent 4%, black 30%, black 100%)",
                }}
              >
                <Image
                  src="/maneesh_revamp.webp"
                  alt="Maneesh Seepana — B2B Demand Generation Strategist"
                  fill
                  priority
                  fetchPriority="high"
                  decoding="sync"
                  unoptimized
                  style={{
                    filter:
                      "grayscale(0.58) sepia(0.18) contrast(1.06) brightness(0.96) saturate(1.12)",
                  }}
                  className="object-contain object-bottom"
                />
              </div>

              <div className="relative z-10 px-5 pb-4 sm:pb-5 -mt-6 flex items-center justify-between border-t border-white/[0.06] pt-3.5 bg-[#08080B]/85 backdrop-blur-md">
                <span className="font-serif text-[17px] sm:text-[19px] text-white leading-none">
                  Maneesh Seepana
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#E7CB73]">
                  B2B SaaS &amp; AI
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 2: Philosophy & Channel Craft */}
      <section className="py-16 md:py-24 px-5 sm:px-6 border-t border-white/[0.07]">
        <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-8 sm:gap-10 lg:gap-16 items-start">
          <Reveal className="lg:sticky lg:top-28">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#E7CB73] mb-3">
                Philosophy
              </p>
              <h2 className="section-heading text-balance">
                Connecting channels to{" "}
                <span className="italic font-normal text-slash-gold">
                  commercial outcomes.
                </span>
              </h2>
            </div>
          </Reveal>

          <div>
            <Reveal delay={40}>
              <div className="space-y-5 sm:space-y-6 text-[15px] sm:text-[16.5px] text-zinc-300 leading-[1.72] max-w-2xl">
                <p>
                  My work involves understanding how businesses reach their target
                  markets, how potential customers discover and evaluate
                  solutions, and how marketing can turn that interest into
                  commercial opportunities.
                </p>
                <p>
                  I believe effective demand generation goes beyond individual
                  marketing channels. It requires a clear understanding of the
                  customer, the market, and the factors that influence buying
                  decisions.
                </p>
                <p className="text-zinc-400">
                  I&apos;ve worked across paid acquisition, search, content, and
                  distribution, helping SaaS and AI businesses strengthen their
                  marketing and customer acquisition efforts.
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-9 sm:mt-11 pt-7 sm:pt-8 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {DISCIPLINES.map(({ name, detail, Icon }) => (
                  <div
                    key={name}
                    className="group studio-card-featured rounded-xl p-3.5 sm:p-4"
                  >
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg card-metallic-gold border border-[#F5E6BA]/70 text-[#050506] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_4px_16px_rgba(212,175,55,0.22)] mb-3 transition-transform duration-300 group-hover:scale-105">
                      <Icon size={15} />
                    </span>
                    <div className="text-[13.5px] font-medium text-[#FAF0D7] group-hover:text-[#E7CB73] transition-colors duration-200 tracking-[-0.01em] mb-1">
                      {name}
                    </div>
                    <p className="text-[12px] text-zinc-400 leading-[1.4]">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Band 3: Closing Conversation CTA */}
      <section className="py-16 md:py-24 px-5 sm:px-6 relative overflow-hidden border-t border-white/[0.07]">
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
            <h2 className="section-heading mb-7 sm:mb-8 text-balance">
              Have a SaaS or AI business you&apos;re looking to grow?{" "}
              <span className="italic font-normal text-slash-gold block mt-1">
                I&apos;d be happy to hear about it.
              </span>
            </h2>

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
