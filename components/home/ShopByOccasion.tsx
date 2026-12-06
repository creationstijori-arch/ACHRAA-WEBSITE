import Image from "next/image";
import Link from "next/link";
import { occasions } from "@/data/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ShopByOccasion() {
  return (
    <section className="bg-charcoal py-20 text-ivory md:py-28">
      <div className="container-luxury">
        <SectionHeading
          light
          eyebrow="Shop by Occasion"
          title="Dress for Every Celebration"
          subtitle="From Indian weddings to festive evenings and everyday elegance—find the saree that belongs to the moment."
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {occasions.map((occasion, index) => (
            <Reveal key={occasion.slug} delay={index * 0.04}>
              <Link href={occasion.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden image-zoom">
                  <Image
                    src={occasion.image}
                    alt={occasion.name}
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/35 transition group-hover:bg-charcoal/20" />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                    <h3 className="font-display text-2xl md:text-3xl">{occasion.name}</h3>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
