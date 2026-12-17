/** Default international merchandise multiplier (catalogue INR × multiplier). */
export const DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER = 2.5;

/** Minimum / maximum allowed admin overrides. */
export const MIN_INTERNATIONAL_PRICE_MULTIPLIER = 1;
export const MAX_INTERNATIONAL_PRICE_MULTIPLIER = 10;

export type PricingSettings = {
  internationalMultiplier: number;
  updatedAt: string;
};

export const defaultPricingSettings = (): PricingSettings => ({
  internationalMultiplier: DEFAULT_INTERNATIONAL_PRICE_MULTIPLIER,
  updatedAt: new Date().toISOString(),
});
