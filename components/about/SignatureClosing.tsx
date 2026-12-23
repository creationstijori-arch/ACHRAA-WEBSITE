import { Button } from "@/components/ui/Button";

/** Closing statement shared by the About ACHRAA chapters; its gold thread leads into the footer. */
export function SignatureClosing() {
  return (
    <section aria-labelledby="signature-closing-title" className="relative overflow-hidden bg-ivory">
      <div className="jaali-pattern pointer-events-none absolute inset-0 opacity-[0.05]" aria-hidden />
      <div className="container-narrow relative pt-24 text-center md:pt-36">
        <p className="section-number">The ACHRAA Signature</p>
        <h2
          id="signature-closing-title"
          className="mx-auto mt-7 max-w-5xl font-display text-[clamp(2.4rem,1.5rem+3.3vw,4.75rem)] leading-[1.08] text-emerald"
        >
          <span className="block">Woven through generations.</span>
          <span className="block italic text-espresso/75">Cherished for a lifetime.</span>
        </h2>
        <div className="ornament-rule mt-12" aria-hidden>
          <span className="ornament-diamond" />
        </div>
        <p className="mt-8 pl-[0.42em] font-display text-2xl tracking-[0.42em] text-emerald md:text-3xl">
          ACHRAA
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/sarees">Explore the Sarees</Button>
          <Button href="/collections" variant="secondary">
            View Collections
          </Button>
        </div>
      </div>
      <div className="relative mt-16 flex justify-center md:mt-24" aria-hidden>
        <span className="h-20 w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold md:h-28" />
      </div>
    </section>
  );
}
