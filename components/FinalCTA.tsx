"use client";

import Link from "next/link";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function FinalCTA() {
  const { title, buttonText, href } = siteContent.finalCta;

  return (
    <section
      id="apply"
      className="py-16 md:py-20 px-5 sm:px-6 relative overflow-hidden bg-[#050506] border-t border-white/[0.07]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212,175,55,0.065), transparent 75%)",
        }}
      />

      <Reveal>
        <div className="relative max-w-3xl mx-auto text-center flex flex-col items-center z-10">
          <h2 className="section-heading mb-7 sm:mb-9 text-balance">
            {title.main}{" "}
            <span className="italic font-normal text-slash-gold">
              {title.highlight}
            </span>
          </h2>

          <Link
            href={href}
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-white px-8 py-3.5 text-[15px] font-medium text-[#050506] btn-gold-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {buttonText}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
