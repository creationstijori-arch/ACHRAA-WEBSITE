import { NextResponse } from "next/server";
import { MEMBER_ONLY_QUANTITY_MESSAGE } from "@/data/bulk-order";
import { isQuantityAllowed } from "@/lib/bulk/eligibility";
import { createAccessToken, createEnquiryId } from "@/lib/bulk/ids";
import { enquirySubmitSchema } from "@/lib/bulk/schemas";
import { normalizeEmail, readBulkDb, updateBulkDb } from "@/lib/bulk/store";
import type { BulkEnquiry } from "@/types/bulk-order";

export async function POST(request: Request) {
  try {
    const parsed = enquirySubmitSchema.parse(await request.json());
    const email = normalizeEmail(parsed.email);
    const db = await readBulkDb();
    const membership = db.memberships[email];
    const membershipVerified = membership?.status === "active";

    if (!isQuantityAllowed(parsed.quantityTier, membershipVerified)) {
      return NextResponse.json(
        {
          ok: false,
          code: "MEMBERSHIP_REQUIRED",
          error: MEMBER_ONLY_QUANTITY_MESSAGE,
        },
        { status: 403 },
      );
    }

    // Soft anti-spam: block identical open enquiry within 2 minutes
    const recent = db.enquiries.find(
      (item) =>
        item.email === email &&
        item.status === "new_enquiry" &&
        Date.now() - new Date(item.createdAt).getTime() < 120_000,
    );
    if (recent) {
      return NextResponse.json(
        {
          ok: false,
          code: "DUPLICATE",
          error: "An enquiry was just submitted. Please wait a moment before sending another.",
          enquiryId: recent.id,
        },
        { status: 429 },
      );
    }

    const now = new Date().toISOString();
    const enquiry: BulkEnquiry = {
      id: createEnquiryId(),
      accessToken: createAccessToken(),
      createdAt: now,
      updatedAt: now,
      fullName: parsed.fullName.trim(),
      email,
      phone: parsed.phone.trim(),
      companyName: parsed.companyName?.trim() || undefined,
      address: parsed.address?.trim() || undefined,
      quantityTier: parsed.quantityTier,
      budgetTier: parsed.budgetTier,
      categories: parsed.categories,
      preferredCollections: parsed.preferredCollections ?? [],
      preferredDeliveryDate: parsed.preferredDeliveryDate?.trim() || undefined,
      message: parsed.message?.trim() || undefined,
      membershipVerified,
      membershipTier: membershipVerified ? membership?.tier ?? null : null,
      status: "new_enquiry",
      history: [
        {
          status: "new_enquiry",
          at: now,
          actor: "customer",
          note: "Enquiry submitted",
        },
      ],
    };

    await updateBulkDb((next) => {
      next.enquiries.unshift(enquiry);
    });

    return NextResponse.json({
      ok: true,
      enquiryId: enquiry.id,
      accessToken: enquiry.accessToken,
      membershipVerified,
      message:
        "Your bulk order enquiry has been successfully submitted. Our ACHRAA team will review your requirements and contact you with a personalized quotation.",
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Invalid enquiry" },
      { status: 400 },
    );
  }
}

/** Customer lookup by email + access token (or enquiry id + token). */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get("email");
  const enquiryId = searchParams.get("enquiryId");
  const accessToken = searchParams.get("accessToken");

  if (!accessToken) {
    return NextResponse.json({ ok: false, error: "accessToken required" }, { status: 400 });
  }

  const db = await readBulkDb();
  let matches = db.enquiries.filter((item) => item.accessToken === accessToken);

  if (email) {
    matches = matches.filter((item) => item.email === normalizeEmail(email));
  }
  if (enquiryId) {
    matches = matches.filter((item) => item.id === enquiryId);
  }

  if (matches.length === 0) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const payload = matches.map((enquiry) => {
    const quotation = enquiry.quotationId
      ? db.quotations.find((q) => q.id === enquiry.quotationId && !q.draft)
      : undefined;
    const order = enquiry.orderId
      ? db.orders.find((o) => o.id === enquiry.orderId)
      : undefined;
    const payment = db.payments.find((p) => p.enquiryId === enquiry.id);
    return {
      enquiry: sanitizeEnquiry(enquiry),
      quotation: quotation ?? null,
      order: order ?? null,
      payment: payment
        ? {
            id: payment.id,
            amountINR: payment.amountINR,
            verified: payment.verified,
            method: payment.method,
            verifiedAt: payment.verifiedAt,
          }
        : null,
    };
  });

  return NextResponse.json({ ok: true, items: payload });
}

function sanitizeEnquiry(enquiry: BulkEnquiry) {
  const { accessToken: _token, ...rest } = enquiry;
  return rest;
}
