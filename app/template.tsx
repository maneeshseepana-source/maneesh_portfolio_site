"use client";

import { usePathname } from "next/navigation";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <div
        key={`${pathname}-progress`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-[#D4AF37]/30 via-[#F5E6BA] to-[#E7CB73] shadow-[0_0_12px_rgba(231,203,115,0.7)] animate-route-progress"
      />
      <div
        key={`${pathname}-horizon`}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-40 bg-[radial-gradient(ellipse_65%_100%_at_50%_0%,rgba(231,203,115,0.14)_0%,transparent_72%)] animate-route-horizon"
      />
      <div key={pathname} className="animate-page-enter">
        {children}
      </div>
    </>
  );
}
