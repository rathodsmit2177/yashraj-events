import { connectDB } from "@/lib/db";
import { Booking } from "@/models/Booking";
import { toBookingRow } from "@/lib/serialize";
import BookingManager from "@/components/admin/BookingManager";
import { maxEventsPerDay } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ month?: string }> };

export default async function BookingsPage({ searchParams }: Props) {
  const { month: monthParam } = await searchParams;
  const now = new Date();
  const month = monthParam && /^\d{4}-\d{2}$/.test(monthParam)
    ? monthParam
    : `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

  await connectDB();
  const docs = await Booking.find({ date: { $gte: `${month}-01`, $lte: `${month}-31` } })
    .sort({ date: 1 })
    .lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-maroon-700 md:text-3xl">Booking Calendar</h1>
      <p className="text-sm text-maroon-900/60">
        Booked dates show as unavailable on the website quote form (max {maxEventsPerDay()} events per day).
      </p>
      <BookingManager month={month} bookings={docs.map(toBookingRow)} maxPerDay={maxEventsPerDay()} />
    </div>
  );
}
