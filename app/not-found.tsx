import { SiteShell } from "@/components/layout/SiteShell";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="container-narrow flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase text-gold">404</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">Page not found</h1>
        <p className="mt-4 max-w-md text-muted">
          The drape you are looking for may have moved. Explore our latest luxury saree
          collections instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Return Home</Button>
          <Button href="/sarees" variant="secondary">
            Shop Sarees
          </Button>
        </div>
      </div>
    </SiteShell>
  );
}
