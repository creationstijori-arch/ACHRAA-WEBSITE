import Image from "next/image";
import { brandHighlights, testimonials } from "@/data/campaigns";
import { products } from "@/data/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function CustomerExperience() {
  const gallery = products.slice(0, 6).map((p) => p.images[0]);

  return (
    <section className="bg-beige/35 py-20 md:py-28">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Client Stories"
          title="Loved Across India"
          subtitle="From Mumbai receptions to Chennai weddings—ACHRAA clients share the craftsmanship they felt in every drape."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <blockquote className="h-full border border-charcoal/10 bg-ivory p-8">
                <p className="font-display text-2xl leading-snug text-charcoal">
                  “{item.quote}”
                </p>
                <footer className="mt-6 text-sm text-muted">
                  <span className="text-charcoal">{item.name}</span> · {item.location}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brandHighlights.map((item) => (
            <div key={item.title} className="border border-charcoal/10 bg-ivory p-6">
              <h3 className="font-display text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="mb-6 text-center text-[11px] tracking-[0.28em] uppercase text-gold">
            <a
              href="https://www.instagram.com/achraa.pvt.ltd/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-maroon transition-colors"
            >
              Instagram Atelier
            </a>
          </p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-6">
            {gallery.map((src, index) => (
              <div key={src} className="relative aspect-square overflow-hidden image-zoom">
                <Image
                  src={src}
                  alt={`ACHRAA fashion gallery image ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 50vw, 16vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
