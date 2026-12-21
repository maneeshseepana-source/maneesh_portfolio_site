import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Approach",
  description:
    "Growth doesn't come from doing more. It comes from doing what matters. Explore Maneesh Seepana's 5-part B2B demand generation strategy framework.",
  alternates: {
    canonical: "/my-approach",
  },
  openGraph: {
    title: "My Approach | Maneesh Seepana",
    description:
      "Growth doesn't come from doing more. It comes from doing what matters across business alignment, buying behavior, intent, integration, and commercial outcomes.",
    url: "/my-approach",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maneesh Seepana — My Approach",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@maneeshseepana",
    title: "My Approach | Maneesh Seepana",
    description:
      "Growth doesn't come from doing more. It comes from doing what matters across business alignment, buying behavior, intent, integration, and commercial outcomes.",
    images: ["/og-image.jpg"],
  },
};

export default function MyApproachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
