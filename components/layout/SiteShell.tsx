import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";

export function SiteShell({
  children,
  transparentHeader = false,
}: {
  children: React.ReactNode;
  transparentHeader?: boolean;
}) {
  return (
    <Providers>
      <Header transparent={transparentHeader} />
      <main className="flex-1">{children}</main>
      <Footer />
    </Providers>
  );
}
