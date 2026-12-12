"use client";

import { useEffect, useRef } from "react";
import { siteContent } from "../../data/siteContent";

interface CalNamespaceFn {
  (...args: unknown[]): void;
  q?: unknown[];
}

interface CalGlobalFn {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns?: Record<string, CalNamespaceFn>;
  q?: unknown[];
  config?: {
    forwardQueryParams?: boolean;
    [key: string]: unknown;
  };
}

declare global {
  interface Window {
    Cal?: CalGlobalFn;
  }
}

const CAL_ORIGIN = "https://app.cal.com";
const CAL_EMBED_SRC = "https://app.cal.com/embed/embed.js";
const CAL_NAMESPACE = "revenue-growth-strategy-call";
const CAL_LINK = "maneesh-seepana/revenue-growth-strategy-call";

function initCalEmbed(win: Window) {
  const pushArg = (target: { q?: unknown[] }, args: IArguments | unknown[]) => {
    if (!target.q) target.q = [];
    target.q.push(args);
  };

  if (!win.Cal) {
    const cal: CalGlobalFn = function (...args: unknown[]) {
      const current = win.Cal;
      if (!current) return;

      if (!current.loaded) {
        current.ns = {};
        current.q = current.q || [];
        const script = win.document.createElement("script");
        script.src = CAL_EMBED_SRC;
        script.async = true;
        win.document.head.appendChild(script);
        current.loaded = true;
      }

      if (args[0] === "init") {
        const namespace = args[1];
        const api: CalNamespaceFn = function (...nsArgs: unknown[]) {
          pushArg(api, nsArgs);
        };
        api.q = [];
        if (typeof namespace === "string") {
          current.ns = current.ns || {};
          current.ns[namespace] = current.ns[namespace] || api;
          pushArg(current.ns[namespace], args);
          pushArg(current, ["initNamespace", namespace]);
        } else {
          pushArg(current, args);
        }
        return;
      }

      pushArg(current, args);
    };

    win.Cal = cal;
  }

  const cal = win.Cal;
  cal("init", CAL_NAMESPACE, { origin: CAL_ORIGIN });
  cal.config = cal.config || {};
  cal.config.forwardQueryParams = true;

  const ns = cal.ns?.[CAL_NAMESPACE];
  if (!ns) return;

  ns("inline", {
    elementOrSelector: "#my-cal-inline-revenue-growth-strategy-call",
    config: {
      layout: "month_view",
      useSlotsViewOnSmallScreen: "true",
    },
    calLink: CAL_LINK,
  });

  ns("ui", {
    theme: "dark",
    cssVarsPerTheme: {
      light: { "cal-brand": "#cfb066" },
      dark: { "cal-brand": "#cfb066" },
    },
    hideEventTypeDetails: true,
    layout: "month_view",
  });
}

export default function BookACallPage() {
  const embedContainerRef = useRef<HTMLDivElement>(null);
  const { title, description } = siteContent.bookACall;

  useEffect(() => {
    const container = embedContainerRef.current;
    if (!container) return;

    container.innerHTML = "";
    initCalEmbed(window);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <main
      id="main-content"
      className="min-h-[calc(100dvh-110px)] bg-[#050506] pt-6 pb-12 sm:pt-10 sm:pb-14 lg:py-16 px-4 sm:px-6 relative overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[380px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 28% 0%, rgba(212,175,55,0.065), transparent 72%)",
        }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-7 sm:gap-10 lg:gap-12 items-start">
        {/* Left Column: Title & Description */}
        <div className="lg:sticky lg:top-28">
          <h1 className="font-serif font-normal text-[32px] sm:text-[42px] lg:text-[48px] text-white mb-3.5 sm:mb-4 leading-[1.05] tracking-[-0.025em] text-balance">
            {title.main}{" "}
            <span className="italic font-normal text-slash-gold">
              {title.highlight}
            </span>
          </h1>
          <p className="text-[14.5px] sm:text-[15.5px] text-zinc-400 leading-[1.65] max-w-md">
            {description}
          </p>
        </div>

        {/* Right Column: Cal.com Inline Scheduler */}
        <div className="w-full min-w-0">
          <div
            ref={embedContainerRef}
            id="my-cal-inline-revenue-growth-strategy-call"
            style={{ width: "100%", overflow: "visible" }}
            className="w-full min-h-[480px] lg:min-h-[580px]"
          />
        </div>
      </div>
    </main>
  );
}
