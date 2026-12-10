export const siteUrl = "https://oxyville.net";

export const site = {
  name: "Oxyville",
  title: "Oxyville – The Imagined City by Jean-Michel Jarre",
  tagline: "A 360° Sonic and Architectural Proposal",
  description:
    "Oxyville is an electronic musical creation by Jean-Michel Jarre, inspired by his album Oxymore and designed in 360° spatialised sound — an imaginary city built from sound.",
  creator: "Jean-Michel Jarre",
  copyrightHolder: "EDDA",
  copyrightYear: 2025,
  image: `${siteUrl}/opengraph-image.jpg`,
} as const;

/** Stable @id anchors so every page's JSON-LD points at the same entities. */
export const ids = {
  website: `${siteUrl}/#website`,
  work: `${siteUrl}/#work`,
  creator: `${siteUrl}/#jean-michel-jarre`,
  publisher: `${siteUrl}/#edda`,
} as const;

export const shareImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Oxyville, the imagined city: a dense black-and-white cityscape of towers, loudspeakers and plazas built from sound",
} as const;
