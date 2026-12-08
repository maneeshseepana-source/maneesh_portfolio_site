"use client";

import { Minus } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function WhoItsFor() {
  const { title, description, idealClients, notFor } = siteContent.whoItsFor;

  return (
    <section
      id="who-its-for"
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
              {description}
            </p>
          </div>
        </Reveal>

        {/* Clean 2x2 Ideal Partner Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {idealClients.map((client, idx) => {
            const Icon = client.icon;
            return (
              <Reveal key={client.title} delay={idx * 70}>
                <div className="group studio-card rounded-xl p-7 md:p-8 h-full flex flex-col justify-between gap-6">
                  <div className="w-10 h-10 rounded-lg border border-white/[0.1] bg-white/[0.03] group-hover:border-[#D4AF37]/40 group-hover:text-[#E7CB73] text-zinc-300 flex items-center justify-center transition-colors duration-200">
                    <Icon className="w-5 h-5" strokeWidth={1.65} />
                  </div>

                  <div>
                    <h3 className="font-serif font-normal text-[28px] text-white group-hover:text-[#E7CB73] transition-colors duration-200 tracking-[-0.02em] leading-[1.15] mb-2">
                      {client.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.65]">
                      {client.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Clean Qualification Panel */}
        <Reveal delay={140}>
          <div className="studio-card rounded-xl p-7 md:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 items-start">
              <div>
                <h3 className="font-serif font-normal text-[32px] md:text-[38px] text-white leading-[1.1] tracking-[-0.02em] mb-3">
                  {notFor.title}
                </h3>
                <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.65]">
                  {notFor.description}
                </p>
              </div>

              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-zinc-500 mb-4">
                  {notFor.preList}
                </p>
                <ul className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
                  {notFor.items.map((item) => (
                    <li
                      key={item}
                      className="py-3.5 flex items-start gap-3 text-[14px] text-zinc-300"
                    >
                      <Minus
                        className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
