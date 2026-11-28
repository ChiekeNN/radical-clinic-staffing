import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Chrome } from "@/components/Chrome";
import { siteConfig } from "@/content/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Life Sciences recruitment for biotech start-ups`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "life sciences recruitment",
    "biotech recruitment",
    "passive candidate sourcing",
    "start-up hiring",
    "KOL network",
    "Cambridge MA recruiters",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Life Sciences recruitment for biotech start-ups`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-assay.jpg",
        width: 1200,
        height: 630,
        alt: "Fluorescent microplate wells glowing lime, cyan and magenta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Life Sciences recruitment`,
    description: siteConfig.description,
    images: ["/images/hero-assay.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#063b37",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  foundingDate: siteConfig.founded,
  logo: `${siteConfig.url}/images/hero-assay.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.office.line1,
    addressLocality: "Cambridge",
    addressRegion: "MA",
    postalCode: "02139",
    addressCountry: "US",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+1-508-204-5805",
      email: siteConfig.contact.email,
      contactType: "customer service",
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    },
  ],
  sameAs: siteConfig.socials.map((s) => s.href),
  knowsAbout: [
    "Life Sciences recruitment",
    "Biotech start-up hiring",
    "Passive candidate sourcing",
    "Diversity, equity and inclusion in hiring",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          href="/fonts/SpaceGrotesk-500-700-normal-11.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/IBMPlexSans-400-normal-5.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-paper text-ink antialiased">
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}