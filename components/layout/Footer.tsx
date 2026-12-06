"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { footerLinks } from "@/data/navigation";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

type FormValues = z.infer<typeof schema>;

export function Footer() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <footer className="mt-auto border-t border-charcoal/10 bg-charcoal text-ivory">
      <div className="container-luxury grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl tracking-[0.22em]">ACHRAA</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
            Luxury Indian sarees for the modern woman—Banarasi heritage, bridal silks and
            contemporary drapes curated with editorial craftsmanship.
          </p>
          <form
            className="mt-8"
            onSubmit={handleSubmit(() => {
              reset();
            })}
          >
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold">
              Newsletter
            </p>
            <div className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full border border-ivory/20 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-ivory/40"
                {...register("email")}
              />
              <Button type="submit" variant="light" className="shrink-0 px-4">
                Join
              </Button>
            </div>
            {errors.email ? (
              <p className="mt-2 text-xs text-gold">{errors.email.message}</p>
            ) : null}
            {isSubmitSuccessful ? (
              <p className="mt-2 text-xs text-gold">Welcome to the world of ACHRAA.</p>
            ) : null}
          </form>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold">Shop</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            {footerLinks.shop.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold">About</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            {footerLinks.about.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold">Help</p>
          <ul className="mt-4 space-y-3 text-sm text-ivory/75">
            {footerLinks.help.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center gap-4">
            <a href="https://www.instagram.com/achraa.pvt.ltd/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://pinterest.com" aria-label="Pinterest" className="hover:text-gold">
              <span className="text-sm tracking-[0.14em]">Pin</span>
            </a>
            <a href="https://facebook.com" aria-label="Facebook" className="hover:text-gold">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v7h3v-7h2.6l.4-3H14V9z" />
              </svg>
            </a>
          </div>
          <p className="mt-6 text-xs text-ivory/50">India / INR</p>
        </div>
      </div>
      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/45">
        © {new Date().getFullYear()} ACHRAA. Crafted for Indian elegance.
      </div>
    </footer>
  );
}
