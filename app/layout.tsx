import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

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
  title: {
    default: "B2B Demand Generation Strategist for SaaS & AI | Maneesh Seepana",
    template: "%s | Maneesh Seepana",
  },
  description:
    "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
  metadataBase: new URL("https://maneeshseepana.com"),
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "B2B Demand Generation Strategist for SaaS & AI | Maneesh Seepana",
    description:
      "I help B2B SaaS and AI companies generate qualified sales pipeline through integrated demand generation strategies across paid acquisition, search, content, and distribution.",
    url: "https://maneeshseepana.com",
    siteName: "Maneesh Seepana",
    type: "website",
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
  icons: {
    icon: [
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050506",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} bg-[#050506] text-white font-sans antialiased selection:bg-white/20 selection:text-white`}
      >
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){
if(d.querySelector('script[src="https://www.googletagmanager.com/gtm.js?id='+i+'"]'))return;
w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P7FDSR8R');`}
        </Script>
        <noscript>
          <iframe
            title="Google Tag Manager"
            src="https://www.googletagmanager.com/ns.html?id=GTM-P7FDSR8R"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#E7CB73] focus:text-[#050506] focus:text-[13px] focus:font-medium"
        >
          Skip to main content
        </a>
        <div className="sticky top-0 left-0 w-full z-50">
          <AnnouncementBar />
          <Header />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
