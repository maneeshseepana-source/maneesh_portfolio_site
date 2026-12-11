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
