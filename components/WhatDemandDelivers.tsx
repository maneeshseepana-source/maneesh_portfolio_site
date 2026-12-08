"use client";

import Image from "next/image";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

const portraitShowcase = [
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2.3&w=900&h=720&q=85",
    alt: "Growth-stage SaaS founder portrait",
    label: "Growth-Stage SaaS",
    caption: "Scaling past plateau with predictable inbound pipeline",
    span: "md:col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2.2&w=640&h=840&q=85",
    alt: "AI startup leader portrait",
    label: "AI-First Platforms",
    caption: "Owning high-intent search & category trust",
    span: "md:col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.2&w=640&h=840&q=85",
    alt: "Founder-led technology executive portrait",
    label: "Founder-Led Tech",
    caption: "Turning domain expertise into revenue conversations",
    span: "md:col-span-1",
  },
];

export default function WhatDemandDelivers() {
  const { title, subtitle, pillars, quote, stats } =
    siteContent.whatDemandDelivers;

  return (
    <section
      id="philosophy"
      className="py-24 md:py-32 px-6 bg-[#08080A] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif font-normal text-[36px] sm:text-[44px] lg:text-[52px] text-white leading-[1.04] tracking-[-0.025em] mb-4">
              {title.main}{" "}
              <span className="italic font-normal text-slash-gold">
                {title.highlight}
              </span>
            </h2>
            <p className="text-[15px] md:text-[16px] text-zinc-400 leading-[1.65]">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* Slash Page 1 Style 3-Portrait Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          {portraitShowcase.map((card, idx) => (
            <Reveal key={card.label} delay={idx * 70} className={card.span}>
              <div className="group studio-card rounded-2xl overflow-hidden relative h-[280px] md:h-[310px]">
                {/* Portrait Photography with Proper Face Framing */}
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top brightness-[0.82] contrast-[1.05] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Soft Studio Dark Gradient Vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(8,8,10,0.94) 6%, rgba(8,8,10,0.45) 45%, rgba(8,8,10,0.12) 100%)",
                  }}
                />

                {/* Bottom Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 z-10">
                  <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#E7CB73] mb-1">
                    {card.label}
                  </div>
                  <p className="text-[14px] font-medium text-white leading-snug">
                    {card.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 items-stretch">
          {/* Left: Structured Editorial Thesis */}
          <Reveal delay={80}>
            <div className="studio-card rounded-xl divide-y divide-white/[0.08] h-full flex flex-col justify-between">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="p-7 md:p-8 flex-1 flex flex-col justify-center"
                >
                  <h3 className="text-[17px] font-medium text-white tracking-[-0.01em] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.65]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: Highlight Principle + Key Stats */}
          <Reveal delay={140}>
            <div className="studio-card-featured rounded-xl p-7 md:p-8 h-full flex flex-col justify-between gap-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#E7CB73] mb-4">
                  Core Principle
                </p>
                <blockquote className="font-serif italic text-[28px] md:text-[34px] text-white leading-[1.18] tracking-[-0.02em]">
                  &ldquo;{quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-6 border-t border-white/[0.08] grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[28px] md:text-[32px] font-medium text-slash-gold tracking-[-0.03em] leading-none mb-1.5">
                      {stat.value}
                    </div>
                    <div className="text-[12px] text-zinc-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
