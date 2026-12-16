export type CurrencyCode =
  | "INR"
  | "USD"
  | "GBP"
  | "AED"
  | "CAD"
  | "AUD"
  | "SGD"
  | "SAR"
  | "EUR"
  | "JPY";

export type RegionCode =
  | "IN"
  | "US"
  | "GB"
  | "AE"
  | "CA"
  | "AU"
  | "SG"
  | "SA"
  | "FR"
  | "DE"
  | "IT"
  | "JP"
  | "BR"
  | "ZA";

export interface CurrencyDefinition {
  code: CurrencyCode;
  name: string;
  symbol: string;
  locale: string;
  fractionDigits: number;
}

export interface ShippingEstimate {
  minBusinessDays: number;
  maxBusinessDays: number;
  note: string;
}

export interface RegionDefinition {
  code: RegionCode;
  name: string;
  currency: CurrencyCode;
  locale: string;
  flag: string;
  shippingSupported: boolean;
  domestic: boolean;
  shippingChargeINR: number | null;
  freeShippingThresholdINR: number | null;
  deliveryEstimate: ShippingEstimate;
  customsNotice?: string;
  paymentMethods: string[];
  restrictions?: string[];
}

export interface ExchangeRateTable {
  base: "INR";
  /** Units of foreign currency per 1 INR */
  rates: Record<CurrencyCode, number>;
  source: "mock" | "api";
  label: string;
  updatedAt: string;
}

export interface ConvertedMoney {
  amountINR: number;
  amountLocal: number;
  currency: CurrencyCode;
  formatted: string;
  isIndicative: boolean;
  rateLabel: string;
}
