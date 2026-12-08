import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { Enquiry } from "@/models/Enquiry";
import { eventTypeLabels } from "@/data/site";
import { isValidDateString } from "@/lib/utils";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);

// Admin: add a booking to the calendar (route protected by middleware)
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const date = str(body.date, 10);
  const clientName = str(body.clientName, 100);
  const eventType = str(body.eventType, 40);

  if (!isValidDateString(date)) return NextResponse.json({ error: "Valid date required" }, { status: 400 });
  if (!clientName) return NextResponse.json({ error: "Client name required" }, { status: 400 });
  if (!(eventType in eventTypeLabels)) return NextResponse.json({ error: "Event type required" }, { status: 400 });

  const enquiryId = str(body.enquiryId, 40);

  await connectDB();
  const booking = await Booking.create({
    date,
    clientName,
    eventType,
    phone: str(body.phone, 20) || undefined,
    venue: str(body.venue, 200) || undefined,
    totalAmount: num(body.totalAmount),
    advancePaid: num(body.advancePaid),
    notes: str(body.notes, 2000) || undefined,
    enquiryId: isValidObjectId(enquiryId) ? enquiryId : undefined,
  });

  // Booking from an enquiry → mark that enquiry as confirmed
  if (isValidObjectId(enquiryId)) {
    await Enquiry.findByIdAndUpdate(enquiryId, { status: "confirmed" });
  }

  return NextResponse.json({ ok: true, id: booking._id.toString() }, { status: 201 });
}
