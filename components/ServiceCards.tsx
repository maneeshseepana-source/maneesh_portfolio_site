"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, LayoutTemplate } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function ServiceCards() {
  const { badge, title, items } = siteContent.services;
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-20 md:py-28 px-6 bg-[#050507] relative overflow-hidden border-t border-white/[0.07]"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`flex flex-col items-start md:items-center md:text-center mb-14 md:mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] mb-6">
            <LayoutTemplate
              className="w-3.5 h-3.5 text-[#D4AF37]"
              strokeWidth={1.75}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              {badge}
            </span>
          </div>

          <h2 className="font-serif font-normal text-[40px] md:text-[54px] text-[#FAFAFA] leading-[1.04] tracking-[-0.025em] max-w-3xl text-balance">
            {title.main}{" "}
            <span className="italic text-[#E7CB73]">{title.highlight}</span>
          </h2>
        </div>

        {/* 3-Column Tier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((service, index) => {
            const Icon = service.icon;
            const isRecommended = Boolean(service.recommended);

            return (
              <div
                key={service.title}
                style={{ transitionDelay: `${index * 80}ms` }}
                className={`relative rounded-2xl border p-8 flex flex-col transition-all duration-500 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                } ${
                  isRecommended
                    ? "bg-[#0C0C12] border-[#D4AF37]/45 shadow-[0_24px_80px_rgba(212,175,55,0.1)] hairline-sheen-gold"
                    : "bg-[#08080B] border-white/[0.08] hover:border-white/[0.16] hairline-sheen"
                }`}
              >
                {/* Top row: Icon + Tag */}
                <div className="flex items-center justify-between mb-7">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                      isRecommended
                        ? "bg-[#D4AF37]/12 border-[#D4AF37]/40 text-[#E7CB73]"
                        : "bg-white/[0.03] border-white/[0.08] text-zinc-400"
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>

                  {isRecommended ? (
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-[#D4AF37] text-[#050507] font-medium">
                      Most Popular
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      0{index + 1} · System
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-serif font-normal text-[28px] text-[#FAFAFA] tracking-[-0.015em] leading-[1.15] mb-2">
                  {service.title}
                </h3>
                <p className="text-[14px] text-zinc-400 font-light mb-7 pb-7 border-b border-white/[0.07]">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="flex flex-col gap-4 mb-9 flex-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                          isRecommended
                            ? "bg-[#D4AF37]/12 border-[#D4AF37]/35 text-[#E7CB73]"
                            : "bg-white/[0.03] border-white/[0.1] text-zinc-400"
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={2.25} />
                      </div>
                      <span className="text-[15px] text-zinc-300 leading-snug font-light">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href="/apply"
                  className={`group mt-auto flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-medium transition-all duration-200 ${
                    isRecommended
                      ? "bg-white text-[#050507] hover:bg-zinc-200 shadow-[0_0_25px_rgba(255,255,255,0.12)]"
                      : "border border-white/[0.14] bg-white/[0.03] text-zinc-100 hover:bg-white/[0.08] hover:border-white/[0.28]"
                  }`}
                >
                  <span>Apply for Strategy</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
