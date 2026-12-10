"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  caption: string;
};

/**
 * Framed portrait that degrades to a typographic placeholder if the asset
 * can't be reached — the layout never collapses into a broken-image icon.
 */
export function Portrait({ src, alt, caption }: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <figure>
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm border bg-ink-800">
        {failed ? (
          <div className="absolute inset-0 flex items-end bg-gradient-to-b from-ink-700 to-ink-900 p-5">
            <p className="label text-[0.5625rem] leading-relaxed">{alt}</p>
          </div>
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized
            sizes="(min-width: 1024px) 20rem, 100vw"
            onError={() => setFailed(true)}
            className="object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
          />
        )}
      </div>
      <figcaption className="label mt-4 text-[0.5625rem]">{caption}</figcaption>
    </figure>
  );
}
