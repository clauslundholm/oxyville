import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Portrait } from "@/components/portrait";
import { JsonLd } from "@/components/json-ld";
import { ids, shareImage, siteUrl } from "@/lib/site";

const title = "Oxyville – The Imagined City";
const description =
  "A 360° sonic and architectural proposal by Jean-Michel Jarre. Inspired by his album Oxymore, Oxyville uses spatialised 3D audio to let each listener build an imagined city with their eyes closed.";

export const metadata: Metadata = {
  title: { absolute: `${title} | Jean-Michel Jarre` },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about", type: "article", images: [shareImage] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${siteUrl}/about#webpage`,
      url: `${siteUrl}/about`,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      about: { "@id": ids.work },
      mainEntity: { "@id": ids.work },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/VRChat_2022.01.23_-_20.51.56.03.00_44_15_29.Still004.jpg`,
        width: 1920,
        height: 1080,
      },
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-speakable]"] },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Oxyville", item: siteUrl },
        { "@type": "ListItem", position: 2, name: title, item: `${siteUrl}/about` },
      ],
    },
  ],
};

const paragraphs = [
  "Oxyville is an electronic musical creation inspired by Jean-Michel Jarre’s album Oxymore. Designed in 360° spatialised sound, the opus explores the connection between 3D audio and architectural space, where sound becomes the primary material for building an imaginary city.",
  "Inspired by the disruptive concepts of Luigi Russolo in L’Arte dei Rumori (The Art of Noises, 1913) and later by Pierre Henry and Pierre Schaeffer, the work invites the audience to close their eyes in order to experience the structure and dynamics of an architectural space solely through auditory perception.",
  "Sound is thus transformed into a way for designing spaces and architectures, leaving the audience’s imagination to complete and build this utopian city, as architecture and sound share the common characteristic of unfolding in 360°, unlike the visual field, which is limited to 140°.",
  "At the heart of Oxyville lies the idea that acoustics is no longer merely a secondary dimension of spaces, but a central and foundational material. Sounds, noises, and silences shape imaginary spaces that the listener feels by closing their eyes. Sonic textures become tools for perceiving invisible materials and structures. Each spectator, through an act of deep listening, becomes the architect of their own city, translating sounds into one’s own mental images.",
  "The installation offers ten-minute immersive sessions using a dedicated sound spatialisation system used to design virtual spaces. The “intelligent” interactive setup simulates different sonic architectures and serves as a sensory vector, spontaneously stimulating the audience’s imagination to imagine and construct their own utopia.",
  "Oxyville invites audiences to explore a sonic architecture that evolves through contrasting acoustic atmospheres. Shifting from the vast reverberation of a cathedral to the intimate softness of an anechoic chamber, among others, it enables the audience to feel the scale, materials, and textures of the imagined architectural spaces.",
  "With their eyes closed, each spectator becomes an architect, constructing in their mind a unique city shaped by sound and imagination. Oxyville examines how sounds, beyond their musical function, can become the raw materials of a sonic architecture and invites us to reflect on the importance of acoustics in the creation of spaces.",
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageJsonLd} />
      <section className="relative flex min-h-[80svh] items-end overflow-hidden border-b bg-ink-950 pt-36 pb-20 sm:pb-28">
        <Image
          src="/VRChat_2022.01.23_-_20.51.56.03.00_44_15_29.Still004.jpg"
          alt="Oxyville, the imagined city: a dense black-and-white cityscape of towers, loudspeakers and plazas"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/40 to-ink-950" />
        <div className="relative mx-auto w-full max-w-6xl px-6 lg:px-10">
          <h1 className="max-w-4xl text-balance text-4xl leading-[1.05] font-light text-signal sm:text-6xl lg:text-7xl">
            Oxyville – The Imagined City
          </h1>
          <p data-speakable className="mt-8 text-lg text-chalk sm:text-xl">
            A 360° Sonic and Architectural Proposal
          </p>
        </div>
      </section>

      <section className="bg-ink-950 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-10">
          <div className="space-y-7">
            {paragraphs.map((paragraph, i) => (
              <Reveal
                key={paragraph.slice(0, 32)}
                as="p"
                delay={(i % 3) * 100}
                className="text-[1.0625rem] leading-[1.75] text-mist sm:text-lg"
              >
                {paragraph}
              </Reveal>
            ))}

            <Reveal className="pt-6">
              <Link
                href="/imagine-your-city-now"
                className="inline-flex items-center gap-3 border border-signal/80 px-8 py-4 text-sm tracking-[0.14em] uppercase text-signal transition-colors duration-500 hover:bg-signal hover:text-ink-950"
              >
                Imagine your own city now →
              </Link>
            </Reveal>
          </div>

          <Reveal delay={120} className="space-y-12 lg:pt-2">
            <Portrait
              src="https://oxyville.net/wp-content/uploads/2025/05/JM-Jarre-%C2%A9F_Rousseau_EDDA.webp"
              alt="Portrait of Jean-Michel Jarre, creator of Oxyville"
              caption="© F. Rousseau / EDDA"
            />

            <div>
              <Image
                src="/images/space-by-coda.png"
                alt="Space by Coda logo"
                width={833}
                height={318}
                className="h-auto w-48"
              />
              <p className="mt-5 text-sm leading-relaxed text-mist">
                Discover more about the Space by Coda, and audio immersive panels
              </p>
              <a
                href="https://space.codaaudio.com"
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-block text-sm text-signal underline-offset-4 hover:underline"
              >
                space.codaaudio.com ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
