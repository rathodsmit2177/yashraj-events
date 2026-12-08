import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Enquiry } from "@/models/Enquiry";
import { Booking } from "@/models/Booking";
import { eventTypeLabels, formatINR, type EventType } from "@/data/site";
import { formatDate, todayISO } from "@/lib/utils";
import { toBookingRow, toEnquiryRow } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await connectDB();
  const today = todayISO();
  const in7 = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const monthStart = today.slice(0, 8) + "01";

  const [newCount, totalEnquiries, upcomingCount, monthBookings, latestRaw, weekRaw] = await Promise.all([
    Enquiry.countDocuments({ status: "new" }),
    Enquiry.countDocuments(),
    Booking.countDocuments({ date: { $gte: today }, status: "booked" }),
    Booking.find({ date: { $gte: monthStart }, status: { $ne: "cancelled" } }).lean(),
    Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
    Booking.find({ date: { $gte: today, $lte: in7 }, status: "booked" }).sort({ date: 1 }).lean(),
  ]);

  const latest = latestRaw.map(toEnquiryRow);
  const thisWeek = weekRaw.map(toBookingRow);
  const monthRevenue = monthBookings.reduce((sum, b) => sum + (b.totalAmount ?? 0), 0);
  const pendingBalance = monthBookings.reduce((sum, b) => sum + ((b.totalAmount ?? 0) - (b.advancePaid ?? 0)), 0);

  const stats = [
    { label: "New enquiries", value: newCount, href: "/admin/enquiries?status=new" },
    { label: "Total enquiries", value: totalEnquiries, href: "/admin/enquiries" },
    { label: "Upcoming bookings", value: upcomingCount, href: "/admin/bookings" },
    { label: "Booked value (this month+)", value: formatINR(monthRevenue), href: "/admin/bookings" },
    { label: "Balance to collect", value: formatINR(pendingBalance), href: "/admin/bookings" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-maroon-700 md:text-3xl">Dashboard</h1>
      <p className="text-sm text-maroon-900/60">Welcome back! Here&apos;s what&apos;s happening.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card p-5 transition hover:shadow-md">
            <p className="text-xs uppercase tracking-wider text-maroon-900/50">{s.label}</p>
            <p className="mt-2 font-serif text-2xl font-bold text-maroon-700">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-maroon-700">Latest enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm text-gold-600 hover:underline">View all</Link>
          </div>
          {latest.length === 0 ? (
            <p className="text-sm text-maroon-900/60">No enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-maroon-100">
              {latest.map((e) => (
                <li key={e.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium text-maroon-800">{e.name}</p>
                    <p className="text-maroon-900/60">
                      {eventTypeLabels[e.eventType as EventType] ?? e.eventType} · {formatDate(e.eventDate)}
                    </p>
                  </div>
                  <span className="rounded-full bg-maroon-50 px-3 py-1 text-xs capitalize text-maroon-600">{e.status.replace("-", " ")}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-maroon-700">Events in the next 7 days</h2>
            <Link href="/admin/bookings" className="text-sm text-gold-600 hover:underline">Calendar</Link>
          </div>
          {thisWeek.length === 0 ? (
            <p className="text-sm text-maroon-900/60">No events this week.</p>
          ) : (
            <ul className="divide-y divide-maroon-100">
              {thisWeek.map((b) => (
                <li key={b.id} className="flex items-center justify-between py-3 text-sm">
                  <div>
                    <p className="font-medium text-maroon-800">{b.clientName}</p>
                    <p className="text-maroon-900/60">
                      {eventTypeLabels[b.eventType as EventType] ?? b.eventType}
                      {b.venue ? ` · ${b.venue}` : ""}
                    </p>
                  </div>
                  <span className="font-semibold text-maroon-600">{formatDate(b.date)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
