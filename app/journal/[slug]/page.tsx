import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { JournalCard, JournalMeta, SampleLabel } from "@/components/journal/JournalCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  getJournalArticle,
  getJournalCategory,
  getRelatedArticles,
  journalArticles,
  type JournalBlock,
} from "@/data/journal";
import { createMetadata } from "@/lib/seo";
import { cn, SITE } from "@/lib/utils";

export function generateStaticParams() {
  return journalArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) return {};
  return createMetadata({
    title: `${article.title} | The ACHRAA Journal`,
    description: article.dek,
    path: `/journal/${article.slug}`,
    image: article.coverImage,
  });
}

function ArticleBlock({ block, first }: { block: JournalBlock; first: boolean }) {
  switch (block.type) {
    case "heading":
      return <h2 className="mt-14 font-display text-3xl leading-tight text-emerald md:text-[2.25rem]">{block.text}</h2>;
    case "quote":
      return (
        <blockquote className="my-14 border-y border-gold/40 py-10 text-center font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] italic leading-[1.25] text-emerald">
          {block.text}
        </blockquote>
      );
    case "list":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="relative pl-6 text-[17px] leading-[1.8] text-espresso/85">
              <span className="absolute left-0 top-[0.8em] h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="my-14 lg:-mx-16">
          <div className="relative aspect-[4/3] overflow-hidden bg-beige">
            <Image src={block.src} alt={block.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 860px" />
          </div>
          {block.caption ? <figcaption className="mt-3 text-xs leading-relaxed text-muted">{block.caption}</figcaption> : null}
        </figure>
      );
    default:
      return (
        <p
          className={
            first
              ? "mt-6 text-[17px] leading-[1.85] text-espresso/85 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:[font-family:var(--font-cormorant),Georgia,serif] first-letter:text-[4.5rem] first-letter:leading-[0.8] first-letter:text-emerald"
              : "mt-6 text-[17px] leading-[1.85] text-espresso/85"
          }
        >
          {block.text}
        </p>
      );
  }
}

export default async function JournalArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();

  const category = getJournalCategory(article.category);
  const related = getRelatedArticles(article);
  const firstParagraph = article.body.findIndex((block) => block.type === "paragraph");
  const portraitCover = article.coverOrientation === "portrait";

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.dek,
          image: `${SITE.url}${article.coverImage}`,
          datePublished: article.publishedAt,
          author: { "@type": "Organization", name: article.author },
          publisher: { "@type": "Organization", name: SITE.name },
          mainEntityOfPage: `${SITE.url}/journal/${article.slug}`,
        }}
      />
      <article className="bg-ivory">
        <header className="container-narrow pb-12 pt-10 md:pb-16 md:pt-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Journal", href: "/journal" },
              { label: category?.name ?? "Story", href: `/journal/category/${article.category}` },
            ]}
          />
          <div className="mx-auto max-w-4xl text-center">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href={`/journal/category/${article.category}`} className="section-number hover:text-emerald">
                {category?.name}
              </Link>
              {article.sample ? <SampleLabel /> : null}
            </div>
            <h1 className="mt-6 font-display text-[clamp(2.5rem,1.5rem+4vw,5.5rem)] leading-[1.02] text-emerald">
              {article.title}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl font-display text-xl italic leading-snug text-espresso/75 md:text-2xl">
              {article.dek}
            </p>
            <div className="ornament-rule mt-8" aria-hidden>
              <span className="ornament-diamond" />
            </div>
            <p className="mt-6 text-[11px] tracking-[0.16em] uppercase text-espresso">By {article.author}</p>
            <JournalMeta article={article} className="mt-2" />
          </div>
        </header>

        <div className="container-luxury">
          <div
            className={cn(
              "relative overflow-hidden bg-beige",
              portraitCover ? "mx-auto aspect-[4/5] max-w-2xl" : "aspect-[4/3] md:aspect-[21/10]",
            )}
          >
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              preload
              className="object-cover"
              style={!portraitCover && article.coverPosition ? { objectPosition: article.coverPosition } : undefined}
              sizes={portraitCover ? "(max-width: 768px) 100vw, 672px" : "(max-width: 1440px) 100vw, 1440px"}
            />
          </div>
        </div>

        <div className="mx-auto w-[min(100%-2.5rem,42rem)] pb-20 pt-10 md:pb-28 md:pt-16">
          {article.body.map((block, index) => (
            <ArticleBlock key={index} block={block} first={index === firstParagraph} />
          ))}

          {article.furtherReading?.length ? (
            <aside aria-label="Further reading" className="mt-16 border-t border-gold/30 pt-8">
              <p className="section-number">Continue exploring</p>
              <ul className="mt-4 flex flex-col gap-2">
                {article.furtherReading.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex min-h-11 items-center gap-3 text-[12px] tracking-[0.16em] uppercase text-emerald transition-colors hover:text-gold"
                    >
                      <span className="border-b border-gold/50 pb-1 group-hover:border-gold">{link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </article>

      {related.length > 0 ? (
        <section aria-labelledby="journal-related" className="border-t border-gold/20 bg-beige/25 section-y">
          <div className="container-luxury">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="journal-related" className="font-display text-[clamp(2rem,1.5rem+1.8vw,3.25rem)] text-emerald">
                Related stories
              </h2>
              <Link
                href="/journal"
                className="group inline-flex min-h-11 items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-emerald hover:text-gold"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
                All stories
              </Link>
            </div>
            <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
              {related.map((item) => (
                <JournalCard key={item.slug} article={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </SiteShell>
  );
}
