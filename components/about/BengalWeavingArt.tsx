import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WeavingDiagram } from "@/components/about/WeavingDiagrams";
import {
  atlasGallery,
  atlasGalleryNote,
  weavingIntro,
  weavingTopics,
  type AtlasSource,
} from "@/data/bengal-atlas";
import { cn } from "@/lib/utils";

function SourceLinks({ sources, onDark = false }: { sources?: AtlasSource[]; onDark?: boolean }) {
  if (!sources?.length) return null;
  return (
    <p className={cn("mt-5 text-[11px] leading-relaxed", onDark ? "text-muted-on-dark" : "text-muted")}>
      <span className="tracking-[0.16em] uppercase text-gold">Sources · </span>
      {sources.map((source, index) => (
        <span key={source.url}>
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-0.5 underline decoration-gold/40 underline-offset-2 transition-colors hover:decoration-gold",
              onDark ? "hover:text-ivory" : "hover:text-emerald",
            )}
          >
            {source.label.split(" — ")[0]}
            <ArrowUpRight className="h-2.5 w-2.5" aria-hidden />
            <span className="sr-only">: {source.label} (opens in a new tab)</span>
          </a>
          {index < sources.length - 1 ? " · " : null}
        </span>
      ))}
    </p>
  );
}

export function BengalWeavingArt() {
  const diagramTopics = weavingTopics.filter((topic) => topic.diagram);
  const essayTopics = weavingTopics.filter((topic) => !topic.diagram);

  return (
    <section id="art-of-bengal-weaving" aria-labelledby="weaving-art-title" className="scroll-mt-28 bg-emerald text-ivory section-y">
      <div className="container-luxury">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="section-number text-champagne">{weavingIntro.eyebrow}</p>
          <h2 id="weaving-art-title" className="mt-5 font-display text-[clamp(2.5rem,1.6rem+3.2vw,4.75rem)] leading-[1.04] text-ivory">
            {weavingIntro.title}
          </h2>
          <div className="ornament-rule mx-auto mt-7 max-w-[12rem]" aria-hidden>
            <span className="ornament-diamond" />
          </div>
          <p className="mt-6 font-display text-xl italic leading-relaxed text-champagne md:text-2xl">{weavingIntro.subtitle}</p>
        </Reveal>

        <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {diagramTopics.map((topic, index) => {
            const reverse = index % 2 === 1;
            return (
              <article key={topic.id} id={`weaving-${topic.id}`} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <Reveal className={cn("lg:col-span-6", reverse && "lg:order-2 lg:col-start-7")}>
                  <figure className="border border-gold/30 bg-[#0f332d] p-5 md:p-8">
                    <WeavingDiagram type={topic.diagram!} title={topic.diagramCaption ?? topic.title} />
                    {topic.diagramCaption ? (
                      <figcaption className="mt-4 border-t border-gold/20 pt-3 font-display text-base italic text-champagne/90">
                        {topic.diagramCaption}
                      </figcaption>
                    ) : null}
                  </figure>
                </Reveal>
                <Reveal className={cn("lg:col-span-5", reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
                  <p className="font-display text-5xl italic leading-none text-gold/80 lining-nums">{topic.number}</p>
                  <h3 className="mt-4 font-display text-[clamp(1.9rem,1.5rem+1.4vw,2.75rem)] leading-[1.1] text-ivory">{topic.title}</h3>
                  <div className="mt-5 h-px w-14 bg-gold/70" aria-hidden />
                  <div className="mt-5 space-y-4 text-[15px] leading-[1.85] text-muted-on-dark">
                    {topic.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>
                  <SourceLinks sources={topic.sources} onDark />
                </Reveal>
              </article>
            );
          })}
        </div>

        <ul className="mt-20 grid gap-px bg-gold/25 md:mt-28 lg:grid-cols-3">
          {essayTopics.map((topic) => (
            <li key={topic.id} id={`weaving-${topic.id}`} className="flex flex-col bg-emerald">
              {topic.image ? (
                <figure>
                  <div className="image-zoom relative aspect-[4/3] overflow-hidden bg-forest">
                    <Image src={topic.image.src} alt={topic.image.alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 33vw" />
                  </div>
                  <figcaption className="sr-only">Illustrative image</figcaption>
                </figure>
              ) : null}
              <div className="flex flex-1 flex-col px-6 py-8 md:px-8 md:py-10">
                <p className="font-display text-4xl italic leading-none text-gold/80 lining-nums">{topic.number}</p>
                <h3 className="mt-4 font-display text-3xl leading-tight text-ivory">{topic.title}</h3>
                <div className="mt-4 space-y-3 text-sm leading-[1.85] text-muted-on-dark">
                  {topic.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-auto">
                  <SourceLinks sources={topic.sources} onDark />
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[11px] text-muted-on-dark">Photographs in this section are illustrative editorial imagery.</p>
      </div>
    </section>
  );
}

export function AtlasGallery() {
  return (
    <section id="atlas-gallery" aria-labelledby="atlas-gallery-title" className="scroll-mt-28 bg-ivory section-y">
      <div className="container-luxury">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end md:mb-16">
          <div className="lg:col-span-7">
            <p className="section-number">From the archive</p>
            <h2 id="atlas-gallery-title" className="mt-5 font-display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08] text-emerald">
              Motifs, borders &amp; textures
            </h2>
          </div>
          <p className="text-[15px] leading-[1.85] text-espresso/80 lg:col-span-4 lg:col-start-9">{atlasGalleryNote}</p>
        </Reveal>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>figure]:mb-5">
          {atlasGallery.map((item) => (
            <figure key={item.src} className="break-inside-avoid">
              <div
                className={cn(
                  "image-zoom relative overflow-hidden bg-beige",
                  item.orientation === "portrait" ? "aspect-[4/5]" : "aspect-[4/3]",
                )}
              >
                <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              </div>
              <figcaption className="border-b border-gold/25 py-3">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[10.5px] tracking-[0.18em] uppercase text-gold">{item.category}</span>
                  <span className="text-[9.5px] tracking-[0.14em] uppercase text-muted">
                    {item.kind === "collection" ? "From the ACHRAA collection" : "Illustrative image"}
                  </span>
                </span>
                <span className="mt-1.5 block font-display text-lg italic leading-snug text-espresso/85">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
