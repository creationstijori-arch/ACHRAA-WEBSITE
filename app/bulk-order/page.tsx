"use client";

import Image from "next/image";
import Link from "next/link";
import { BulkEnquiryForm } from "@/components/bulk/BulkEnquiryForm";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { bulkBenefits, bulkHowItWorks } from "@/data/bulk-order";
import { campaignImages } from "@/data/image-assets";

const gallery = [
  { src: campaignImages.heritageBanarasi, alt: "Banarasi silk saree" },
  { src: campaignImages.heritageBengal, alt: "Bengali handloom saree" },
  { src: campaignImages.heritageKanjivaram, alt: "Kanjivaram silk saree" },
  { src: "/images/campaign/craft-loom-v2.jpg", alt: "Traditional weaving craftsmanship" },
];

export default function BulkOrderPage() {
  return (
    <SiteShell>
      <section className="relative min-h-[78vh] overflow-hidden bg-espresso text-champagne">
        <Image
          src={campaignImages.signature}
          alt="ACHRAA bulk order atelier"
          fill
          priority
          className="object-cover opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/75 to-espresso/35" />
        <div className="container-luxury relative z-10 flex min-h-[78vh] flex-col justify-end pb-16 pt-28 md:pb-24">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Bulk Order" },
            ]}
          />
          <p className="mt-8 text-[11px] tracking-[0.32em] uppercase text-gold">Atelier Sourcing</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-[0.04em] md:text-7xl">
            Exclusive Bulk Orders
          </h1>
          <p className="mt-5 max-w-xl font-display text-2xl italic text-gold/90">
            A curated gateway to India&apos;s finest handloom traditions.
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-champagne/80 md:text-base">
            Discover exceptional Indian handloom sarees through personalized bulk sourcing, curated
            collections and dedicated assistance.
          </p>
          <div className="mt-10">
            <Button href="#bulk-enquiry-form" variant="gold">
              Request a Bulk Order
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-gold/20 bg-ivory py-16 md:py-24">
        <div className="container-luxury">
          <p className="section-number">How It Works</p>
          <h2 className="mt-3 font-display text-4xl text-emerald md:text-5xl">
            Three steps to a tailored quotation
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {bulkHowItWorks.map((step) => (
              <article
                key={step.step}
                className="border border-gold/30 bg-rose-gold/20 px-6 py-8 transition hover:border-gold"
              >
                <p className="font-display text-4xl text-gold">{step.step}</p>
                <h3 className="mt-5 font-display text-2xl text-espresso">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-beige/40 py-10 md:py-14">
        <div className="container-luxury grid gap-3 md:grid-cols-4">
          {gallery.map((image) => (
            <div key={image.src} className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-700 hover:scale-[1.03]"
                sizes="(max-width:768px) 100vw, 25vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="container-luxury max-w-4xl">
          <p className="section-number">Bulk Enquiry</p>
          <h2 className="mt-3 font-display text-4xl text-emerald md:text-5xl">
            Tell us what you need
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Bulk orders are quotation-led. Submit your requirements and our atelier team will
            respond with availability, pricing and delivery guidance — no automatic checkout.
          </p>
          <div className="mt-10">
            <BulkEnquiryForm />
          </div>
        </div>
      </section>

      <section className="border-y border-gold/20 bg-espresso py-16 text-champagne md:py-24">
        <div className="container-luxury">
          <p className="text-[11px] tracking-[0.28em] uppercase text-gold">Why Order In Bulk</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Why order in bulk with ACHRAA?</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {bulkBenefits.map((benefit) => (
              <article key={benefit.title} className="border border-gold/25 px-5 py-7">
                <h3 className="font-display text-2xl text-champagne">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-champagne/70">{benefit.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-rose-gold/35 py-16 md:py-20">
        <div className="container-luxury grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-number">Privilege</p>
            <h2 className="mt-3 font-display text-4xl text-emerald md:text-5xl">
              A more exclusive way to source.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
              Join ACHRAA and unlock exclusive access to smaller-quantity bulk ordering and
              membership privileges.
            </p>
            <Button href="/privilege" className="mt-8">
              Explore Membership
            </Button>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden border border-gold/30">
            <Image
              src={campaignImages.heritageJamdani}
              alt="ACHRAA membership privilege"
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-12 text-center">
        <p className="text-sm text-muted">
          Already submitted an enquiry?{" "}
          <Link href="/account/bulk" className="text-gold underline-offset-4 hover:underline">
            Track My Bulk Enquiries
          </Link>
          {" · "}
          <Link href="/admin/bulk-orders" className="text-gold underline-offset-4 hover:underline">
            Atelier Admin
          </Link>
        </p>
      </section>
    </SiteShell>
  );
}
