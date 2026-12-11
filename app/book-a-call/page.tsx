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
    hideEventTypeDetails: false,
    layout: "month_view",
  });
}

export default function BookACallPage() {
  const embedContainerRef = useRef<HTMLDivElement>(null);
  const { title } = siteContent.finalCta;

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
      className="min-h-[calc(100dvh-110px)] bg-[#050506] flex flex-col items-center pt-7 pb-12 sm:pt-9 sm:pb-14 md:pt-11 md:pb-16 px-4 sm:px-6 relative overflow-x-clip"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 0%, rgba(212,175,55,0.065), transparent 72%)",
        }}
      />

      <div className="relative max-w-2xl w-full mx-auto text-center flex flex-col items-center z-10 mb-4 sm:mb-5">
        <h1 className="font-serif font-normal text-[34px] sm:text-[44px] md:text-[54px] text-white leading-[1.04] tracking-[-0.03em] text-balance">
          {title.main}{" "}
          <span className="italic font-normal text-slash-gold">
            {title.highlight}
          </span>
        </h1>
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div
          ref={embedContainerRef}
          id="my-cal-inline-revenue-growth-strategy-call"
          style={{ width: "100%", height: "100%", overflow: "auto" }}
          className="w-full min-h-[600px] sm:min-h-[650px]"
        />
      </div>
    </main>
  );
}
