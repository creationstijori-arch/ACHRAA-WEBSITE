import { getProductById } from "@/data/products";
import {
  merchandisePriceINR,
  type MerchandisePricingContext,
} from "@/lib/commerce/merchandise-pricing";
import type { CartItem } from "@/types";

export function catalogueSubtotalINR(items: CartItem[]): number {
  return items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);
}

export function merchandiseSubtotalINR(
  items: CartItem[],
  context: MerchandisePricingContext,
): number {
  return items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    if (!product) return sum;
    return sum + merchandisePriceINR(product.price, context) * item.quantity;
  }, 0);
}

/** Catalogue list-price savings, scaled once by the same merchandise rule. */
export function merchandiseCatalogueDiscountINR(
  items: CartItem[],
  context: MerchandisePricingContext,
): number {
  return items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    if (!product?.originalPrice) return sum;
    const catalogueSaving = product.originalPrice - product.price;
    if (catalogueSaving <= 0) return sum;
    return sum + merchandisePriceINR(catalogueSaving, context) * item.quantity;
  }, 0);
}
