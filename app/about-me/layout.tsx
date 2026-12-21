import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "I'm Maneesh Seepana, a Demand Generation Strategist working with B2B SaaS and AI companies across paid acquisition, search, content, and distribution.",
  alternates: {
    canonical: "/about-me",
  },
  openGraph: {
    title: "About Me | Maneesh Seepana",
    description:
      "I work with B2B SaaS and AI companies, helping them connect marketing activities with meaningful business outcomes.",
    url: "/about-me",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maneesh Seepana - B2B Demand Generation Strategist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@maneeshseepana",
    title: "About Me | Maneesh Seepana",
    description:
      "I work with B2B SaaS and AI companies, helping them connect marketing activities with meaningful business outcomes.",
    images: ["/og-image.jpg"],
  },
};

export default function AboutMeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
