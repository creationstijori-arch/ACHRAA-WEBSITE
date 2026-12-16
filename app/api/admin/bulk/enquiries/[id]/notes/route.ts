import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";
import { createEntityId } from "@/lib/bulk/ids";
import { noteSchema } from "@/lib/bulk/schemas";
import { updateBulkDb } from "@/lib/bulk/store";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = noteSchema.parse(await request.json());
    const now = new Date().toISOString();

    const note = await updateBulkDb((db) => {
      const enquiry = db.enquiries.find((item) => item.id === id);
      if (!enquiry) throw new Error("NOT_FOUND");
      const entry = {
        id: createEntityId("note"),
        enquiryId: id,
        createdAt: now,
        body: body.body.trim(),
        author: body.author.trim() || "ACHRAA Atelier",
      };
      db.notes.unshift(entry);
      return entry;
    });

    return NextResponse.json({ ok: true, note });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Note failed";
    return NextResponse.json(
      { ok: false, error: message },
      { status: message === "NOT_FOUND" ? 404 : 400 },
    );
  }
}
