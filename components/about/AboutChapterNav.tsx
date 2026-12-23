import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutChapters, type AboutChapterId } from "@/data/about";
import { cn } from "@/lib/utils";

/** Quiet in-page index linking the four About ACHRAA chapters. */
export function AboutChapterNav({ current }: { current: AboutChapterId }) {
  return (
    <nav aria-label="About ACHRAA chapters" className="border-b border-gold/20 bg-ivory">
      <ul className="container-luxury scrollbar-hide flex gap-8 overflow-x-auto md:justify-center md:gap-12">
        {aboutChapters.map((chapter) => {
          const active = chapter.id === current;
          return (
            <li key={chapter.id} className="shrink-0">
              <Link
                href={chapter.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center gap-2.5 border-b py-4 text-[11px] tracking-[0.18em] uppercase transition-colors duration-300",
                  active
                    ? "border-gold text-emerald"
                    : "border-transparent text-muted hover:text-emerald",
                )}
              >
                <span className="font-display text-sm tracking-normal lining-nums text-gold">{chapter.number}</span>
                {chapter.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AboutNextChapter({ current }: { current: AboutChapterId }) {
  const index = aboutChapters.findIndex((chapter) => chapter.id === current);
  const next = aboutChapters[(index + 1) % aboutChapters.length];

  return (
    <div className="border-t border-gold/20 bg-ivory">
      <Link
        href={next.href}
        className="container-luxury group flex flex-col gap-3 py-12 md:flex-row md:items-end md:justify-between md:py-16"
      >
        <span>
          <span className="section-number">Next chapter · {next.number}</span>
          <span className="mt-3 block font-display text-3xl text-emerald transition-colors duration-300 group-hover:text-gold md:text-5xl">
            {next.title}
          </span>
        </span>
        <span className="inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-espresso">
          {next.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </div>
  );
}
