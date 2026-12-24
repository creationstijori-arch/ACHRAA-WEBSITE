import { promises as fs } from "fs";
import path from "path";
import { getProductById } from "@/data/products";
import { getRegion } from "@/data/regions";
import { formatCurrencyAmount } from "@/lib/commerce/currency";
import {
  merchandisePriceINR,
  normalizeInternationalMultiplier,
  pricingContextForRegion,
  roundCurrencyAmount,
} from "@/lib/commerce/merchandise-pricing";
import { readPricingSettings } from "@/lib/commerce/pricing-settings";
import { getShippingQuoteINR } from "@/lib/commerce/shipping";
import { purchasableColors } from "@/lib/utils";
import { MOCK_EXCHANGE_RATES, convertINR, getRate } from "@/lib/commerce/exchange-rates";
import type { RegionCode } from "@/types/commerce";
import type {
  RetailOrder,
  RetailOrderDatabase,
  RetailOrderLine,
} from "@/types/retail-order";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_PATH = path.join(DATA_DIR, "retail-orders.json");

const emptyDb = (): RetailOrderDatabase => ({ orders: [] });

async function ensureDb(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(emptyDb(), null, 2), "utf8");
  }
}

export async function readRetailOrders(): Promise<RetailOrderDatabase> {
  await ensureDb();
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as RetailOrderDatabase;
    return { orders: parsed.orders ?? [] };
  } catch {
    return emptyDb();
  }
}

async function writeRetailOrders(db: RetailOrderDatabase): Promise<void> {
  await ensureDb();
  const tmp = `${DB_PATH}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmp, DB_PATH);
}

export type PlaceOrderInput = {
  regionCode: RegionCode;
  paymentMethod: string;
  vipFreeDeliveryEligible?: boolean;
  customer: RetailOrder["customer"];
  lines: Array<{ productId: string; color: string; quantity: number }>;
  /** Client-reported totals — compared against server recalculation; never trusted. */
  clientMerchandiseSubtotalINR?: number;
  clientGrandTotalINR?: number;
};

export type PlaceOrderResult =
  | { ok: true; order: RetailOrder }
  | { ok: false; error: string; status: number };

export async function placeRetailOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const region = getRegion(input.regionCode);
  if (!region.shippingSupported) {
    return { ok: false, error: "Shipping is not available for the selected region.", status: 400 };
  }

  if (!input.lines.length) {
    return { ok: false, error: "Bag is empty.", status: 400 };
  }

  const settings = await readPricingSettings();
  const multiplier = normalizeInternationalMultiplier(settings.internationalMultiplier);
  const pricingContext = pricingContextForRegion(input.regionCode, multiplier);

  const lines: RetailOrderLine[] = [];
  let catalogueSubtotalINR = 0;
  let merchandiseSubtotalINR = 0;

  for (const line of input.lines) {
    if (!Number.isInteger(line.quantity) || line.quantity < 1) {
      return { ok: false, error: "Invalid line quantity.", status: 400 };
    }
    const product = getProductById(line.productId);
    if (!product) {
      return { ok: false, error: `Unknown product: ${line.productId}`, status: 400 };
    }
    if (!purchasableColors(product).some((color) => color.name === line.color)) {
      return {
        ok: false,
        error: `${product.name} is not available in ${line.color}.`,
        status: 400,
      };
    }
    const merchandiseUnitINR = merchandisePriceINR(product.price, pricingContext);
    const lineMerchandiseINR = merchandiseUnitINR * line.quantity;
    catalogueSubtotalINR += product.price * line.quantity;
    merchandiseSubtotalINR += lineMerchandiseINR;
    lines.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      color: line.color,
      quantity: line.quantity,
      catalogueUnitINR: product.price,
      merchandiseUnitINR,
      lineMerchandiseINR,
    });
  }

  const shipping = getShippingQuoteINR(input.regionCode, merchandiseSubtotalINR, {
    vipFreeDeliveryEligible: Boolean(input.vipFreeDeliveryEligible),
  });
  if (!shipping.supported) {
    return { ok: false, error: shipping.reason ?? "Shipping unavailable.", status: 400 };
  }

  const shippingINR = shipping.chargeINR ?? 0;
  const grandTotalINR = merchandiseSubtotalINR + shippingINR;
  const rate = getRate(region.currency, MOCK_EXCHANGE_RATES) ?? 1;
  const grandTotalLocal = roundCurrencyAmount(
    convertINR(grandTotalINR, region.currency, MOCK_EXCHANGE_RATES) ?? grandTotalINR,
    region.currency,
  );

  // Reject client-tampered merchandise totals (allow 1 INR float tolerance).
  if (
    input.clientMerchandiseSubtotalINR != null &&
    Math.abs(input.clientMerchandiseSubtotalINR - merchandiseSubtotalINR) > 1
  ) {
    return {
      ok: false,
      error: "Price validation failed. Please refresh and try again.",
      status: 409,
    };
  }
  if (
    input.clientGrandTotalINR != null &&
    Math.abs(input.clientGrandTotalINR - grandTotalINR) > 1
  ) {
    return {
      ok: false,
      error: "Order total validation failed. Please refresh and try again.",
      status: 409,
    };
  }

  if (!region.paymentMethods.includes(input.paymentMethod)) {
    return { ok: false, error: "Selected payment method is not available.", status: 400 };
  }

  const order: RetailOrder = {
    id: `ACH-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "placed_demo",
    customer: input.customer,
    paymentMethod: input.paymentMethod,
    lines,
    vipFreeDeliveryApplied: Boolean(shipping.freeApplied && input.vipFreeDeliveryEligible),
    pricing: {
      regionCode: region.code as RegionCode,
      regionName: region.name,
      domestic: Boolean(region.domestic),
      currency: region.currency,
      internationalMultiplier: pricingContext.domestic ? 1 : multiplier,
      exchangeRate: rate,
      exchangeRateSource: MOCK_EXCHANGE_RATES.source,
      exchangeRateLabel: MOCK_EXCHANGE_RATES.label,
      exchangeRateUpdatedAt: MOCK_EXCHANGE_RATES.updatedAt,
      catalogueSubtotalINR,
      merchandiseSubtotalINR,
      shippingINR,
      grandTotalINR,
      grandTotalLocal,
      formattedGrandTotal: formatCurrencyAmount(
        grandTotalLocal,
        region.currency,
        region.locale,
      ),
    },
  };

  const db = await readRetailOrders();
  db.orders.unshift(order);
  await writeRetailOrders(db);

  return { ok: true, order };
}
