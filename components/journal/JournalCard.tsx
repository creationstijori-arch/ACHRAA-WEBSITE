import Image from "next/image";
import Link from "next/link";
import {
  formatJournalDate,
  getJournalCategory,
  readingMinutes,
  type JournalArticle,
} from "@/data/journal";
import { cn } from "@/lib/utils";

export function JournalMeta({ article, className }: { article: JournalArticle; className?: string }) {
  return (
    <p className={cn("text-[11px] tracking-[0.14em] uppercase text-muted", className)}>
      <time dateTime={article.publishedAt}>{formatJournalDate(article.publishedAt)}</time>
      <span aria-hidden> · </span>
      {readingMinutes(article)} min read
    </p>
  );
}

export function SampleLabel() {
  return (
    <span className="inline-block border border-gold/50 px-2 py-1 text-[10px] tracking-[0.16em] uppercase text-gold">
      Editorial sample
    </span>
  );
}

export function JournalCard({
  article,
  headingLevel = "h3",
}: {
  article: JournalArticle;
  headingLevel?: "h2" | "h3";
}) {
  const category = getJournalCategory(article.category);
  const Heading = headingLevel;

  return (
    <article className="group">
      <Link href={`/journal/${article.slug}`} className="block">
        <div className="image-zoom relative aspect-[4/3] bg-beige">
          <Image
            src={article.coverImage}
            alt={article.coverAlt}
            fill
            className="object-cover"
            style={article.coverPosition ? { objectPosition: article.coverPosition } : undefined}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="section-number">{category?.name}</span>
          {article.sample ? <SampleLabel /> : null}
        </div>
        <Heading className="mt-3 font-display text-[1.75rem] leading-[1.15] text-emerald transition-colors duration-300 group-hover:text-gold md:text-3xl">
          {article.title}
        </Heading>
        <p className="mt-3 text-[15px] leading-[1.75] text-espresso/80">{article.dek}</p>
        <JournalMeta article={article} className="mt-5" />
      </Link>
    </article>
  );
}
