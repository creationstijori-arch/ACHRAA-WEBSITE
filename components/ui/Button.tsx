import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "dark" | "gold";

const variants: Record<Variant, string> = {
  primary:
    "bg-emerald text-ivory hover:bg-forest border border-emerald",
  secondary:
    "bg-transparent text-espresso border border-espresso/25 hover:border-gold hover:text-gold",
  ghost: "bg-transparent text-espresso hover:text-gold",
  light:
    "bg-transparent text-ivory border border-ivory/65 hover:bg-ivory hover:text-espresso",
  dark: "bg-espresso text-ivory hover:bg-warm-charcoal border border-espresso",
  gold: "bg-transparent text-champagne border border-gold/70 hover:bg-gold hover:text-espresso",
};

type ButtonProps = {
  variant?: Variant;
  href?: string;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  variant = "primary",
  href,
  className,
  children,
  onClick,
  type = "button",
  disabled,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 px-7 py-3 text-[11px] font-medium leading-none tracking-[0.24em] uppercase transition-[color,background-color,border-color] duration-[250ms] ease-out disabled:opacity-50",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
