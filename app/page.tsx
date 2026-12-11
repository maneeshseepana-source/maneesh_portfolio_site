import Hero from "@/components/Hero";
import PipelineGap from "@/components/PipelineGap";
import ProcessTimeline from "@/components/ProcessTimeline";
import WhoItsFor from "@/components/WhoItsFor";
import WhatMakesDifferent from "@/components/WhatMakesDifferent";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { siteContent } from "@/data/siteContent";
import { Analytics } from "@vercel/analytics/next";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://maneeshseepana.com/#person",
      name: "Maneesh Seepana",
      url: "https://maneeshseepana.com",
      jobTitle: "B2B Demand Generation Strategist",
      email: "mailto:growth@maneeshseepana.com",
      image: "https://maneeshseepana.com/maneesh_revamp.png",
      sameAs: [
        "https://www.linkedin.com/in/maneesh-kumar-seepana/",
        "https://x.com/maneeshseepana",
        "https://substack.com/@maneeshseepana",
        "https://www.youtube.com/@Maneeshseepana",
        "https://www.quora.com/profile/Maneesh-Kumar-Seepana",
        "https://www.instagram.com/maneeshseepana/",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://maneeshseepana.com/#service",
      name: "Maneesh Seepana — B2B Demand Generation Strategy",
      url: "https://maneeshseepana.com",
      provider: { "@id": "https://maneeshseepana.com/#person" },
      description:
        "Integrated B2B SaaS and AI demand generation strategies across paid acquisition, buyer-intent search, content, and distribution.",
      areaServed: "Worldwide",
    },
    {
      "@type": "FAQPage",
      mainEntity: siteContent.faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Analytics />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main id="main-content">
        <Hero />
        <PipelineGap />
        <ProcessTimeline />
        <WhoItsFor />
        <WhatMakesDifferent />
        <FinalCTA />
        <FAQ />
      </main>
    </>
  );
}
