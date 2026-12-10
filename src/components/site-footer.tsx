import { credits } from "@/lib/nav";

export function SiteFooter() {
  return (
    <footer className="border-t bg-ink-950">
      <div className="flex flex-col gap-6 px-6 py-16 sm:flex-row sm:items-center sm:justify-between lg:px-10">
        <p className="label text-[0.625rem]">{credits.copyright}</p>

        <a
          href="https://lundholm.com"
          target="_blank"
          rel="noreferrer noopener"
          className="label text-[0.625rem] transition-colors duration-300 hover:text-signal"
        >
          Project by Lundholm
        </a>
      </div>
    </footer>
  );
}
