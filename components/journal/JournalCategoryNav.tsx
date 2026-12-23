import Link from "next/link";
import { journalCategories, type JournalCategorySlug } from "@/data/journal";
import { cn } from "@/lib/utils";

export function JournalCategoryNav({ current }: { current?: JournalCategorySlug }) {
  const items = [
    { href: "/journal", label: "All Stories", active: !current },
    ...journalCategories.map((category) => ({
      href: `/journal/category/${category.slug}`,
      label: category.name,
      active: category.slug === current,
    })),
  ];

  return (
    <nav aria-label="Journal categories" className="border-y border-gold/25">
      <ul className="container-luxury scrollbar-hide flex gap-7 overflow-x-auto lg:justify-center lg:gap-10">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "flex min-h-14 items-center border-b py-4 text-[11px] tracking-[0.16em] uppercase transition-colors duration-300",
                item.active ? "border-gold text-emerald" : "border-transparent text-muted hover:text-emerald",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
