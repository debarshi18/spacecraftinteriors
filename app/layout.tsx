import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/seo/Analytics";
import { siteConfig } from "@/data/site-config";
import { defaultOgImage } from "@/lib/seo";
import { siteSchema } from "@/lib/schema";
import "./globals.css";

// Latin WOFF2 files from Fontsource 5.3.0, with their OFL licenses in ./fonts.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});
const outfit = localFont({
  src: "./fonts/outfit-latin-wght-normal.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});
const caveat = localFont({
  src: "./fonts/caveat-latin-600-normal.woff2",
  variable: "--font-caveat",
  weight: "600",
  display: "swap",
  preload: false,
});

// Defaults only. Each page sets its own title, description, canonical and share tags via lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.defaultTitle, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", images: [defaultOgImage.url] },
  // Search Console: DNS verification is preferred; this meta tag is only emitted when a code is set.
  ...(siteConfig.integrations.googleSiteVerification && {
    verification: { google: siteConfig.integrations.googleSiteVerification },
  }),
};

export const viewport: Viewport = {
  themeColor: "#123f40",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${outfit.variable} ${caveat.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={siteSchema()} />
        <Analytics />
      </body>
    </html>
  );
}
