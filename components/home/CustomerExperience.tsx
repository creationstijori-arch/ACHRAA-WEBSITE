import Image from "next/image";
import { brandHighlights, testimonials } from "@/data/campaigns";
import { products } from "@/data/products";
import { Reveal } from "@/components/ui/Reveal";

export function CustomerExperience() {
  const gallery = products.slice(0, 6).map((p) => p.images[0]);

  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="container-luxury">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="section-number">09 — Atelier Voices</p>
          <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-espresso md:text-5xl">
            Loved Across India
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <blockquote className="h-full border border-gold/30 bg-rose-gold/50 p-8">
                <p className="font-display text-2xl leading-snug text-espresso">
                  “{item.quote}”
                </p>
                <footer className="mt-6 text-sm text-muted">
                  <span className="text-emerald">{item.name}</span> · {item.location}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brandHighlights.map((item) => (
            <div key={item.title} className="border border-gold/20 p-6">
              <h3 className="font-display text-2xl text-espresso">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="mb-6 text-center text-[11px] tracking-[0.28em] uppercase text-gold">
            Editorial Gallery
          </p>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-6">
            {gallery.map((src, index) => (
              <div key={src} className="relative aspect-square overflow-hidden editorial-rounded image-zoom">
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
