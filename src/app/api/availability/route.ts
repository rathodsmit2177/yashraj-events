import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { isValidDateString, maxEventsPerDay } from "@/lib/utils";

export const dynamic = "force-dynamic";

// Public: is this date still free on the booking calendar?
export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date");
  if (!isValidDateString(date)) {
    return NextResponse.json({ error: "Invalid date" }, { status: 400 });
  }
  try {
    await connectDB();
    const booked = await Booking.countDocuments({ date, status: { $ne: "cancelled" } });
    return NextResponse.json({ date, available: booked < maxEventsPerDay() });
  } catch (err) {
    console.error("Availability check failed", err);
    return NextResponse.json({ error: "Couldn't check availability right now." }, { status: 500 });
  }
}
