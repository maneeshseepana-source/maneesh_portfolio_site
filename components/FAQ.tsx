"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function FAQ() {
  const { title, description, cta, items } = siteContent.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 px-6 bg-[#08080A] border-t border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
        {/* Left Sticky Header */}
        <Reveal className="lg:sticky lg:top-28">
          <div>
            <h2 className="font-serif font-normal text-[40px] md:text-[50px] text-white mb-4 leading-[1.03] tracking-[-0.025em] max-w-xs">
              {title}
            </h2>
            <p className="text-[13px] md:text-[14px] text-zinc-400 leading-[1.6] font-light max-w-xs">
              {description}{" "}
              <Link
                href="/apply"
                className="text-zinc-300 underline underline-offset-4 hover:text-[#E7CB73] transition-colors duration-200"
              >
                {cta}
              </Link>
              .
            </p>
          </div>
        </Reveal>

        {/* Right Open Hairline Accordion (No numeric prefixes) */}
        <Reveal delay={100}>
          <div className="divide-y divide-white/[0.09] border-b border-white/[0.09]">
            {items.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div
                  key={item.q}
                  className={`transition-colors duration-200 ${
                    isOpen ? "bg-white/[0.015]" : "hover:bg-white/[0.01]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group w-full flex justify-between items-center text-left py-6 px-2 cursor-pointer"
                  >
                    <span
                      className={`text-[15px] md:text-[16px] font-medium tracking-[-0.01em] pr-6 transition-colors duration-200 ${
                        isOpen
                          ? "text-[#E7CB73]"
                          : "text-zinc-200 group-hover:text-[#E7CB73]"
                      }`}
                    >
                      {item.q}
                    </span>

                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 text-[#E7CB73]"
                          : "text-zinc-400 group-hover:text-[#E7CB73]"
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-6"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden px-2">
                      <p className="text-zinc-400 leading-[1.65] text-[14px] font-light max-w-2xl">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
