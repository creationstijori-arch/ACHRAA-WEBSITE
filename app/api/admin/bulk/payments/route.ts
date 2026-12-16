import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";
import { createEntityId, createOrderId } from "@/lib/bulk/ids";
import { paymentRecordSchema } from "@/lib/bulk/schemas";
import { updateBulkDb } from "@/lib/bulk/store";

/**
 * Records offline payment / verification and optionally converts to a confirmed bulk order.
 * No automatic gateway charge is performed.
 */
export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = paymentRecordSchema.parse(await request.json());
    const now = new Date().toISOString();

    const result = await updateBulkDb((db) => {
      const enquiry = db.enquiries.find((item) => item.id === body.enquiryId);
      if (!enquiry) throw new Error("ENQUIRY_NOT_FOUND");
      if (
        enquiry.status !== "quotation_approved" &&
        enquiry.status !== "awaiting_payment" &&
        enquiry.status !== "payment_verified"
      ) {
        throw new Error("APPROVAL_REQUIRED");
      }

      const quotation = enquiry.quotationId
        ? db.quotations.find((q) => q.id === enquiry.quotationId && !q.draft)
        : undefined;
      if (!quotation) throw new Error("QUOTATION_REQUIRED");

      let payment = db.payments.find((p) => p.enquiryId === enquiry.id);
      if (!payment) {
        payment = {
          id: createEntityId("pay"),
          enquiryId: enquiry.id,
          quotationId: quotation.id,
          createdAt: now,
          amountINR: body.amountINR,
          method: "offline",
          verified: Boolean(body.verify),
          verifiedAt: body.verify ? now : undefined,
          reference: body.reference?.trim() || undefined,
          notes: body.notes?.trim() || undefined,
        };
        db.payments.unshift(payment);
      } else {
        payment.amountINR = body.amountINR;
        payment.reference = body.reference?.trim() || payment.reference;
        payment.notes = body.notes?.trim() || payment.notes;
        if (body.verify) {
          payment.verified = true;
          payment.verifiedAt = now;
        }
      }

      if (!body.verify) {
        enquiry.status = "awaiting_payment";
        enquiry.updatedAt = now;
        enquiry.history.push({
          status: "awaiting_payment",
          at: now,
          actor: "admin",
          note: "Payment request recorded",
        });
        return { payment, order: null };
      }

      enquiry.status = "payment_verified";
      enquiry.updatedAt = now;
      enquiry.history.push({
        status: "payment_verified",
        at: now,
        actor: "admin",
        note: "Offline payment verified",
      });

      let order = enquiry.orderId
        ? db.orders.find((o) => o.id === enquiry.orderId)
        : undefined;

      if (!order) {
        order = {
          id: createOrderId(),
          enquiryId: enquiry.id,
          quotationId: quotation.id,
          createdAt: now,
          status: "order_confirmed",
          totalINR: quotation.totalINR,
          customerEmail: enquiry.email,
          customerName: enquiry.fullName,
        };
        db.orders.unshift(order);
        enquiry.orderId = order.id;
        enquiry.status = "order_confirmed";
        enquiry.history.push({
          status: "order_confirmed",
          at: now,
          actor: "admin",
          note: `Bulk order ${order.id} confirmed`,
        });
      }

      return { payment, order };
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Payment failed";
    const status =
      message === "ENQUIRY_NOT_FOUND" || message === "QUOTATION_REQUIRED"
        ? 404
        : message === "APPROVAL_REQUIRED"
          ? 400
          : 400;
    return NextResponse.json({ ok: false, error: message }, { status });
  }
}
