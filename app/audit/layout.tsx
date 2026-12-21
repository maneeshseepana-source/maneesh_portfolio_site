import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Pipeline Audit",
  description:
    "Get a personalised Pipeline Growth Scorecard, a 5-8 minute video walkthrough, and three actionable growth recommendations for your B2B SaaS or AI pipeline.",
  alternates: {
    canonical: "/audit",
  },
  openGraph: {
    title: "Free Pipeline Audit | Maneesh Seepana",
    description:
      "Find what's holding back your sales pipeline. Receive a personalised Pipeline Growth Scorecard, 5-8 minute video walkthrough, and three actionable recommendations.",
    url: "/audit",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maneesh Seepana - Free Pipeline Audit",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@maneeshseepana",
    title: "Free Pipeline Audit | Maneesh Seepana",
    description:
      "Find what's holding back your sales pipeline. Receive a personalised Pipeline Growth Scorecard, 5-8 minute video walkthrough, and three actionable recommendations.",
    images: ["/og-image.jpg"],
  },
};

export default function AuditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
