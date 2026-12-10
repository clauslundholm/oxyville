import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd } from "@/components/json-ld";
import { ids, site, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: "%s – Oxyville",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.creator }],
  creator: site.creator,
  publisher: site.copyrightHolder,
  keywords: [
    "Oxyville",
    "Jean-Michel Jarre",
    "Oxymore",
    "360° spatialised sound",
    "3D audio",
    "immersive sound installation",
    "sonic architecture",
    "spatial audio",
    "electronic music",
    "imagined city",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: siteUrl,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": ids.publisher },
      about: { "@id": ids.work },
    },
    {
      "@type": "Person",
      "@id": ids.creator,
      name: site.creator,
      sameAs: ["https://en.wikipedia.org/wiki/Jean-Michel_Jarre"],
    },
    {
      "@type": "Organization",
      "@id": ids.publisher,
      name: site.copyrightHolder,
    },
    {
      "@type": "MusicComposition",
      "@id": ids.work,
      name: "Oxyville – The Imagined City",
      alternateName: "Oxyville",
      description: site.description,
      url: `${siteUrl}/about`,
      image: site.image,
      composer: { "@id": ids.creator },
      creator: { "@id": ids.creator },
      copyrightHolder: { "@id": ids.publisher },
      copyrightYear: site.copyrightYear,
      genre: "Electronic music",
      isBasedOn: {
        "@type": "MusicAlbum",
        name: "Oxymore",
        byArtist: { "@id": ids.creator },
      },
      keywords: "360° spatialised sound, 3D audio, sonic architecture, immersive installation",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#313131",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <JsonLd data={siteJsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[60] focus:bg-signal focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
