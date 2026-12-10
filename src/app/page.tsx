import Link from "next/link";
import { SonicField } from "@/components/sonic-field";
import { Wordmark } from "@/components/wordmark";

export default function HomePage() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden">
      <div className="absolute inset-0 animate-drift">
        <SonicField intensity={0.75} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/60 via-transparent to-ink-950" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-28 pb-24 text-center lg:px-10">
        <h1>
          <Wordmark />
          <span className="sr-only">Oxyville – The Imagined City, by Jean-Michel Jarre</span>
        </h1>

        <p className="label mt-8 text-[0.625rem]">By Jean-Michel Jarre</p>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
          <Link
            href="/about"
            className="group inline-flex items-center justify-center gap-3 border border-signal/80 px-8 py-4 text-sm tracking-[0.14em] uppercase text-signal transition-colors duration-500 hover:bg-signal hover:text-ink-950"
          >
            Oxyville – The Imagined City
            <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href="/imagine-your-city-now"
            className="inline-flex items-center justify-center gap-3 border border-transparent px-8 py-4 text-sm tracking-[0.14em] uppercase text-haze transition-colors duration-500 hover:text-signal"
          >
            Imagine your city now
          </Link>
        </div>
      </div>
    </section>
  );
}
