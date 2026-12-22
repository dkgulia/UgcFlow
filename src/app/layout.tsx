import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { HashScroll } from "@/components/marketing/hash-scroll";
import { WaitlistDialog } from "@/components/marketing/waitlist-dialog";
import { site } from "@/lib/content";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../../public/fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "UGCFlow: Turn delivered orders into customer stories",
    template: "%s · UGCFlow",
  },
  description: site.description,
  applicationName: "UGCFlow",
  keywords: [
    "UGCFlow",
    "Shopify reviews app",
    "WhatsApp review collection",
    "UGC platform India",
    "D2C skincare reviews",
    "customer photo collection",
    "post-purchase automation",
  ],
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: "UGCFlow",
    title: "UGCFlow: Turn delivered orders into customer stories",
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "UGCFlow: your customers have stories worth sharing.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UGCFlow: Turn delivered orders into customer stories",
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf9f6",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-dvh">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <HashScroll />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <WaitlistDialog />
      </body>
    </html>
  );
}
