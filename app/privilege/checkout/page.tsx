"use client";

import { Suspense, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { getMembershipTierById, privilegeProgramme } from "@/data/membership";
import { useFormatPrice } from "@/hooks/useFormatPrice";
import { useActiveRegion } from "@/store/region-store";
import { syncMembershipToServer } from "@/lib/bulk/sync-membership-client";
import { useAuthStore } from "@/store/auth-store";
import { useMembershipStore } from "@/store/membership-store";
import type { MembershipTierId } from "@/types/membership";

function CheckoutContent() {
  const params = useSearchParams();
  const router = useRouter();
  const planParam = (params.get("plan") || "member") as MembershipTierId;
  const tier = useMemo(() => getMembershipTierById(planParam) ?? privilegeProgramme.tiers[0], [planParam]);
  const { formatPrice, isIndicative, rateLabel } = useFormatPrice();
  const region = useActiveRegion();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const email = useAuthStore((s) => s.email);
  const activate = useMembershipStore((s) => s.activatePrototypeMembership);
  const selectPlan = useMembershipStore((s) => s.selectPlan);

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <h1 className="type-title text-emerald">Sign in required</h1>
        <p className="mt-4 text-sm text-muted">
          Please sign in to continue with {tier.name} membership checkout.
        </p>
        <Button
          href={`/account?next=${encodeURIComponent(`/privilege/checkout?plan=${tier.id}`)}&plan=${tier.id}`}
          className="mt-8"
        >
          Go to Account
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="type-title text-emerald">Membership Checkout</h1>
      <p className="mt-3 text-sm text-muted">
        Prototype checkout for {tier.name}. No real payment is processed and membership is not
        activated through a verified payment gateway.
      </p>

      <div className="mt-8 border border-gold/30 bg-rose-gold/35 p-6">
        <p className="text-[11px] tracking-[0.2em] uppercase text-gold">{tier.name}</p>
        <p className="mt-3 text-[1.75rem] font-normal tabular-nums tracking-[0.01em] md:text-[2rem] text-espresso">
          {formatPrice(tier.monthlyPriceINR)}
          <span className="ml-2 text-sm tracking-[0.12em] uppercase text-muted">/ month</span>
        </p>
        <p className="mt-2 text-sm text-muted">
          {region.flag} {region.name} · {region.currency}
        </p>
        {isIndicative ? <p className="mt-2 text-xs text-burgundy">{rateLabel}</p> : null}
        <p className="mt-4 text-sm text-muted">Signed in as {email}</p>
      </div>

      <div className="mt-6 border border-burgundy/30 bg-burgundy/5 p-4 text-sm text-burgundy">
        Prototype mode: selecting continue simulates a local membership record only. Connect a
        verified payment provider and webhook before treating any subscription as paid.
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button
          type="button"
          onClick={() => {
            selectPlan(tier.id);
            activate(tier.id);
            void syncMembershipToServer({
              email,
              status: "active",
              tier: tier.id,
            });
            router.push("/account");
          }}
        >
          Continue Prototype Join
        </Button>
        <Button href="/privilege" variant="secondary">
          Back to Privilege
        </Button>
      </div>
      <p className="mt-4 text-xs text-muted">
        Prefer to review benefits first?{" "}
        <Link href="/privilege" className="text-emerald underline-offset-2 hover:underline">
          Return to ACHRAA Privilege
        </Link>
        .
      </p>
    </div>
  );
}

export default function PrivilegeCheckoutPage() {
  return (
    <SiteShell>
      <div className="container-narrow py-10 md:py-14">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privilege", href: "/privilege" },
            { label: "Checkout" },
          ]}
        />
        <Suspense fallback={<p className="text-sm text-muted">Loading checkout…</p>}>
          <CheckoutContent />
        </Suspense>
      </div>
    </SiteShell>
  );
}
