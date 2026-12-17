import type { CurrencyCode, RegionCode } from "@/types/commerce";

export type RetailOrderLine = {
  productId: string;
  slug: string;
  name: string;
  color: string;
  quantity: number;
  /** Unchanged catalogue INR unit price. */
  catalogueUnitINR: number;
  /** Unit price after international merchandise multiplier (INR). */
  merchandiseUnitINR: number;
  lineMerchandiseINR: number;
};

export type RetailOrderPricingSnapshot = {
  regionCode: RegionCode;
  regionName: string;
  domestic: boolean;
  currency: CurrencyCode;
  internationalMultiplier: number;
  exchangeRate: number;
  exchangeRateSource: "mock" | "api";
  exchangeRateLabel: string;
  exchangeRateUpdatedAt: string;
  catalogueSubtotalINR: number;
  merchandiseSubtotalINR: number;
  shippingINR: number;
  grandTotalINR: number;
  grandTotalLocal: number;
  formattedGrandTotal: string;
};

export type RetailOrder = {
  id: string;
  createdAt: string;
  status: "placed_demo" | "validated";
  customer: {
    fullName: string;
    email: string;
    mobile: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  lines: RetailOrderLine[];
  pricing: RetailOrderPricingSnapshot;
  vipFreeDeliveryApplied: boolean;
};

export type RetailOrderDatabase = {
  orders: RetailOrder[];
};
