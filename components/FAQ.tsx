"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "runeicons-react";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function FAQ() {
  const { title, description, cta, items } = siteContent.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-12 md:py-28 px-4 sm:px-6 bg-[#050506] border-t border-white/[0.07]"
    >
      <div className="max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-6 sm:gap-10 lg:gap-16 items-start">
        <Reveal className="lg:sticky lg:top-24">
          <div>
            <h2 className="section-heading mb-2.5 sm:mb-4 max-w-xs">
              {title}
            </h2>
            <p className="text-[13.5px] sm:text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] max-w-xs">
              {description}{" "}
              <Link
                href="/apply"
                className="text-zinc-200 underline underline-offset-4 hover:text-[#E7CB73] transition-colors duration-200"
              >
                {cta}
              </Link>
              .
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="divide-y divide-white/[0.09] border-t border-b border-white/[0.09]">
            {items.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    id={`faq-trigger-${i}`}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group w-full flex justify-between items-center text-left py-4 sm:py-6 cursor-pointer"
                  >
                    <span
                      className={`text-[14px] sm:text-[15px] md:text-[16px] font-medium tracking-[-0.01em] pr-4 sm:pr-6 transition-colors duration-200 ${
                        isOpen
                          ? "text-[#E7CB73]"
                          : "text-zinc-200 group-hover:text-[#E7CB73]"
                      }`}
                    >
                      {item.q}
                    </span>

                    <span
                      className={`inline-flex shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 text-[#E7CB73]"
                          : "text-zinc-400 group-hover:text-[#E7CB73]"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>
                  </button>

                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-5 sm:pb-6"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-zinc-400 leading-[1.6] sm:leading-[1.65] text-[13.5px] sm:text-[14px] md:text-[15px] max-w-2xl">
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
