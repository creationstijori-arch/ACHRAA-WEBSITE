import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { JournalCard, JournalMeta, SampleLabel } from "@/components/journal/JournalCard";
import { JournalCategoryNav } from "@/components/journal/JournalCategoryNav";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import {
  getArticlesByCategory,
  getFeaturedArticle,
  getJournalCategory,
  journalArticles,
  journalCategories,
  journalMasthead,
} from "@/data/journal";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "The ACHRAA Journal | Stories of Indian Textiles",
  description:
    "Stories of Indian textiles, the art of weaving, heritage and styling—an editorial journal from ACHRAA.",
  path: "/journal",
});

export default function JournalPage() {
  const cover = getFeaturedArticle();
  const coverCategory = getJournalCategory(cover.category);
  const latest = journalArticles.filter((article) => article.slug !== cover.slug);

  return (
    <SiteShell>
      <header className="bg-ivory">
        <div className="container-luxury pt-10 md:pt-14">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Journal" }]} />
        </div>
        <div className="container-narrow pb-12 pt-4 text-center md:pb-16">
          <p className="section-number">Stories from the house</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,1.8rem+5vw,7rem)] leading-[0.98] text-emerald">
            {journalMasthead.title}
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-display text-xl italic text-espresso/75 md:text-2xl">
            {journalMasthead.subtitle}
          </p>
        </div>
        <JournalCategoryNav />
      </header>

      {/* Cover story */}
      <section aria-labelledby="journal-cover" className="bg-ivory py-16 md:py-24">
        <div className="container-luxury">
          <Link href={`/journal/${cover.slug}`} className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="image-zoom relative aspect-[4/3] bg-beige lg:col-span-7">
              <Image
                src={cover.coverImage}
                alt={cover.coverAlt}
                fill
                preload
                className="object-cover"
                style={cover.coverPosition ? { objectPosition: cover.coverPosition } : undefined}
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="section-number">Cover story · {coverCategory?.name}</span>
                {cover.sample ? <SampleLabel /> : null}
              </div>
              <h2
                id="journal-cover"
                className="mt-5 font-display text-[clamp(2.25rem,1.5rem+2.8vw,4.25rem)] leading-[1.05] text-emerald transition-colors duration-300 group-hover:text-gold"
              >
                {cover.title}
              </h2>
              <p className="mt-6 text-[16px] leading-[1.8] text-espresso/80">{cover.dek}</p>
              <JournalMeta article={cover} className="mt-6" />
              <span className="mt-8 inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-emerald">
                <span className="border-b border-gold/50 pb-1 group-hover:border-gold">Read the story</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Latest */}
      <section aria-labelledby="journal-latest" className="border-t border-gold/20 bg-ivory section-y">
        <div className="container-luxury">
          <div className="flex items-end justify-between gap-6">
            <h2 id="journal-latest" className="font-display text-[clamp(2rem,1.5rem+1.8vw,3.25rem)] text-emerald">
              Latest stories
            </h2>
            <div className="mb-3 hidden h-px flex-1 bg-gold/30 md:block" aria-hidden />
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
            {latest.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 3) * 0.05}>
                <JournalCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section aria-labelledby="journal-departments" className="relative overflow-hidden bg-emerald text-ivory section-y">
        <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden />
        <div className="container-luxury relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="section-number">The departments</p>
            <h2 id="journal-departments" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-ivory">
              Inside the Journal
            </h2>
            <p className="mt-6 text-[15px] leading-[1.85] text-muted-on-dark">
              Artisan Stories will only be published with verified information and the consent of the people featured.
            </p>
          </div>
          <ul className="border-t border-gold/25 lg:col-span-7 lg:col-start-6">
            {journalCategories.map((category) => {
              const count = getArticlesByCategory(category.slug).length;
              return (
                <li key={category.slug} className="border-b border-gold/25">
                  <Link
                    href={`/journal/category/${category.slug}`}
                    className="group grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8"
                  >
                    <span>
                      <span className="block font-display text-2xl text-ivory transition-colors duration-300 group-hover:text-champagne md:text-3xl">
                        {category.name}
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-muted-on-dark">{category.description}</span>
                    </span>
                    <span className="text-[11px] tracking-[0.18em] uppercase text-gold">
                      {count > 0 ? `${count} ${count === 1 ? "story" : "stories"}` : "Forthcoming"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
