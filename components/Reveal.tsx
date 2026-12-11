"use client";

import { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      !el ||
      prefersReducedMotion ||
      typeof IntersectionObserver === "undefined"
    ) {
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    let revealed = false;
    let rafId = 0;

    const triggerReveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const checkPosition = () => {
      rafId = 0;
      if (revealed) return;
      const rect = el.getBoundingClientRect();
      // Reveal eagerly before entering the bottom edge or if already above it
      if (rect.top <= window.innerHeight + 220) {
        triggerReveal();
      }
    };

    const onScroll = () => {
      if (!rafId && !revealed) {
        rafId = window.requestAnimationFrame(checkPosition);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 220) {
          triggerReveal();
        }
      },
      { threshold: 0, rootMargin: "200px 0px 220px 0px" }
    );

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    const initialRaf = window.requestAnimationFrame(checkPosition);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(initialRaf);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const clampedDelay = Math.min(delay, 60);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${clampedDelay}ms` : "0ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: visible ? "auto" : "opacity, transform",
      }}
      className={`reveal-mobile-instant transition-[opacity,transform] duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      } ${className}`}
    >
      {children}
    </div>
  );
}
