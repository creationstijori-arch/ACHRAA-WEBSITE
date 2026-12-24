import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { brandStory, faqItems } from "@/data/campaigns";
import { aboutChapters } from "@/data/about";
import { createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = createMetadata({
  title: "About ACHRAA | Royal Indian Luxury Saree House",
  description:
    "ACHRAA is a royal Indian luxury saree house celebrating India's handloom heritage—beginning with Bengal's Jamdani and Begumpuri—through an international editorial experience.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-gold">Our House</p>
            <h1 className="mt-4 font-display text-4xl md:text-6xl text-balance">
              {brandStory.heading}
            </h1>
            <div className="ornament-rule mt-6 justify-start">
              <span className="ornament-diamond" />
            </div>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted md:text-base">
              {brandStory.paragraphs.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-beige arch-frame">
            <Image
              src={brandStory.image}
              alt="Silk loom craftsmanship at ACHRAA"
              fill
              preload
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>

      <section aria-labelledby="about-chapters" className="border-y border-gold/20 bg-beige/25 section-y">
        <div className="container-luxury">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="section-number">The World of ACHRAA</p>
              <h2 id="about-chapters" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-emerald">
                Four chapters of the house
              </h2>
            </div>
            <p className="text-[15px] leading-[1.85] text-espresso/80 lg:col-span-4 lg:col-start-9">
              Discover the vision, the craft, the people and the principles behind every ACHRAA saree.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-8">
            {aboutChapters.map((chapter, index) => (
              <li key={chapter.id} className={cn(index % 2 === 1 && "sm:mt-16 lg:mt-20")}>
                <Reveal>
                  <Link href={chapter.href} className="group block">
                    <div className="image-zoom relative aspect-[4/5] bg-beige">
                      <Image
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 24vw"
                      />
                    </div>
                    <p className="section-number mt-7">
                      {chapter.number} · {chapter.label}
                    </p>
                    <h3 className="mt-3 font-display text-3xl leading-tight text-emerald transition-colors duration-300 group-hover:text-gold">
                      {chapter.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-espresso/80">{chapter.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-emerald">
                      <span className="border-b border-gold/50 pb-1 group-hover:border-gold">Read the chapter</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-luxury pb-10 md:pb-14">
        <section className="mt-20">
          <h2 className="font-display text-3xl md:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="border border-charcoal/10 bg-beige/20 p-5">
                <summary className="cursor-pointer font-medium">{item.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
