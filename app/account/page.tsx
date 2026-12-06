"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Minimum 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function AccountPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account" }]} />
        <div className="mx-auto max-w-md">
          <h1 className="font-display text-4xl">
            {mode === "login" ? "Welcome back" : "Create account"}
          </h1>
          <p className="mt-3 text-sm text-muted">
            Frontend-only account UI for Phase 1. Authentication will connect later.
          </p>

          <div className="mt-6 flex gap-4 text-[11px] tracking-[0.18em] uppercase">
            <button
              type="button"
              className={mode === "login" ? "text-burgundy" : "text-muted"}
              onClick={() => {
                setMode("login");
                reset();
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === "register" ? "text-burgundy" : "text-muted"}
              onClick={() => {
                setMode("register");
                reset();
              }}
            >
              Register
            </button>
          </div>

          <form
            className="mt-8 space-y-4"
            onSubmit={handleSubmit(() => undefined)}
          >
            {mode === "register" ? (
              <input
                placeholder="Full name"
                className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
              />
            ) : null}
            <div>
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                {...register("email")}
              />
              {errors.email ? (
                <p className="mt-1 text-xs text-burgundy">{errors.email.message}</p>
              ) : null}
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
                {...register("password")}
              />
              {errors.password ? (
                <p className="mt-1 text-xs text-burgundy">{errors.password.message}</p>
              ) : null}
            </div>
            <Button type="submit" className="w-full">
              {mode === "login" ? "Sign In" : "Create Account"}
            </Button>
            {isSubmitSuccessful ? (
              <p className="text-sm text-gold">
                Demo form submitted. Backend auth arrives in a later phase.
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </SiteShell>
  );
}
