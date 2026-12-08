import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { ENQUIRY_STATUSES, Enquiry, type EnquiryStatus } from "@/models/Enquiry";

type Ctx = { params: Promise<{ id: string }> };

// Admin: update status / quote / notes (route protected by middleware)
export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });

  const body = (await req.json().catch(() => ({}))) as {
    status?: string;
    quotedAmount?: number | null;
    adminNotes?: string;
  };
  const update: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (!ENQUIRY_STATUSES.includes(body.status as EnquiryStatus))
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    update.status = body.status;
  }
  if (body.quotedAmount !== undefined) {
    update.quotedAmount = typeof body.quotedAmount === "number" && body.quotedAmount >= 0 ? body.quotedAmount : undefined;
  }
  if (typeof body.adminNotes === "string") update.adminNotes = body.adminNotes.slice(0, 2000);

  await connectDB();
  const doc = await Enquiry.findByIdAndUpdate(id, update, { new: true, runValidators: true }).lean();
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  await connectDB();
  await Enquiry.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
