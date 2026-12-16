import { randomBytes } from "crypto";

export function createEnquiryId() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `BE-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export function createQuotationId() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `BQ-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export function createOrderId() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `BO-${stamp}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export function createAccessToken() {
  return randomBytes(24).toString("hex");
}

export function createEntityId(prefix: string) {
  return `${prefix}_${randomBytes(6).toString("hex")}`;
}
