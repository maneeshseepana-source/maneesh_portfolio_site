import Hero from "@/components/Hero";
import WhatDemandDelivers from "@/components/WhatDemandDelivers";
import ServiceCards from "@/components/ServiceCards";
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
      <main>
        <Hero />
        <WhatDemandDelivers />
        <ServiceCards />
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
