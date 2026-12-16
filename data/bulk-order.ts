import type {
  BulkBudgetTier,
  BulkEnquiryStatus,
  BulkProductCategory,
  BulkQuantityTier,
} from "@/types/bulk-order";

export const MEMBER_QUANTITY_TIERS: {
  value: BulkQuantityTier;
  label: string;
  memberOnly?: boolean;
}[] = [
  { value: "1-5", label: "1–5 pieces", memberOnly: true },
  { value: "6-10", label: "6–10 pieces", memberOnly: true },
  { value: "11-24", label: "11–24 pieces", memberOnly: true },
  { value: "25-34", label: "25–34 pieces", memberOnly: true },
  { value: "35-50", label: "35–50 pieces" },
  { value: "50-100", label: "50–100 pieces" },
  { value: "100-150", label: "100–150 pieces" },
  { value: "150-200", label: "150–200 pieces" },
  { value: "200+", label: "200+ pieces" },
];

export const NON_MEMBER_QUANTITY_TIERS = MEMBER_QUANTITY_TIERS.filter((t) => !t.memberOnly);

export const BUDGET_TIERS: { value: BulkBudgetTier; label: string }[] = [
  { value: "below-50k", label: "Below ₹50,000" },
  { value: "50k-1l", label: "₹50,000–₹1,00,000" },
  { value: "1l-3l", label: "₹1,00,000–₹3,00,000" },
  { value: "3l-5l", label: "₹3,00,000–₹5,00,000" },
  { value: "5l-10l", label: "₹5,00,000–₹10,00,000" },
  { value: "above-10l", label: "Above ₹10,00,000" },
];

export const BULK_CATEGORIES: { value: BulkProductCategory; label: string }[] = [
  { value: "banarasi", label: "Banarasi Sarees" },
  { value: "bengali-handloom", label: "Bengali Handloom Sarees" },
  { value: "jamdani", label: "Jamdani Sarees" },
  { value: "tant", label: "Tant Sarees" },
  { value: "kanjivaram", label: "Kanjivaram Sarees" },
  { value: "chanderi", label: "Chanderi Sarees" },
  { value: "tussar", label: "Tussar Silk Sarees" },
  { value: "other-handloom", label: "Other Indian Handloom" },
  { value: "multiple", label: "Multiple Categories" },
];

export const BULK_STATUS_LABELS: Record<BulkEnquiryStatus, string> = {
  new_enquiry: "New Enquiry",
  under_review: "Under Review",
  availability_checking: "Availability Checking",
  quotation_draft: "Quotation Draft",
  quotation_sent: "Quotation Sent",
  revision_requested: "Revision Requested",
  quotation_approved: "Quotation Approved",
  awaiting_payment: "Awaiting Payment",
  payment_verified: "Payment Verified",
  order_confirmed: "Order Confirmed",
  in_production: "In Production",
  dispatched: "Dispatched",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

export const MEMBER_ONLY_QUANTITY_MESSAGE =
  "Exclusive smaller-quantity bulk ordering is available to ACHRAA members. Join ACHRAA to unlock this privilege. Otherwise, the minimum bulk order quantity is 35 pieces.";

export const bulkHowItWorks = [
  {
    step: "01",
    title: "Submit Your Enquiry",
    body: "Tell us about your requirements through our enquiry form.",
  },
  {
    step: "02",
    title: "Personalized Quotation",
    body: "Our team checks availability, design, weaving requirements, pricing and delivery timelines before preparing your quotation.",
  },
  {
    step: "03",
    title: "Approve & Confirm",
    body: "Review the quotation, approve the final details and proceed with payment to confirm your order.",
  },
] as const;

export const bulkBenefits = [
  {
    title: "Curated Handloom Sourcing",
    body: "Exceptional sarees from India's renowned weaving traditions.",
  },
  {
    title: "Personalized Sourcing",
    body: "Dedicated assistance for boutique owners and retailers.",
  },
  {
    title: "Exclusive Member Privileges",
    body: "Smaller-quantity bulk access for active ACHRAA members.",
  },
  {
    title: "Pan-India Delivery",
    body: "Delivery arrangements across India, subject to availability and shipping eligibility.",
  },
] as const;
