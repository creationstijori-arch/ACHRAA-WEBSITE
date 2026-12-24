import { cn } from "@/lib/utils";

export function ComingSoonBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center border border-dashed border-gold/70 px-1.5 py-1 text-[9px] leading-none font-medium tracking-[0.18em] uppercase text-gold",
        className,
      )}
    >
      Coming soon
    </span>
  );
}
