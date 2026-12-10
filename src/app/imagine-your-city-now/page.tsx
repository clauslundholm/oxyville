import type { Metadata } from "next";
import { shareImage } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { SonicField } from "@/components/sonic-field";

export const metadata: Metadata = {
  title: "Imagine your city now",
  description:
    "Submissions for Oxyville have officially ended. Thank you to everyone for your fantastic contributions!",
  alternates: { canonical: "/imagine-your-city-now" },
  openGraph: { url: "/imagine-your-city-now", images: [shareImage] },
};
export default function ImaginePage() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink-950">
      <div className="absolute inset-0 opacity-70">
        <SonicField intensity={0.18} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950 via-transparent to-ink-950" />

      <div className="relative mx-auto w-full max-w-6xl px-6 py-40 lg:px-10">
        <Reveal as="h1" className="max-w-4xl text-balance text-4xl leading-[1.08] font-light text-signal sm:text-6xl">
          Imagine your city now
        </Reveal>

        <Reveal as="p" delay={120} className="mt-8 text-xl text-chalk sm:text-2xl">
          Submissions for Oxyville have officially ended.
        </Reveal>

        <Reveal as="p" delay={240} className="mt-8 max-w-xl text-lg leading-relaxed text-mist">
          Thank you to everyone for your fantastic contributions!
        </Reveal>
      </div>
    </section>
  );
}
