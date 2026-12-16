import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";
import { statusUpdateSchema } from "@/lib/bulk/schemas";
import { updateBulkDb } from "@/lib/bulk/store";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = statusUpdateSchema.parse(await request.json());
    const now = new Date().toISOString();

    await updateBulkDb((db) => {
      const enquiry = db.enquiries.find((item) => item.id === id);
      if (!enquiry) throw new Error("NOT_FOUND");
      enquiry.status = body.status;
      enquiry.updatedAt = now;
      enquiry.history.push({
        status: body.status,
        at: now,
        actor: "admin",
        note: body.note,
      });

      if (enquiry.orderId) {
        const order = db.orders.find((item) => item.id === enquiry.orderId);
        if (
          order &&
          (body.status === "in_production" ||
            body.status === "dispatched" ||
            body.status === "completed" ||
            body.status === "cancelled")
        ) {
          order.status = body.status;
        }
      }
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Update failed";
    return NextResponse.json(
      { ok: false, error: message },
      { status: message === "NOT_FOUND" ? 404 : 400 },
    );
  }
}
