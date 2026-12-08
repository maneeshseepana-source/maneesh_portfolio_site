"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { siteContent } from "../data/siteContent";
import Reveal from "./Reveal";

export default function FinalCTA() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { title, description, emailPlaceholder, buttonText } =
    siteContent.finalCta;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (trimmed) {
      router.push(`/apply?email=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/apply");
    }
  };

  return (
    <section
      id="apply"
      className="py-24 md:py-32 px-6 relative overflow-hidden bg-[#08080A] border-t border-white/[0.07]"
    >
      <div
        className="absolute inset-0 pointer-events-none animate-pulse-glow"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212,175,55,0.065), transparent 75%)",
        }}
      />

      <Reveal>
        <div className="relative max-w-3xl mx-auto text-center flex flex-col items-center z-10">
          <h2 className="font-serif font-normal text-[44px] md:text-[64px] text-white mb-4 leading-[1.02] tracking-[-0.03em] text-balance">
            {title.main}{" "}
            <span className="italic font-normal text-slash-gold">
              {title.highlight}
            </span>
          </h2>

          <p className="text-[14px] md:text-[15px] text-zinc-400 leading-[1.6] max-w-md mb-9 font-light">
            {description}
          </p>

          {/* Unified Dark Pill Email Capture */}
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[380px] flex items-center rounded-full border border-white/[0.14] bg-[#121215] p-1 shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:border-[#D4AF37]/35 focus-within:border-[#D4AF37]/55 transition-colors duration-300"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={emailPlaceholder}
              aria-label="Work email"
              className="flex-1 bg-transparent px-4 py-2.5 text-[13px] text-white placeholder-zinc-500 focus:outline-none min-w-0"
            />
            <button
              type="submit"
              className="px-5 py-2.5 text-[13px] font-medium text-[#08080A] bg-white rounded-full shrink-0 cursor-pointer btn-gold-hover"
            >
              {buttonText}
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
