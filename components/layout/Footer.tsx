"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { footerLinks } from "@/data/navigation";
import { ComingSoonBadge } from "@/components/ui/ComingSoonBadge";
import { isComingSoon } from "@/lib/availability";
import { privilegeFooterLinks } from "@/data/membership";
import { Button } from "@/components/ui/Button";
import { FooterSignature } from "@/components/layout/FooterSignature";
import { useActiveRegion } from "@/store/region-store";
import { useUiStore } from "@/store/ui-store";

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
  const region = useActiveRegion();
  const openSelector = useUiStore((s) => s.openRegionSelector);

  return (
    <footer className="relative mt-auto overflow-hidden bg-emerald text-ivory">
      <div className="jaali-pattern absolute inset-0 opacity-20" aria-hidden />
      <div className="container-luxury relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div className="sm:col-span-2 xl:col-span-1">
          <p className="font-display text-3xl tracking-[0.28em] text-champagne">ACHRAA</p>
          <div className="ornament-rule mt-4 justify-start">
            <span className="ornament-diamond" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-on-dark">
            An Indian luxury fashion house presenting textile heritage through royal architecture,
            cinematic storytelling and timeless elegance.
          </p>
          <form className="mt-8" onSubmit={handleSubmit(() => reset())}>
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold">Newsletter</p>
            <div className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full border border-gold/30 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-ivory/35"
                {...register("email")}
              />
              <Button type="submit" variant="gold" className="shrink-0 px-4">
                Join
              </Button>
            </div>
            {errors.email ? (
              <p className="mt-2 text-xs text-champagne">{errors.email.message}</p>
            ) : null}
            {isSubmitSuccessful ? (
              <p className="mt-2 text-xs text-champagne">Welcome to ACHRAA.</p>
            ) : null}
          </form>
        </div>

        {(
          [
            ["Shop", footerLinks.shop],
            ["About", footerLinks.about],
            ["Help", footerLinks.help],
          ] as const
        ).map(([title, links]) => (
          <div key={title}>
            <p className="text-[11px] tracking-[0.2em] uppercase text-gold">{title}</p>
            <ul className="mt-4 space-y-3 text-sm text-muted-on-dark">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-flex items-center gap-2 hover:text-champagne">
                    {link.label}
                    {isComingSoon(link.href) ? <ComingSoonBadge /> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold">ACHRAA Privilege</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-on-dark">
            {privilegeFooterLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-champagne">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold">International Shopping</p>
          <ul className="mt-4 space-y-3 text-sm text-muted-on-dark">
            <li>
              Current Region: {region.flag} {region.name}
            </li>
            <li>Currency: {region.currency}</li>
            <li>
              <button type="button" onClick={openSelector} className="hover:text-champagne">
                Change Region
              </button>
            </li>
            <li>
              <Link href="/international-shopping" className="hover:text-champagne">
                International Shipping
              </Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-champagne">
                Delivery Information
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-gold/20 py-5 text-center text-xs text-muted-on-dark">
        © {new Date().getFullYear()} ACHRAA. {region.name} / {region.currency}
      </div>
      <FooterSignature />
    </footer>
  );
}
