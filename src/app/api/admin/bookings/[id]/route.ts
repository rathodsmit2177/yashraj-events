import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const body = (await req.json().catch(() => ({}))) as { status?: string; advancePaid?: number };

  const update: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (!["booked", "completed", "cancelled"].includes(body.status))
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    update.status = body.status;
  }
  if (typeof body.advancePaid === "number" && body.advancePaid >= 0) update.advancePaid = body.advancePaid;

  await connectDB();
  const doc = await Booking.findByIdAndUpdate(id, update, { new: true, runValidators: true }).lean();
  if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  await connectDB();
  await Booking.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
