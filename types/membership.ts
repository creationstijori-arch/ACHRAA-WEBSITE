export type MembershipTierId = "member" | "insider" | "vip";

export type MembershipStatus = "none" | "active" | "cancelled" | "past_due" | "complimentary";

export interface MembershipTierConfig {
  id: MembershipTierId;
  name: string;
  tagline: string;
  monthlyPriceINR: number;
  discountPercent: number;
  minEligiblePurchaseINR: number;
  pointsPerBlock: number;
  purchaseBlockINR: number;
  /** Monetary value in INR for every 100 points */
  redemptionValuePer100PointsINR: number;
  delivery: string;
  freeDeliveryEligible: boolean;
  loyaltyReward?: string;
  theme: "rose" | "emerald" | "burgundy";
  joinLabel: string;
  benefits: string[];
}

export interface MembershipProgrammeConfig {
  name: string;
  tagline: string;
  introduction: string;
  route: string;
  minimumEligiblePurchaseINR: number;
  tiers: MembershipTierConfig[];
  faqs: { question: string; answer: string }[];
}
