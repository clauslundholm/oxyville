"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/nav";
import { Wordmark } from "./wordmark";

export function SiteHeader() {
  const pathname = usePathname();
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        lifted ? "bg-ink-950/80 backdrop-blur-xl" : "bg-transparent",
      ].join(" ")}
    >
      <div className="flex h-16 items-center justify-between gap-6 px-6 sm:h-20 lg:px-10">
        <Link href="/" className="shrink-0" aria-label="Oxyville — home">
          <Wordmark compact />
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-6 sm:gap-9">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={[
                  "label text-[0.625rem] transition-colors duration-300 sm:text-[0.6875rem]",
                  active ? "text-signal" : "hover:text-chalk",
                ].join(" ")}
              >
                {item.href === "/about" ? (
                  <>
                    <span className="sm:hidden">The City</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                ) : (
                  <>
                    <span className="sm:hidden">Imagine</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
