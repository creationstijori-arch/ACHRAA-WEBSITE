"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MembershipStatus, MembershipTierId } from "@/types/membership";

interface MembershipState {
  selectedPlan: MembershipTierId | null;
  /** Return path after login when joining a plan */
  pendingJoinHref: string | null;
  tier: MembershipTierId | null;
  status: MembershipStatus;
  consecutivePaidRenewals: number;
  nextRenewalDate: string | null;
  availablePoints: number;
  pointsEarned: number;
  pointsRedeemed: number;
  history: { id: string; label: string; date: string; amountINR?: number }[];
  selectPlan: (tier: MembershipTierId) => void;
  setPendingJoin: (href: string | null) => void;
  /** Prototype activation after simulated checkout — not a verified payment */
  activatePrototypeMembership: (tier: MembershipTierId) => void;
  clearMembership: () => void;
}

export const useMembershipStore = create<MembershipState>()(
  persist(
    (set) => ({
      selectedPlan: null,
      pendingJoinHref: null,
      tier: null,
      status: "none",
      consecutivePaidRenewals: 0,
      nextRenewalDate: null,
      availablePoints: 0,
      pointsEarned: 0,
      pointsRedeemed: 0,
      history: [],
      selectPlan: (tier) => set({ selectedPlan: tier }),
      setPendingJoin: (href) => set({ pendingJoinHref: href }),
      activatePrototypeMembership: (tier) => {
        const next = new Date();
        next.setMonth(next.getMonth() + 1);
        set((state) => ({
          tier,
          status: "active",
          selectedPlan: tier,
          consecutivePaidRenewals: 1,
          nextRenewalDate: next.toISOString().slice(0, 10),
          history: [
            {
              id: `proto-${Date.now()}`,
              label: `Prototype ${tier.toUpperCase()} activation (payment not verified)`,
              date: new Date().toISOString().slice(0, 10),
            },
            ...state.history,
          ].slice(0, 12),
        }));
      },
      clearMembership: () =>
        set({
          tier: null,
          status: "none",
          consecutivePaidRenewals: 0,
          nextRenewalDate: null,
          selectedPlan: null,
        }),
    }),
    {
      name: "achraa-membership",
      partialize: (state) => ({
        selectedPlan: state.selectedPlan,
        pendingJoinHref: state.pendingJoinHref,
        tier: state.tier,
        status: state.status,
        consecutivePaidRenewals: state.consecutivePaidRenewals,
        nextRenewalDate: state.nextRenewalDate,
        availablePoints: state.availablePoints,
        pointsEarned: state.pointsEarned,
        pointsRedeemed: state.pointsRedeemed,
        history: state.history,
      }),
    },
  ),
);
