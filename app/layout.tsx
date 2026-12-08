import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Maneesh Seepana - B2B Demand Generation Strategist",
  description:
    "B2B Demand Generation Strategist helping SaaS and AI companies generate qualified pipeline, accelerate revenue growth, and become category leaders.",
  metadataBase: new URL("https://maneeshseepana.com"),
  openGraph: {
    title: "Maneesh Seepana - B2B Demand Generation Strategist",
    description:
      "B2B Demand Generation Strategist helping SaaS and AI companies generate qualified pipeline, accelerate revenue growth, and become category leaders.",
    type: "website",
    images: ["/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maneesh Seepana - B2B Demand Generation Strategist",
    description:
      "B2B Demand Generation Strategist helping SaaS and AI companies generate qualified pipeline, accelerate revenue growth, and become category leaders.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} bg-[#050506] text-white font-sans antialiased selection:bg-white/20 selection:text-white`}
      >
        <div className="sticky top-0 left-0 w-full z-50">
          <AnnouncementBar />
          <Header />
        </div>
        {children}
      </body>
    </html>
  );
}
