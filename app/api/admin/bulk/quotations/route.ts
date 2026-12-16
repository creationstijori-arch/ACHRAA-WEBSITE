import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";
import { computeQuotationTotals } from "@/lib/bulk/calculations";
import { createEntityId, createQuotationId } from "@/lib/bulk/ids";
import { quotationSaveSchema } from "@/lib/bulk/schemas";
import { updateBulkDb } from "@/lib/bulk/store";
import type { BulkQuotation, BulkQuotationItem } from "@/types/bulk-order";

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = quotationSaveSchema.parse(await request.json());
    const now = new Date().toISOString();
    const items: BulkQuotationItem[] = body.items.map((item) => ({
      id: item.id || createEntityId("qi"),
      productName: item.productName.trim(),
      category: item.category.trim(),
      quantity: item.quantity,
      unitPriceINR: item.unitPriceINR,
      imageUrl: item.imageUrl?.trim() || undefined,
      notes: item.notes?.trim() || undefined,
    }));

    const totals = computeQuotationTotals({
      items,
      customisationChargesINR: body.customisationChargesINR,
      packagingChargesINR: body.packagingChargesINR,
      shippingChargesINR: body.shippingChargesINR,
      taxINR: body.taxINR,
    });

    const send = Boolean(body.send) && !body.draft;

    const quotation = await updateBulkDb((db) => {
      const enquiry = db.enquiries.find((item) => item.id === body.enquiryId);
      if (!enquiry) throw new Error("ENQUIRY_NOT_FOUND");

      let existing = enquiry.quotationId
        ? db.quotations.find((q) => q.id === enquiry.quotationId)
        : undefined;

      if (!existing) {
        existing = {
          id: createQuotationId(),
          enquiryId: enquiry.id,
          createdAt: now,
          updatedAt: now,
          draft: !send,
          items,
          customisationChargesINR: body.customisationChargesINR,
          packagingChargesINR: body.packagingChargesINR,
          shippingChargesINR: body.shippingChargesINR,
          taxINR: body.taxINR,
          estimatedDispatchDate: body.estimatedDispatchDate?.trim() || undefined,
          estimatedDeliveryTimeline: body.estimatedDeliveryTimeline?.trim() || undefined,
          paymentTerms: body.paymentTerms?.trim() || undefined,
          conditions: body.conditions?.trim() || undefined,
          validityDays: body.validityDays,
          subtotalINR: totals.subtotalINR,
          totalINR: totals.totalINR,
        } satisfies BulkQuotation;
        db.quotations.unshift(existing);
        enquiry.quotationId = existing.id;
      } else {
        Object.assign(existing, {
          updatedAt: now,
          draft: !send,
          items,
          customisationChargesINR: body.customisationChargesINR,
          packagingChargesINR: body.packagingChargesINR,
          shippingChargesINR: body.shippingChargesINR,
          taxINR: body.taxINR,
          estimatedDispatchDate: body.estimatedDispatchDate?.trim() || undefined,
          estimatedDeliveryTimeline: body.estimatedDeliveryTimeline?.trim() || undefined,
          paymentTerms: body.paymentTerms?.trim() || undefined,
          conditions: body.conditions?.trim() || undefined,
          validityDays: body.validityDays,
          subtotalINR: totals.subtotalINR,
          totalINR: totals.totalINR,
        });
      }

      if (send) {
        existing.draft = false;
        existing.sentAt = now;
        enquiry.status = "quotation_sent";
        enquiry.updatedAt = now;
        enquiry.history.push({
          status: "quotation_sent",
          at: now,
          actor: "admin",
          note: `Quotation ${existing.id} sent`,
        });
      } else {
        enquiry.status = "quotation_draft";
        enquiry.updatedAt = now;
        enquiry.history.push({
          status: "quotation_draft",
          at: now,
          actor: "admin",
          note: `Quotation ${existing.id} saved as draft`,
        });
      }

      return existing;
    });

    return NextResponse.json({ ok: true, quotation });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Quotation failed";
    return NextResponse.json(
      { ok: false, error: message },
      { status: message === "ENQUIRY_NOT_FOUND" ? 404 : 400 },
    );
  }
}
