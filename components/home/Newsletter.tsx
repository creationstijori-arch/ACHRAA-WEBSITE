"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
});

type FormValues = z.infer<typeof schema>;

export function Newsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  return (
    <section className="bg-emerald py-20 text-ivory md:py-24">
      <div className="container-narrow text-center">
        <p className="section-number text-champagne">10 — Private List</p>
        <h2 className="mt-4 font-display text-4xl tracking-[0.05em] text-champagne md:text-5xl">
          JOIN OUR WORLD OF ELEGANCE
        </h2>
        <div className="ornament-rule mt-5">
          <span className="ornament-diamond" />
        </div>
        <p className="mx-auto mt-4 max-w-xl text-sm text-muted-on-dark md:text-base">
          Receive early access to bridal drops, festive campaigns and atelier notes on Indian
          silk craftsmanship.
        </p>
        <form
          className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={handleSubmit(() => reset())}
        >
          <input
            type="email"
            placeholder="Email address"
            className="w-full border border-gold/35 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-ivory/45"
            {...register("email")}
          />
          <Button type="submit" variant="gold" className="sm:shrink-0">
            Subscribe
          </Button>
        </form>
        {errors.email ? (
          <p className="mt-3 text-sm text-champagne">{errors.email.message}</p>
        ) : null}
        {isSubmitSuccessful ? (
          <p className="mt-3 text-sm text-champagne">Thank you for joining ACHRAA.</p>
        ) : null}
      </div>
    </section>
  );
}
