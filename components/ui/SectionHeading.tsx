import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" ? "text-center mx-auto max-w-3xl" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-[11px] tracking-[0.28em] uppercase",
            light ? "text-gold" : "text-gold",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-4xl md:text-5xl leading-tight text-balance",
          light ? "text-ivory" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "gold-rule mt-5",
          align === "center" ? "mx-auto" : "",
        )}
      />
      {subtitle ? (
        <p
          className={cn(
            "mt-5 text-sm md:text-base leading-relaxed",
            light ? "text-ivory/80" : "text-muted",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
