import Hero from "@/components/Hero";
import PipelineGap from "@/components/PipelineGap";
import ProcessTimeline from "@/components/ProcessTimeline";
import WhoItsFor from "@/components/WhoItsFor";
import WhatMakesDifferent from "@/components/WhatMakesDifferent";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

export default function Home() {
  return (
    <>
      <Analytics />
      <main id="main-content">
        <Hero />
        <PipelineGap />
        <ProcessTimeline />
        <WhoItsFor />
        <WhatMakesDifferent />
        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
