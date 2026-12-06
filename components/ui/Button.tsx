import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "dark";

const variants: Record<Variant, string> = {
  primary:
    "bg-burgundy text-ivory hover:bg-[#531823] border border-burgundy",
  secondary:
    "bg-transparent text-charcoal border border-charcoal/30 hover:border-charcoal",
  ghost: "bg-transparent text-charcoal hover:text-burgundy",
  light:
    "bg-transparent text-ivory border border-ivory/70 hover:bg-ivory hover:text-charcoal",
  dark: "bg-charcoal text-ivory hover:bg-burgundy border border-charcoal",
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
    "inline-flex items-center justify-center gap-2 px-7 py-3 text-[11px] tracking-[0.22em] uppercase transition-colors duration-300 disabled:opacity-50",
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
