"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Users } from "lucide-react";
import { siteContent } from "../data/siteContent";

export default function WhoItsFor() {
  const { badge, title, description, idealClients, notFor } =
    siteContent.whoItsFor;
  const [isVisible, setIsVisible] = useState(false);
  const [isNotForVisible, setIsNotForVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const notForRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          sectionObserver.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) sectionObserver.observe(sectionRef.current);

    const notForObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNotForVisible(true);
          notForObserver.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (notForRef.current) notForObserver.observe(notForRef.current);

    return () => {
      sectionObserver.disconnect();
      notForObserver.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="who-its-for"
      className="py-20 md:py-28 px-6 bg-[#050507] relative overflow-hidden border-t border-white/[0.07]"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`flex flex-col items-start md:items-center md:text-center mb-14 md:mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] mb-6">
            <Users className="w-3.5 h-3.5 text-[#D4AF37]" strokeWidth={1.75} />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
              {badge}
            </span>
          </div>

          <h2 className="font-serif font-normal text-[40px] md:text-[54px] text-[#FAFAFA] mb-4 leading-[1.04] tracking-[-0.025em] max-w-3xl text-balance">
            {title.main}{" "}
            <span className="italic text-[#E7CB73]">{title.highlight}</span>{" "}
            {title.suffix}
          </h2>
          <p className="text-zinc-400 text-[16px] md:text-[18px] max-w-2xl leading-[1.65] font-light">
            {description}
          </p>
        </div>

        {/* Bento Grid: 1px architectural divider style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08] rounded-2xl overflow-hidden mb-10 md:mb-14">
          {idealClients.map((client, idx) => {
            const Icon = client.icon;
            return (
              <div
                key={client.title}
                className={`group relative bg-[#08080B] hover:bg-[#0C0C11] p-8 md:p-10 flex flex-col justify-between transition-colors duration-300 ${client.colSpan}`}
              >
                <div className="flex items-start justify-between mb-10">
                  <div className="w-11 h-11 rounded-xl border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-zinc-400 group-hover:border-[#D4AF37]/40 group-hover:text-[#E7CB73] transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.07] bg-white/[0.02]">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-[#D4AF37] transition-colors" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                      0{idx + 1} · Match
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-serif font-normal text-[28px] md:text-[32px] text-[#FAFAFA] tracking-[-0.015em] mb-3 group-hover:text-[#E7CB73] transition-colors">
                    {client.title}
                  </h3>
                  <p className="text-zinc-400 text-[15px] md:text-[16px] leading-[1.65] font-light max-w-xl">
                    {client.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Not A Fit Qualification Panel */}
        <div
          ref={notForRef}
          className={`rounded-2xl border border-white/[0.08] bg-[#08080B] p-8 md:p-12 transition-all duration-700 ${isNotForVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
            }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.02] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  Qualification Filter
                </span>
              </div>

              <h3 className="font-serif font-normal text-[34px] md:text-[42px] text-[#FAFAFA] leading-[1.08] tracking-[-0.02em] mb-4">
                {notFor.title.main}{" "}
                <span className="italic text-zinc-500">
                  {notFor.title.highlight}
                </span>{" "}
                {notFor.title.suffix}
              </h3>

              <p className="text-zinc-400 text-[15px] md:text-[16px] leading-[1.65] font-light mb-5">
                {notFor.description}
              </p>

              <p className="font-serif italic text-[20px] text-zinc-200 leading-snug">
                {notFor.conclusion}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.07] bg-[#050507] p-6 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500 mb-5">
                {notFor.preList}
              </p>

              <ul className="flex flex-col divide-y divide-white/[0.06]">
                {notFor.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5 text-[15px] text-zinc-400 leading-relaxed"
                  >
                    <Minus
                      className="w-4 h-4 text-zinc-600 mt-1 shrink-0"
                      strokeWidth={2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
