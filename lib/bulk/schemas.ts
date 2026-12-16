import { z } from "zod";

export const quantityTierSchema = z.enum([
  "1-5",
  "6-10",
  "11-24",
  "25-34",
  "35-50",
  "50-100",
  "100-150",
  "150-200",
  "200+",
]);

export const budgetTierSchema = z.enum([
  "below-50k",
  "50k-1l",
  "1l-3l",
  "3l-5l",
  "5l-10l",
  "above-10l",
]);

export const categorySchema = z.enum([
  "banarasi",
  "bengali-handloom",
  "jamdani",
  "tant",
  "kanjivaram",
  "chanderi",
  "tussar",
  "other-handloom",
  "multiple",
]);

export const enquirySubmitSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z
    .string()
    .min(8)
    .max(20)
    .regex(/^[+\d][\d\s-]{7,18}$/, "Enter a valid phone number"),
  companyName: z.string().max(160).optional().or(z.literal("")),
  address: z.string().max(500).optional().or(z.literal("")),
  quantityTier: quantityTierSchema,
  budgetTier: budgetTierSchema,
  categories: z.array(categorySchema).min(1),
  preferredCollections: z.array(z.string().max(80)).max(12).default([]),
  preferredDeliveryDate: z.string().max(40).optional().or(z.literal("")),
  message: z.string().max(4000).optional().or(z.literal("")),
  /** Ignored for eligibility — server registry is authoritative */
  claimedMember: z.boolean().optional(),
});

export const membershipSyncSchema = z.object({
  email: z.string().email(),
  status: z.enum(["active", "none"]),
  tier: z.enum(["member", "insider", "vip"]).nullable(),
});

export const quotationItemSchema = z.object({
  id: z.string().optional(),
  productName: z.string().min(2).max(200),
  category: z.string().min(2).max(120),
  quantity: z.number().int().positive().max(100000),
  unitPriceINR: z.number().nonnegative().max(10_000_000),
  imageUrl: z.string().max(500).optional().or(z.literal("")),
  notes: z.string().max(1000).optional().or(z.literal("")),
});

export const quotationSaveSchema = z.object({
  enquiryId: z.string().min(4),
  draft: z.boolean(),
  send: z.boolean().optional(),
  items: z.array(quotationItemSchema).min(1),
  customisationChargesINR: z.number().nonnegative().default(0),
  packagingChargesINR: z.number().nonnegative().default(0),
  shippingChargesINR: z.number().nonnegative().default(0),
  taxINR: z.number().nonnegative().default(0),
  estimatedDispatchDate: z.string().max(40).optional().or(z.literal("")),
  estimatedDeliveryTimeline: z.string().max(200).optional().or(z.literal("")),
  paymentTerms: z.string().max(500).optional().or(z.literal("")),
  conditions: z.string().max(2000).optional().or(z.literal("")),
  validityDays: z.number().int().positive().max(365).default(14),
});

export const statusUpdateSchema = z.object({
  status: z.enum([
    "new_enquiry",
    "under_review",
    "availability_checking",
    "quotation_draft",
    "quotation_sent",
    "revision_requested",
    "quotation_approved",
    "awaiting_payment",
    "payment_verified",
    "order_confirmed",
    "in_production",
    "dispatched",
    "completed",
    "rejected",
    "cancelled",
  ]),
  note: z.string().max(1000).optional(),
});

export const noteSchema = z.object({
  body: z.string().min(2).max(4000),
  author: z.string().min(2).max(80).default("ACHRAA Atelier"),
});

export const customerActionSchema = z.object({
  enquiryId: z.string().min(4),
  accessToken: z.string().min(16),
  action: z.enum(["approve", "request_revision"]),
  revisionComment: z.string().max(2000).optional(),
});

export const paymentRecordSchema = z.object({
  enquiryId: z.string().min(4),
  amountINR: z.number().positive(),
  reference: z.string().max(160).optional(),
  notes: z.string().max(1000).optional(),
  verify: z.boolean().default(true),
});
