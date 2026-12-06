import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: { label: string; href?: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] uppercase",
          dark ? "text-muted-on-dark" : "text-muted",
        )}
      >
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <span className={dark ? "text-champagne" : "text-espresso"}>{item.label}</span>
            )}
            {index < items.length - 1 ? (
              <ChevronRight className="h-3 w-3 opacity-50" aria-hidden />
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
