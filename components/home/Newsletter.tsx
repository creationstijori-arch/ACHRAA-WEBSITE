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
    <section className="bg-burgundy py-20 text-ivory md:py-24">
      <div className="container-narrow text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase text-gold">Private List</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">
          JOIN OUR WORLD OF ELEGANCE
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-ivory/80 md:text-base">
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
            className="w-full border border-ivory/30 bg-transparent px-4 py-3 text-sm outline-none placeholder:text-ivory/50"
            {...register("email")}
          />
          <Button type="submit" variant="light" className="sm:shrink-0">
            Subscribe
          </Button>
        </form>
        {errors.email ? (
          <p className="mt-3 text-sm text-gold">{errors.email.message}</p>
        ) : null}
        {isSubmitSuccessful ? (
          <p className="mt-3 text-sm text-gold">Thank you for joining ACHRAA.</p>
        ) : null}
      </div>
    </section>
  );
}
