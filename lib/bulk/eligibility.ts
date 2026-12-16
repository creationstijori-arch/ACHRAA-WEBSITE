import {
  MEMBER_QUANTITY_TIERS,
  NON_MEMBER_QUANTITY_TIERS,
} from "@/data/bulk-order";
import type { BulkQuantityTier } from "@/types/bulk-order";

/** Member-only tiers require server-verified active membership. */
export function isMemberOnlyQuantity(tier: BulkQuantityTier): boolean {
  return MEMBER_QUANTITY_TIERS.some((item) => item.value === tier && item.memberOnly);
}

export function quantityOptionsForMembership(isActiveMember: boolean) {
  return isActiveMember ? MEMBER_QUANTITY_TIERS : NON_MEMBER_QUANTITY_TIERS;
}

export function isQuantityAllowed(
  tier: BulkQuantityTier,
  isActiveMember: boolean,
): boolean {
  if (!isActiveMember && isMemberOnlyQuantity(tier)) return false;
  const allowed = quantityOptionsForMembership(isActiveMember).map((item) => item.value);
  return allowed.includes(tier);
}
