import type { Metadata } from "next";
import Hero from "@/components/Hero";
import PipelineGap from "@/components/PipelineGap";
import ProcessTimeline from "@/components/ProcessTimeline";
import WhoItsFor from "@/components/WhoItsFor";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import { siteContent } from "@/data/siteContent";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: {
    absolute:
      "B2B Demand Generation Strategist for SaaS & AI | Maneesh Seepana",
  },
  description:
    "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "B2B Demand Generation Strategist for SaaS & AI | Maneesh Seepana",
    description:
      "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
    url: "/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maneesh Seepana - B2B Demand Generation Strategist for SaaS & AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@maneeshseepana",
    title: "B2B Demand Generation Strategist for SaaS & AI | Maneesh Seepana",
    description:
      "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
    images: ["/og-image.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://maneeshseepana.com/#website",
      name: "Maneesh Seepana",
      url: "https://maneeshseepana.com",
      publisher: { "@id": "https://maneeshseepana.com/#person" },
    },
    {
      "@type": "WebPage",
      "@id": "https://maneeshseepana.com/#webpage",
      url: "https://maneeshseepana.com",
      name: "B2B Demand Generation Strategist for SaaS & AI | Maneesh Seepana",
      description:
        "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
      isPartOf: { "@id": "https://maneeshseepana.com/#website" },
      about: { "@id": "https://maneeshseepana.com/#person" },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://maneeshseepana.com/maneesh-studio.jpg",
      },
      thumbnailUrl: "https://maneeshseepana.com/maneesh-studio.jpg",
    },
    {
      "@type": "Person",
      "@id": "https://maneeshseepana.com/#person",
      name: "Maneesh Seepana",
      url: "https://maneeshseepana.com",
      jobTitle: "B2B Demand Generation Strategist",
      email: "mailto:growth@maneeshseepana.com",
      image: "https://maneeshseepana.com/maneesh-studio.jpg",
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
      name: "Maneesh Seepana - B2B Demand Generation Strategy",
      url: "https://maneeshseepana.com",
      logo: "https://maneeshseepana.com/android-chrome-512x512.png",
      image: "https://maneeshseepana.com/og-image.jpg",
      provider: { "@id": "https://maneeshseepana.com/#person" },
      description:
        "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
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
        <FinalCTA />
        <FAQ />
      </main>
    </>
  );
}
