"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function ServiceCards() {
  const { title, subtitle, footnote, items } = siteContent.services;

  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 bg-[#08080A] border-t border-white/[0.07]"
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
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* Uniform 3-Column Equal-Height System Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((service, index) => {
            const Icon = service.icon;
            const isRecommended = Boolean(service.recommended);

            return (
              <Reveal key={service.title} delay={index * 70}>
                <div
                  className={`rounded-xl p-7 md:p-8 flex flex-col h-full ${
                    isRecommended ? "studio-card-featured" : "studio-card"
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-10 h-10 rounded-lg border flex items-center justify-center ${
                        isRecommended
                          ? "border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E7CB73]"
                          : "border-white/[0.1] bg-white/[0.03] text-zinc-300"
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.65} />
                    </div>

                    {isRecommended && (
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#D4AF37]/15 border border-[#D4AF37]/35 text-[#E7CB73]">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif font-normal text-[28px] text-white leading-[1.15] tracking-[-0.02em] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-[14px] text-zinc-400 leading-[1.6] pb-6 mb-6 border-b border-white/[0.08]">
                    {service.audience}
                  </p>

                  <ul className="space-y-3.5 mb-8 flex-1">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[14px] text-zinc-300"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isRecommended ? "text-[#E7CB73]" : "text-zinc-400"
                          }`}
                          strokeWidth={2}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/apply?system=${encodeURIComponent(service.title)}`}
                    className={`group mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                      isRecommended
                        ? "bg-white text-[#08080A] btn-gold-hover"
                        : "border border-white/[0.14] bg-white/[0.03] text-zinc-200 hover:border-[#D4AF37]/45 hover:text-[#E7CB73]"
                    }`}
                  >
                    <span>Apply for Strategy</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-[12px] text-zinc-500 text-center max-w-3xl mx-auto leading-relaxed">
          {footnote}
        </p>
      </div>
    </section>
  );
}
