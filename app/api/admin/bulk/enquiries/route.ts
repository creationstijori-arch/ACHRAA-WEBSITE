import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";
import { readBulkDb } from "@/lib/bulk/store";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const status = searchParams.get("status");
  const membership = searchParams.get("membership");
  const category = searchParams.get("category");
  const quantity = searchParams.get("quantity");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  const db = await readBulkDb();
  let enquiries = [...db.enquiries];

  if (q) {
    enquiries = enquiries.filter(
      (item) =>
        item.id.toLowerCase().includes(q) ||
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.includes(q),
    );
  }
  if (status) enquiries = enquiries.filter((item) => item.status === status);
  if (membership === "member") {
    enquiries = enquiries.filter((item) => item.membershipVerified);
  }
  if (membership === "non_member") {
    enquiries = enquiries.filter((item) => !item.membershipVerified);
  }
  if (category) {
    enquiries = enquiries.filter((item) =>
      item.categories.includes(category as (typeof item.categories)[number]),
    );
  }
  if (quantity) {
    enquiries = enquiries.filter((item) => item.quantityTier === quantity);
  }
  if (from) {
    enquiries = enquiries.filter((item) => item.createdAt.slice(0, 10) >= from);
  }
  if (to) {
    enquiries = enquiries.filter((item) => item.createdAt.slice(0, 10) <= to);
  }

  const items = enquiries.map((enquiry) => ({
    enquiry,
    quotation: enquiry.quotationId
      ? db.quotations.find((qItem) => qItem.id === enquiry.quotationId) ?? null
      : null,
    notes: db.notes.filter((note) => note.enquiryId === enquiry.id),
    payment: db.payments.find((p) => p.enquiryId === enquiry.id) ?? null,
    order: enquiry.orderId
      ? db.orders.find((o) => o.id === enquiry.orderId) ?? null
      : null,
  }));

  return NextResponse.json({ ok: true, items, total: items.length });
}
