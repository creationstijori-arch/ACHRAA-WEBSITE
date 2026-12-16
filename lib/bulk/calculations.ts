import type { BulkQuotationItem } from "@/types/bulk-order";

export function computeQuotationTotals(input: {
  items: BulkQuotationItem[];
  customisationChargesINR: number;
  packagingChargesINR: number;
  shippingChargesINR: number;
  taxINR: number;
}) {
  const subtotalINR = input.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPriceINR,
    0,
  );
  const totalINR =
    subtotalINR +
    input.customisationChargesINR +
    input.packagingChargesINR +
    input.shippingChargesINR +
    input.taxINR;

  return {
    subtotalINR: Math.round(subtotalINR * 100) / 100,
    totalINR: Math.round(totalINR * 100) / 100,
  };
}
