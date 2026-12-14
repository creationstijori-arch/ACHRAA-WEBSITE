import type { CurrencyDefinition, RegionDefinition } from "@/types/commerce";

export const currencies: Record<string, CurrencyDefinition> = {
  INR: { code: "INR", name: "Indian Rupee", symbol: "₹", locale: "en-IN", fractionDigits: 0 },
  USD: { code: "USD", name: "US Dollar", symbol: "$", locale: "en-US", fractionDigits: 2 },
  GBP: { code: "GBP", name: "British Pound", symbol: "£", locale: "en-GB", fractionDigits: 2 },
  AED: { code: "AED", name: "UAE Dirham", symbol: "AED", locale: "en-AE", fractionDigits: 2 },
  CAD: { code: "CAD", name: "Canadian Dollar", symbol: "CA$", locale: "en-CA", fractionDigits: 2 },
  AUD: { code: "AUD", name: "Australian Dollar", symbol: "A$", locale: "en-AU", fractionDigits: 2 },
  SGD: { code: "SGD", name: "Singapore Dollar", symbol: "S$", locale: "en-SG", fractionDigits: 2 },
  SAR: { code: "SAR", name: "Saudi Riyal", symbol: "SAR", locale: "en-SA", fractionDigits: 2 },
  EUR: { code: "EUR", name: "Euro", symbol: "€", locale: "en-IE", fractionDigits: 2 },
};

/**
 * Supported shopping regions. Additional countries can be appended here.
 * Shipping charges and free-shipping thresholds are stored in INR (base currency).
 */
export const regions: RegionDefinition[] = [
  {
    code: "IN",
    name: "India",
    currency: "INR",
    locale: "en-IN",
    flag: "🇮🇳",
    shippingSupported: true,
    domestic: true,
    shippingChargeINR: 0,
    freeShippingThresholdINR: 7999,
    deliveryEstimate: {
      minBusinessDays: 3,
      maxBusinessDays: 6,
      note: "Metro cities often receive faster dispatch.",
    },
    paymentMethods: ["UPI", "Cards", "Net Banking", "Cash on Delivery (select PIN codes)"],
  },
  {
    code: "US",
    name: "United States",
    currency: "USD",
    locale: "en-US",
    flag: "🇺🇸",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 4500,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 8,
      maxBusinessDays: 14,
      note: "Tracked international courier.",
    },
    customsNotice:
      "Import duties, taxes and brokerage may be charged by your local customs authority and are not included in ACHRAA shipping.",
    paymentMethods: ["International Cards", "Apple Pay (where available)"],
  },
  {
    code: "GB",
    name: "United Kingdom",
    currency: "GBP",
    locale: "en-GB",
    flag: "🇬🇧",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 4200,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 7,
      maxBusinessDays: 12,
      note: "Tracked international courier.",
    },
    customsNotice:
      "UK import VAT/duties may apply on arrival and are payable by the recipient unless otherwise stated at checkout.",
    paymentMethods: ["International Cards"],
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    currency: "AED",
    locale: "en-AE",
    flag: "🇦🇪",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 3200,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 5,
      maxBusinessDays: 9,
      note: "Express Gulf corridor shipping.",
    },
    customsNotice: "Local duties or clearance fees may apply depending on shipment value.",
    paymentMethods: ["International Cards"],
  },
  {
    code: "CA",
    name: "Canada",
    currency: "CAD",
    locale: "en-CA",
    flag: "🇨🇦",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 4800,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 9,
      maxBusinessDays: 15,
      note: "Tracked international courier.",
    },
    customsNotice: "Canadian duties and taxes may be collected on delivery.",
    paymentMethods: ["International Cards"],
  },
  {
    code: "AU",
    name: "Australia",
    currency: "AUD",
    locale: "en-AU",
    flag: "🇦🇺",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 5000,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 9,
      maxBusinessDays: 16,
      note: "Tracked international courier.",
    },
    customsNotice: "Australian import charges may apply and are not included in ACHRAA shipping.",
    paymentMethods: ["International Cards"],
  },
  {
    code: "SG",
    name: "Singapore",
    currency: "SGD",
    locale: "en-SG",
    flag: "🇸🇬",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 2800,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 5,
      maxBusinessDays: 9,
      note: "Express Asia shipping.",
    },
    paymentMethods: ["International Cards"],
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    currency: "SAR",
    locale: "en-SA",
    flag: "🇸🇦",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 3600,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 6,
      maxBusinessDays: 11,
      note: "Tracked Gulf shipping.",
    },
    customsNotice: "Saudi customs duties may apply and are payable by the recipient.",
    paymentMethods: ["International Cards"],
  },
  {
    code: "FR",
    name: "France",
    currency: "EUR",
    locale: "fr-FR",
    flag: "🇫🇷",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 4300,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 7,
      maxBusinessDays: 13,
      note: "Tracked EU courier.",
    },
    customsNotice: "EU VAT/duties may apply depending on shipment value and destination rules.",
    paymentMethods: ["International Cards"],
  },
  {
    code: "DE",
    name: "Germany",
    currency: "EUR",
    locale: "de-DE",
    flag: "🇩🇪",
    shippingSupported: true,
    domestic: false,
    shippingChargeINR: 4300,
    freeShippingThresholdINR: null,
    deliveryEstimate: {
      minBusinessDays: 7,
      maxBusinessDays: 13,
      note: "Tracked EU courier.",
    },
    customsNotice: "EU VAT/duties may apply depending on shipment value and destination rules.",
    paymentMethods: ["International Cards"],
  },
];

export const DEFAULT_REGION_CODE = "IN" as const;

export function getRegion(code: string) {
  return regions.find((region) => region.code === code) ?? regions[0];
}

export function getCurrency(code: string) {
  return currencies[code] ?? currencies.INR;
}
