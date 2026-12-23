import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { JournalCard } from "@/components/journal/JournalCard";
import { JournalCategoryNav } from "@/components/journal/JournalCategoryNav";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getArticlesByCategory, getJournalCategory, journalCategories } from "@/data/journal";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return journalCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getJournalCategory(slug);
  if (!category) return {};
  return createMetadata({
    title: `${category.name} | The ACHRAA Journal`,
    description: category.description,
    path: `/journal/category/${category.slug}`,
  });
}

export default async function JournalCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getJournalCategory(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(category.slug);

  return (
    <SiteShell>
      <header className="bg-ivory">
        <div className="container-luxury pt-10 md:pt-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Journal", href: "/journal" },
              { label: category.name },
            ]}
          />
        </div>
        <div className="container-narrow pb-12 pt-4 text-center md:pb-16">
          <p className="section-number">The ACHRAA Journal</p>
          <h1 className="mt-6 font-display text-[clamp(2.75rem,1.6rem+4.4vw,6rem)] leading-[1] text-emerald">
            {category.name}
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-display text-xl italic text-espresso/75 md:text-2xl">
            {category.description}
          </p>
        </div>
        <JournalCategoryNav current={category.slug} />
      </header>

      <section aria-label={`${category.name} stories`} className="bg-ivory section-y">
        <div className="container-luxury">
          {articles.length > 0 ? (
            <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
              {articles.map((article, index) => (
                <Reveal key={article.slug} delay={(index % 3) * 0.05}>
                  <JournalCard article={article} headingLevel="h2" />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl border border-gold/30 bg-beige/25 px-6 py-16 text-center md:px-14 md:py-20">
              <p className="section-number">Forthcoming</p>
              <h2 className="mt-5 font-display text-4xl text-emerald md:text-5xl">Stories in preparation</h2>
              <div className="ornament-rule mt-6" aria-hidden>
                <span className="ornament-diamond" />
              </div>
              <p className="mx-auto mt-6 max-w-md text-[15px] leading-[1.8] text-espresso/80">
                {category.slug === "artisan-stories"
                  ? "Artisan Stories will be published only with verified information and the consent of the people featured."
                  : "The first stories in this department are being prepared by the ACHRAA editorial team."}
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href="/journal">Read the Journal</Button>
                <Button href="/about/craftsmanship" variant="secondary">
                  Our Craftsmanship
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
