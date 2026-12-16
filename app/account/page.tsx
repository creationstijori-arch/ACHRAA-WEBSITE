"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { getMembershipTierById, privilegeProgramme } from "@/data/membership";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useAuthStore } from "@/store/auth-store";
import { useMembershipStore } from "@/store/membership-store";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Minimum 6 characters"),
  name: z.string().optional(),
});

type LoginValues = z.infer<typeof loginSchema>;

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextHref = searchParams.get("next");
  const planParam = searchParams.get("plan");

  const [mode, setMode] = useState<"login" | "register">("login");
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const email = useAuthStore((s) => s.email);
  const name = useAuthStore((s) => s.name);
  const login = useAuthStore((s) => s.login);
  const logout = useAuthStore((s) => s.logout);

  const membership = useMembershipStore();
  const selectPlan = useMembershipStore((s) => s.selectPlan);
  const setPendingJoin = useMembershipStore((s) => s.setPendingJoin);
  const { formatPrice } = useFormatPrice();

  const activeTier = membership.tier ? getMembershipTierById(membership.tier) : null;
  const pointsValueINR =
    activeTier && membership.availablePoints > 0
      ? (membership.availablePoints / 100) * activeTier.redemptionValuePer100PointsINR
      : 0;

  useEffect(() => {
    if (planParam === "member" || planParam === "insider" || planParam === "vip") {
      selectPlan(planParam);
    }
    if (nextHref) setPendingJoin(nextHref);
  }, [planParam, nextHref, selectPlan, setPendingJoin]);

  useEffect(() => {
    if (!isLoggedIn || !nextHref) return;
    if (!nextHref.startsWith("/")) return;
    setPendingJoin(null);
    router.replace(nextHref);
  }, [isLoggedIn, nextHref, router, setPendingJoin]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  if (isLoggedIn) {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="font-display text-4xl text-emerald">Your Account</h1>
        <p className="mt-3 text-sm text-muted">
          Signed in as {name} · {email}
        </p>

        <section className="mt-10 border border-gold/30 bg-ivory p-6 md:p-8">
          <p className="section-number">Bulk Orders</p>
          <h2 className="mt-3 font-display text-3xl text-espresso">My Bulk Enquiries</h2>
          <p className="mt-3 text-sm text-muted">
            Track quotations, approve details and follow confirmed bulk orders.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/account/bulk">View Enquiries</Button>
            <Button href="/bulk-order" variant="secondary">
              New Bulk Enquiry
            </Button>
          </div>
        </section>

        <section className="mt-10 border border-gold/30 bg-rose-gold/35 p-6 md:p-8">
          <p className="section-number">ACHRAA Privilege</p>
          {activeTier && membership.status === "active" ? (
            <>
              <h2 className="mt-3 font-display text-3xl text-espresso">{activeTier.name} Membership</h2>
              <p className="mt-2 text-sm text-muted">Status: Active</p>
              <p className="mt-1 text-sm text-muted">
                Monthly price {formatPrice(activeTier.monthlyPriceINR)}
              </p>
              {membership.nextRenewalDate ? (
                <p className="mt-1 text-sm text-muted">Next renewal: {membership.nextRenewalDate}</p>
              ) : null}
              <p className="mt-4 text-sm text-espresso">
                Reward points: {membership.availablePoints} · Approx. value{" "}
                {formatPrice(pointsValueINR)}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-muted">
                {activeTier.benefits.slice(0, 4).map((benefit) => (
                  <li key={benefit}>• {benefit}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/privilege" variant="secondary">
                  Upgrade Membership
                </Button>
                <Button href="/privilege#wallet" variant="ghost">
                  Reward Wallet
                </Button>
                <Button href="/privilege" variant="ghost">
                  Manage Membership
                </Button>
              </div>
              {membership.history.length > 0 ? (
                <div className="mt-8 border-t border-gold/25 pt-6">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-gold">
                    Membership History
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    {membership.history.map((item) => (
                      <li key={item.id}>
                        {item.date} — {item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </>
          ) : (
            <>
              <h2 className="mt-3 font-display text-3xl text-espresso">Discover ACHRAA Privilege</h2>
              <p className="mt-3 text-sm text-muted">
                Unlock exclusive benefits and rewards with our three membership tiers.
              </p>
              <Button href={privilegeProgramme.route} className="mt-6">
                Explore Membership
              </Button>
            </>
          )}
        </section>

        <Button type="button" variant="secondary" className="mt-8" onClick={() => logout()}>
          Sign Out
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-display text-4xl">
        {mode === "login" ? "Welcome back" : "Create account"}
      </h1>
      <p className="mt-3 text-sm text-muted">
        Prototype account access for membership journeys. Production authentication will connect
        later.
      </p>
      {planParam ? (
        <p className="mt-3 text-sm text-gold">
          Selected plan: {planParam.toUpperCase()} — you will return to membership checkout after
          signing in.
        </p>
      ) : null}

      <div className="mt-6 flex gap-4 text-[11px] tracking-[0.18em] uppercase">
        <button
          type="button"
          className={mode === "login" ? "text-emerald" : "text-muted"}
          onClick={() => {
            setMode("login");
            reset();
          }}
        >
          Login
        </button>
        <button
          type="button"
          className={mode === "register" ? "text-emerald" : "text-muted"}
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
        onSubmit={handleSubmit((values) => {
          login(values.email, values.name);
          const destination =
            nextHref ||
            membership.pendingJoinHref ||
            (membership.selectedPlan
              ? `/privilege/checkout?plan=${membership.selectedPlan}`
              : null);
          setPendingJoin(null);
          router.push(destination || "/account");
        })}
      >
        {mode === "register" ? (
          <input
            placeholder="Full name"
            className="w-full border border-charcoal/15 bg-transparent px-3 py-3 text-sm outline-none"
            {...register("name")}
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
            <p className="mt-1 text-xs text-emerald">{errors.email.message}</p>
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
            <p className="mt-1 text-xs text-emerald">{errors.password.message}</p>
          ) : null}
        </div>
        <Button type="submit" className="w-full">
          {mode === "login" ? "Sign In" : "Create Account"}
        </Button>
      </form>

      <div className="mt-10 border border-gold/25 bg-rose-gold/30 p-5 text-center">
        <p className="font-display text-2xl text-espresso">Discover ACHRAA Privilege</p>
        <p className="mt-2 text-sm text-muted">
          Unlock exclusive benefits and rewards with our three membership tiers.
        </p>
        <Button href="/privilege" variant="secondary" className="mt-4">
          Explore Membership
        </Button>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-16">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account" }]} />
        <Suspense fallback={<p className="text-sm text-muted">Loading account…</p>}>
          <AccountContent />
        </Suspense>
      </div>
    </SiteShell>
  );
}
