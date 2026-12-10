import Image from "next/image";

type Props = {
  className?: string;
  /** Renders the compact logo lockup used in the header. */
  compact?: boolean;
};

/**
 * Header: the official filled logo (129 × 40).
 * Hero: the outline logo (747 × 240), scaled to the viewport.
 */
export function Wordmark({ className = "", compact = false }: Props) {
  if (compact) {
    return (
      <Image
        src="/oxyville_logo_white_filled.svg"
        alt=""
        aria-hidden="true"
        width={129}
        height={40}
        unoptimized
        priority
        className={`h-8 w-auto sm:h-10 ${className}`}
      />
    );
  }

  return (
    <Image
      src="/oxyville_logo_white.svg"
      alt=""
      aria-hidden="true"
      width={747}
      height={240}
      unoptimized
      priority
      className={`h-auto w-[min(90vw,60rem)] ${className}`}
    />
  );
}
