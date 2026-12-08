"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { eventTypeLabels, formatINR, type EventType } from "@/data/site";
import type { BookingRow } from "@/lib/serialize";
import { cn, formatDate, todayISO } from "@/lib/utils";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function shiftMonth(month: string, delta: number) {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function BookingManager({
  month,
  bookings,
  maxPerDay,
}: {
  month: string;
  bookings: BookingRow[];
  maxPerDay: number;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const today = todayISO();

  const [year, mon] = month.split("-").map(Number);
  const daysInMonth = new Date(year, mon, 0).getDate();
  const firstWeekday = (new Date(year, mon - 1, 1).getDay() + 6) % 7; // Monday = 0
  const monthLabel = new Date(year, mon - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  const byDate = useMemo(() => {
    const map: Record<string, BookingRow[]> = {};
    for (const b of bookings) (map[b.date] ??= []).push(b);
    return map;
  }, [bookings]);

  const active = (list: BookingRow[] = []) => list.filter((b) => b.status !== "cancelled");

  async function addBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSaving(true);
    const res = await fetch("/api/admin/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: fd.get("date"),
        clientName: fd.get("clientName"),
        phone: fd.get("phone"),
        eventType: fd.get("eventType"),
        venue: fd.get("venue"),
        totalAmount: Number(fd.get("totalAmount") || 0),
        advancePaid: Number(fd.get("advancePaid") || 0),
        notes: fd.get("notes"),
      }),
    });
    setSaving(false);
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      alert(data.error || "Could not save booking");
      return;
    }
    form.reset();
    router.refresh();
  }

  async function update(id: string, body: Record<string, unknown>) {
    await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Delete this booking?")) return;
    await fetch(`/api/admin/bookings/${id}`, { method: "DELETE" });
    router.refresh();
  }

  const list = selected ? byDate[selected] ?? [] : bookings;

  return (
    <div className="mt-6 grid gap-6 xl:grid-cols-3">
      {/* Calendar */}
      <section className="card p-5 xl:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <Link href={`/admin/bookings?month=${shiftMonth(month, -1)}`} className="rounded-full p-2 hover:bg-maroon-50" aria-label="Previous month">
            <FaChevronLeft />
          </Link>
          <h2 className="font-serif text-xl font-semibold text-maroon-700">{monthLabel}</h2>
          <Link href={`/admin/bookings?month=${shiftMonth(month, 1)}`} className="rounded-full p-2 hover:bg-maroon-50" aria-label="Next month">
            <FaChevronRight />
          </Link>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase text-maroon-900/50">
          {WEEKDAYS.map((d) => (
            <div key={d} className="py-2">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstWeekday }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const date = `${month}-${String(day).padStart(2, "0")}`;
            const count = active(byDate[date]).length;
            const full = count >= maxPerDay;
            return (
              <button
                key={date}
                onClick={() => setSelected(selected === date ? null : date)}
                className={cn(
                  "flex aspect-square flex-col items-center justify-center rounded-lg border text-sm transition",
                  selected === date ? "border-gold-500 ring-2 ring-gold-300" : "border-maroon-100",
                  full ? "bg-maroon-600 text-cream" : count > 0 ? "bg-gold-100 text-maroon-800" : "bg-white hover:bg-maroon-50",
                  date === today && "font-bold underline"
                )}
              >
                {day}
                {count > 0 && <span className="text-[10px]">{count} event{count > 1 ? "s" : ""}</span>}
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex gap-4 text-xs text-maroon-900/60">
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-gold-100" /> Partly booked</span>
          <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-maroon-600" /> Fully booked</span>
        </div>
      </section>

      {/* Add booking */}
      <section className="card p-5">
        <h2 className="mb-4 text-lg font-semibold text-maroon-700">Add booking</h2>
        <form onSubmit={addBooking} className="space-y-3" key={selected ?? "none"}>
          <input name="date" type="date" required className="input" defaultValue={selected ?? ""} />
          <input name="clientName" required placeholder="Client name" className="input" />
          <input name="phone" placeholder="Phone" className="input" />
          <select name="eventType" required className="input" defaultValue="">
            <option value="" disabled>Event type</option>
            {Object.entries(eventTypeLabels).map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
          <input name="venue" placeholder="Venue" className="input" />
          <div className="grid grid-cols-2 gap-2">
            <input name="totalAmount" type="number" min={0} placeholder="Total ₹" className="input" />
            <input name="advancePaid" type="number" min={0} placeholder="Advance ₹" className="input" />
          </div>
          <textarea name="notes" placeholder="Notes (theme, timing…)" className="input min-h-16" />
          <button className="btn-maroon w-full" disabled={saving}>{saving ? "Saving…" : "Save booking"}</button>
        </form>
      </section>

      {/* Booking list */}
      <section className="card p-5 xl:col-span-3">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-maroon-700">
            {selected ? `Bookings on ${formatDate(selected)}` : `All bookings in ${monthLabel}`}
          </h2>
          {selected && (
            <button onClick={() => setSelected(null)} className="text-sm text-gold-600 hover:underline">Show whole month</button>
          )}
        </div>
        {list.length === 0 ? (
          <p className="text-sm text-maroon-900/60">No bookings.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="text-xs uppercase text-maroon-900/50">
                <tr>
                  <th className="py-2">Date</th>
                  <th>Client</th>
                  <th>Event</th>
                  <th>Venue</th>
                  <th>Total</th>
                  <th>Advance</th>
                  <th>Balance</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody className="divide-y divide-maroon-100">
                {list.map((b) => (
                  <tr key={b.id} className={cn(b.status === "cancelled" && "opacity-50")}>
                    <td className="py-3 font-medium">{formatDate(b.date)}</td>
                    <td>
                      {b.clientName}
                      {b.phone && <span className="block text-xs text-maroon-900/50">{b.phone}</span>}
                    </td>
                    <td>{eventTypeLabels[b.eventType as EventType] ?? b.eventType}</td>
                    <td className="max-w-40 truncate">{b.venue || "—"}</td>
                    <td>{formatINR(b.totalAmount)}</td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        defaultValue={b.advancePaid}
                        className="w-24 rounded border border-maroon-100 px-2 py-1"
                        onBlur={(e) => {
                          const v = Number(e.target.value);
                          if (v !== b.advancePaid) update(b.id, { advancePaid: v });
                        }}
                      />
                    </td>
                    <td className={cn(b.totalAmount - b.advancePaid > 0 ? "text-red-700" : "text-green-700")}>
                      {formatINR(Math.max(0, b.totalAmount - b.advancePaid))}
                    </td>
                    <td>
                      <select
                        value={b.status}
                        onChange={(e) => update(b.id, { status: e.target.value })}
                        className="rounded border border-maroon-100 px-2 py-1 capitalize"
                      >
                        {["booked", "completed", "cancelled"].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button onClick={() => remove(b.id)} className="text-xs text-red-700 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
