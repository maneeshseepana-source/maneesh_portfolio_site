import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Strategy Call",
  description:
    "Schedule a strategy call with Maneesh Seepana to build your next $1M B2B SaaS or AI sales pipeline.",
  alternates: {
    canonical: "/book-a-call",
  },
  openGraph: {
    title: "Book a Strategy Call | Maneesh Seepana",
    description:
      "Discuss your business, revenue targets, and growth strategy needed to bring qualified customers into your pipeline.",
    url: "/book-a-call",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maneesh Seepana - Book a Strategy Call",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@maneeshseepana",
    title: "Book a Strategy Call | Maneesh Seepana",
    description:
      "Discuss your business, revenue targets, and growth strategy needed to bring qualified customers into your pipeline.",
    images: ["/og-image.jpg"],
  },
};

export default function BookACallLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
