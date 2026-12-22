import Image from "next/image";
import { craftsmanshipStories } from "@/data/campaigns";
import { Reveal } from "@/components/ui/Reveal";

export function Craftsmanship() {
  return (
    <section className="bg-ivory section-y [background-image:linear-gradient(180deg,var(--ivory)_0%,var(--rose-gold)_100%)]">
      <div className="container-luxury">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="section-number">06 — The Art of Weaving</p>
          <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-espresso md:text-5xl">
            THE LEGACY OF INDIAN CRAFTSMANSHIP
          </h2>
          <div className="ornament-rule mt-6">
            <span className="ornament-diamond" />
          </div>
        </div>

        <div className="space-y-16 md:space-y-24">
          {craftsmanshipStories.map((story, index) => (
            <Reveal key={story.title}>
              <div
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[16/11] overflow-hidden editorial-rounded bg-beige">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-gold">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-espresso md:text-4xl">
                    {story.title}
                  </h3>
                  <div className="ornament-rule mt-5 justify-start">
                    <span className="ornament-diamond" />
                  </div>
                  <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
                    {story.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
