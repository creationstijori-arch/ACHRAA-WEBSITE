import type { MembershipTierId } from "@/types/membership";

export type BulkEnquiryStatus =
  | "new_enquiry"
  | "under_review"
  | "availability_checking"
  | "quotation_draft"
  | "quotation_sent"
  | "revision_requested"
  | "quotation_approved"
  | "awaiting_payment"
  | "payment_verified"
  | "order_confirmed"
  | "in_production"
  | "dispatched"
  | "completed"
  | "rejected"
  | "cancelled";

export type BulkQuantityTier =
  | "1-5"
  | "6-10"
  | "11-24"
  | "25-34"
  | "35-50"
  | "50-100"
  | "100-150"
  | "150-200"
  | "200+";

export type BulkBudgetTier =
  | "below-50k"
  | "50k-1l"
  | "1l-3l"
  | "3l-5l"
  | "5l-10l"
  | "above-10l";

export type BulkProductCategory =
  | "banarasi"
  | "bengali-handloom"
  | "jamdani"
  | "tant"
  | "kanjivaram"
  | "chanderi"
  | "tussar"
  | "other-handloom"
  | "multiple";

export interface BulkStatusEvent {
  status: BulkEnquiryStatus;
  at: string;
  note?: string;
  actor: "customer" | "admin" | "system";
}

export interface BulkEnquiry {
  id: string;
  accessToken: string;
  createdAt: string;
  updatedAt: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  address?: string;
  quantityTier: BulkQuantityTier;
  budgetTier: BulkBudgetTier;
  categories: BulkProductCategory[];
  preferredCollections: string[];
  preferredDeliveryDate?: string;
  message?: string;
  referenceImageNames?: string[];
  /** Server-verified membership at submission time */
  membershipVerified: boolean;
  membershipTier: MembershipTierId | null;
  status: BulkEnquiryStatus;
  history: BulkStatusEvent[];
  revisionComment?: string;
  quotationId?: string;
  orderId?: string;
}

export interface BulkQuotationItem {
  id: string;
  productName: string;
  category: string;
  quantity: number;
  unitPriceINR: number;
  imageUrl?: string;
  notes?: string;
}

export interface BulkQuotation {
  id: string;
  enquiryId: string;
  createdAt: string;
  updatedAt: string;
  sentAt?: string;
  draft: boolean;
  items: BulkQuotationItem[];
  customisationChargesINR: number;
  packagingChargesINR: number;
  shippingChargesINR: number;
  taxINR: number;
  estimatedDispatchDate?: string;
  estimatedDeliveryTimeline?: string;
  paymentTerms?: string;
  conditions?: string;
  validityDays: number;
  /** Snapshot totals computed on save */
  subtotalINR: number;
  totalINR: number;
}

export interface BulkEnquiryNote {
  id: string;
  enquiryId: string;
  createdAt: string;
  body: string;
  author: string;
}

export interface BulkOrderPayment {
  id: string;
  enquiryId: string;
  quotationId: string;
  createdAt: string;
  amountINR: number;
  method: "offline" | "gateway_pending";
  verified: boolean;
  verifiedAt?: string;
  reference?: string;
  notes?: string;
}

export interface BulkOrder {
  id: string;
  enquiryId: string;
  quotationId: string;
  createdAt: string;
  status: Extract<
    BulkEnquiryStatus,
    "order_confirmed" | "in_production" | "dispatched" | "completed" | "cancelled"
  >;
  totalINR: number;
  customerEmail: string;
  customerName: string;
}

export interface MembershipRegistryEntry {
  email: string;
  status: "active" | "none";
  tier: MembershipTierId | null;
  updatedAt: string;
}

export interface BulkDatabase {
  memberships: Record<string, MembershipRegistryEntry>;
  enquiries: BulkEnquiry[];
  quotations: BulkQuotation[];
  notes: BulkEnquiryNote[];
  payments: BulkOrderPayment[];
  orders: BulkOrder[];
}
