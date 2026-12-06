import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
  number,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  number?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" ? "mx-auto max-w-3xl text-center" : "text-left",
        className,
      )}
    >
      {number ? (
        <p className={cn("section-number mb-3", align === "center" && "text-center")}>
          {number}
        </p>
      ) : null}
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-[11px] tracking-[0.28em] uppercase",
            light ? "text-champagne" : "text-gold",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-4xl leading-tight text-balance md:text-5xl lg:text-[3.25rem]",
          light ? "text-ivory" : "text-charcoal",
        )}
      >
        {title}
      </h2>
      <div className={cn("ornament-rule mt-5", align === "left" && "justify-start")}>
        <span className="ornament-diamond" />
      </div>
      {subtitle ? (
        <p
          className={cn(
            "mt-5 text-sm leading-relaxed md:text-base",
            light ? "text-ivory/80" : "text-muted",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
