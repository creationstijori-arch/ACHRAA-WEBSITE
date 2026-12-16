import { NextResponse } from "next/server";
import { customerActionSchema } from "@/lib/bulk/schemas";
import { updateBulkDb } from "@/lib/bulk/store";

export async function POST(request: Request) {
  try {
    const body = customerActionSchema.parse(await request.json());
    const now = new Date().toISOString();

    const result = await updateBulkDb((db) => {
      const enquiry = db.enquiries.find((item) => item.id === body.enquiryId);
      if (!enquiry || enquiry.accessToken !== body.accessToken) {
        throw new Error("NOT_FOUND");
      }

      if (body.action === "approve") {
        if (enquiry.status !== "quotation_sent" && enquiry.status !== "revision_requested") {
          throw new Error("INVALID_STATUS");
        }
        enquiry.status = "quotation_approved";
        enquiry.updatedAt = now;
        enquiry.history.push({
          status: "quotation_approved",
          at: now,
          actor: "customer",
          note: "Customer approved quotation",
        });
        return { enquiryId: enquiry.id, status: enquiry.status };
      }

      if (enquiry.status !== "quotation_sent" && enquiry.status !== "quotation_approved") {
        throw new Error("INVALID_STATUS");
      }
      if (!body.revisionComment?.trim()) {
        throw new Error("REVISION_COMMENT_REQUIRED");
      }
      enquiry.status = "revision_requested";
      enquiry.revisionComment = body.revisionComment.trim();
      enquiry.updatedAt = now;
      enquiry.history.push({
        status: "revision_requested",
        at: now,
        actor: "customer",
        note: body.revisionComment.trim(),
      });
      return { enquiryId: enquiry.id, status: enquiry.status };
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Action failed";
    const status =
      message === "NOT_FOUND"
        ? 404
        : message === "INVALID_STATUS" || message === "REVISION_COMMENT_REQUIRED"
          ? 400
          : 400;
    return NextResponse.json({ ok: false, error: message }, { status });
  }
}
