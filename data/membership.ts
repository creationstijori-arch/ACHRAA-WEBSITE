import type { MembershipProgrammeConfig, MembershipTierId } from "@/types/membership";

/**
 * Central ACHRAA Privilege configuration.
 * All UI pricing and benefits must read from this source — do not hardcode elsewhere.
 */
export const privilegeProgramme: MembershipProgrammeConfig = {
  name: "ACHRAA PRIVILEGE",
  tagline: "An enduring relationship with the art of elegance.",
  introduction:
    "Discover a world of thoughtful privileges, exclusive rewards and exceptional experiences, created for those who appreciate the art of Indian heritage.",
  route: "/privilege",
  minimumEligiblePurchaseINR: 5000,
  tiers: [
    {
      id: "member",
      name: "Member",
      tagline: "A refined introduction to ACHRAA Privilege.",
      monthlyPriceINR: 500,
      discountPercent: 5,
      minEligiblePurchaseINR: 5000,
      pointsPerBlock: 100,
      purchaseBlockINR: 5000,
      redemptionValuePer100PointsINR: 50,
      delivery: "Quick delivery",
      freeDeliveryEligible: false,
      theme: "rose",
      joinLabel: "Join Member",
      benefits: [
        "5% discount on eligible purchases of ₹5,000 or more",
        "Quick delivery",
        "100 reward points per complete ₹5,000 of eligible purchases",
        "100 points = ₹50",
        "Redeem points for future discounts",
        "Points may contribute towards eligible membership upgrades",
      ],
    },
    {
      id: "insider",
      name: "Insider",
      tagline: "Deeper access to heritage rewards.",
      monthlyPriceINR: 1000,
      discountPercent: 15,
      minEligiblePurchaseINR: 5000,
      pointsPerBlock: 100,
      purchaseBlockINR: 5000,
      redemptionValuePer100PointsINR: 50,
      delivery: "Quick delivery",
      freeDeliveryEligible: false,
      theme: "emerald",
      joinLabel: "Join Insider",
      loyaltyReward:
        "Complimentary VIP fourth month after three consecutive qualifying paid Insider renewals and successful fourth-month renewal.",
      benefits: [
        "15% discount on eligible purchases of ₹5,000 or more",
        "Quick delivery",
        "100 reward points per complete ₹5,000 of eligible purchases",
        "100 points = ₹50",
        "Redeem points for future discounts",
        "Points may contribute towards eligible membership upgrades",
        "Complimentary VIP fourth month after three consecutive qualifying paid Insider renewals and successful fourth-month renewal",
      ],
    },
    {
      id: "vip",
      name: "VIP",
      tagline: "The fullest expression of ACHRAA Privilege.",
      monthlyPriceINR: 2000,
      discountPercent: 30,
      minEligiblePurchaseINR: 5000,
      pointsPerBlock: 100,
      purchaseBlockINR: 5000,
      redemptionValuePer100PointsINR: 60,
      delivery: "Priority quick delivery",
      freeDeliveryEligible: true,
      theme: "burgundy",
      joinLabel: "Join VIP",
      loyaltyReward:
        "Complimentary fourth VIP month after three consecutive successful paid VIP renewals.",
      benefits: [
        "30% discount on eligible purchases of ₹5,000 or more, subject to configured discount limits",
        "Priority quick delivery",
        "Free delivery on eligible orders",
        "100 reward points per complete ₹5,000 of eligible purchases",
        "100 points = ₹60",
        "Redeem points for future discounts",
        "Points may contribute towards eligible membership upgrades",
        "Complimentary fourth month after three consecutive successful paid VIP renewals",
      ],
    },
  ],
  faqs: [
    {
      question: "How do membership discounts work?",
      answer:
        "Membership discounts apply to eligible merchandise after promotional discounts, once the qualifying subtotal meets ₹5,000. Caps, exclusions and margin protection may limit the final discount.",
    },
    {
      question: "When are reward points credited?",
      answer:
        "Points are credited only after payment confirmation, successful delivery and completion of the configured return period — never immediately at checkout.",
    },
    {
      question: "Do complimentary months count toward loyalty rewards?",
      answer:
        "No. Only consecutive successful paid renewals count. Complimentary months and failed or cancelled payments are excluded.",
    },
    {
      question: "Can I cancel anytime?",
      answer:
        "Yes. Cancellation stops future renewals. Existing paid access continues until the end of the current billing period.",
    },
  ],
};

export const privilegeFooterLinks = [
  { label: "Discover Privilege", href: "/privilege" },
  { label: "Member", href: "/privilege#member" },
  { label: "Insider", href: "/privilege#insider" },
  { label: "VIP", href: "/privilege#vip" },
  { label: "Membership Benefits", href: "/privilege#benefits" },
  { label: "Reward Wallet", href: "/privilege#wallet" },
  { label: "Membership FAQ", href: "/privilege#faq" },
] as const;

export function getMembershipTiers() {
  return privilegeProgramme.tiers;
}

export function getMembershipTierById(id: MembershipTierId) {
  return privilegeProgramme.tiers.find((tier) => tier.id === id);
}
