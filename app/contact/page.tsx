"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  mobile: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  message: z.string().min(10, "Please share a few more details"),
});

type FormValues = z.infer<typeof schema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <SiteShell>
      <div className="container-luxury py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl md:text-5xl">Contact Us</h1>
            <p className="mt-4 max-w-md text-muted">
              Speak with our styling concierge for bridal edits, fabric guidance and festive
              wardrobe recommendations.
            </p>
            <div className="mt-8 space-y-3 text-sm">
              <p>
                <span className="text-muted">Email</span>
                <br />
                {SITE.email}
              </p>
              <p>
                <span className="text-muted">Phone</span>
                <br />
                {SITE.phone}
              </p>
              <p>
                <span className="text-muted">Atelier</span>
                <br />
                Mumbai, India
              </p>
            </div>
          </div>

          <form
            className="space-y-4 border border-charcoal/10 bg-beige/20 p-6 md:p-8"
            onSubmit={handleSubmit(() => reset())}
          >
            <input
              placeholder="Name"
              className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
              {...register("name")}
            />
            {errors.name ? <p className="text-xs text-burgundy">{errors.name.message}</p> : null}
            <input
              placeholder="Email"
              className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
              {...register("email")}
            />
            {errors.email ? (
              <p className="text-xs text-burgundy">{errors.email.message}</p>
            ) : null}
            <input
              placeholder="Mobile"
              className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
              {...register("mobile")}
            />
            {errors.mobile ? (
              <p className="text-xs text-burgundy">{errors.mobile.message}</p>
            ) : null}
            <textarea
              placeholder="How can we help?"
              className="min-h-32 w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
              {...register("message")}
            />
            {errors.message ? (
              <p className="text-xs text-burgundy">{errors.message.message}</p>
            ) : null}
            <Button type="submit">Send Message</Button>
            {isSubmitSuccessful ? (
              <p className="text-sm text-gold">Message received. We will respond shortly.</p>
            ) : null}
          </form>
        </div>
      </div>
    </SiteShell>
  );
}
