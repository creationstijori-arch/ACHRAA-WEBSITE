import { getRegion } from "@/data/regions";
import type { RegionCode, ShippingEstimate } from "@/types/commerce";

export function formatShippingEstimate(estimate: ShippingEstimate | null | undefined) {
  if (!estimate) return null;
  if (estimate.minBusinessDays <= 0 && estimate.maxBusinessDays <= 0) {
    return estimate.note || null;
  }
  const range =
    estimate.minBusinessDays === estimate.maxBusinessDays
      ? `${estimate.minBusinessDays} business days`
      : `${estimate.minBusinessDays}–${estimate.maxBusinessDays} business days`;
  return estimate.note ? `${range} · ${estimate.note}` : range;
}

export function getShippingQuoteINR(
  regionCode: RegionCode,
  merchandiseSubtotalINR: number,
  options?: { vipFreeDeliveryEligible?: boolean },
) {
  const region = getRegion(regionCode);

  if (!region.shippingSupported) {
    return {
      supported: false as const,
      chargeINR: null,
      freeApplied: false,
      reason: "ACHRAA does not currently ship to this destination.",
      estimate: null,
      customsNotice: region.customsNotice,
    };
  }

  const threshold = region.freeShippingThresholdINR;
  const domesticFree =
    region.domestic && threshold != null && merchandiseSubtotalINR >= threshold;
  const vipInternationalFree =
    Boolean(options?.vipFreeDeliveryEligible) && !region.domestic;

  // VIP free delivery is configured separately and never covers customs/duties.
  const freeApplied = domesticFree || vipInternationalFree;
  const chargeINR = freeApplied ? 0 : (region.shippingChargeINR ?? 0);

  return {
    supported: true as const,
    chargeINR,
    freeApplied,
    reason: freeApplied
      ? region.domestic
        ? `Complimentary domestic shipping on orders above ₹${threshold?.toLocaleString("en-IN")}.`
        : "VIP free international delivery applied to shipping only — customs excluded."
      : null,
    estimate: region.deliveryEstimate,
    customsNotice: region.customsNotice,
    paymentMethods: region.paymentMethods,
    restrictions: region.restrictions ?? [],
  };
}
