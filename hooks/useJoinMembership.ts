"use client";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { useMembershipStore } from "@/store/membership-store";
import type { MembershipTierId } from "@/types/membership";

export function useJoinMembership() {
  const router = useRouter();
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const selectPlan = useMembershipStore((s) => s.selectPlan);
  const setPendingJoin = useMembershipStore((s) => s.setPendingJoin);

  const join = (tier: MembershipTierId) => {
    selectPlan(tier);
    const checkoutHref = `/privilege/checkout?plan=${tier}`;
    if (!isLoggedIn) {
      setPendingJoin(checkoutHref);
      router.push(`/account?next=${encodeURIComponent(checkoutHref)}&plan=${tier}`);
      return;
    }
    setPendingJoin(null);
    router.push(checkoutHref);
  };

  return { join };
}
