"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { eventTypeLabels, formatINR, themes, type EventType } from "@/data/site";
import type { EnquiryRow } from "@/lib/serialize";
import { cn, formatDate } from "@/lib/utils";

const STATUSES = ["new", "contacted", "quote-sent", "confirmed", "completed", "lost"] as const;

const statusColor: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-amber-100 text-amber-800",
  "quote-sent": "bg-purple-100 text-purple-800",
  confirmed: "bg-green-100 text-green-800",
  completed: "bg-gray-200 text-gray-700",
  lost: "bg-red-100 text-red-700",
};

function waNumber(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? "91" + d : d;
}

export default function EnquiryTable({ enquiries, activeStatus }: { enquiries: EnquiryRow[]; activeStatus: string }) {
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function patch(id: string, body: Record<string, unknown>) {
    setBusy(id);
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setBusy(null);
    if (!res.ok) alert("Update failed");
    router.refresh();
  }

  async function remove(id: string) {
    if (!confirm("Delete this enquiry permanently?")) return;
    setBusy(id);
    await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    setBusy(null);
    router.refresh();
  }

  async function convertToBooking(e: EnquiryRow) {
    setBusy(e.id);
    const res = await fetch("/api/admin/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: e.eventDate,
        clientName: e.name,
        phone: e.phone,
        eventType: e.eventType,
        venue: [e.venue, e.city].filter(Boolean).join(", "),
        totalAmount: e.quotedAmount ?? 0,
        enquiryId: e.id,
      }),
    });
    setBusy(null);
    if (!res.ok) alert("Could not create booking");
    else alert("Added to booking calendar ✓");
    router.refresh();
  }

  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {(["all", ...STATUSES] as const).map((s) => (
          <Link
            key={s}
            href={s === "all" ? "/admin/enquiries" : `/admin/enquiries?status=${s}`}
            className={cn(
              "rounded-full px-4 py-1.5 text-xs font-medium capitalize",
              activeStatus === s ? "bg-maroon-600 text-cream" : "bg-white text-maroon-700 ring-1 ring-maroon-100"
            )}
          >
            {s.replace("-", " ")}
          </Link>
        ))}
      </div>

      {enquiries.length === 0 ? (
        <div className="card p-10 text-center text-sm text-maroon-900/60">No enquiries here.</div>
      ) : (
        <div className="space-y-3">
          {enquiries.map((e) => {
            const open = openId === e.id;
            return (
              <div key={e.id} className={cn("card overflow-hidden", busy === e.id && "opacity-60")}>
                <button
                  onClick={() => setOpenId(open ? null : e.id)}
                  className="grid w-full grid-cols-2 items-center gap-3 p-4 text-left text-sm md:grid-cols-6"
                >
                  <div className="md:col-span-2">
                    <p className="font-semibold text-maroon-800">{e.name}</p>
                    <p className="text-xs text-maroon-900/50">Received {formatDate(e.createdAt.slice(0, 10))}</p>
                  </div>
                  <p className="text-maroon-900/80">{eventTypeLabels[e.eventType as EventType] ?? e.eventType}</p>
                  <p className="font-medium text-maroon-700">{formatDate(e.eventDate)}</p>
                  <p className="hidden text-maroon-900/70 md:block">{e.city}</p>
                  <span className={cn("w-fit rounded-full px-3 py-1 text-xs font-medium capitalize", statusColor[e.status])}>
                    {e.status.replace("-", " ")}
                  </span>
                </button>

                {open && (
                  <div className="grid gap-6 border-t border-maroon-100 bg-cream/50 p-5 text-sm md:grid-cols-2">
                    <dl className="grid grid-cols-3 gap-x-3 gap-y-2">
                      <dt className="text-maroon-900/50">Phone</dt>
                      <dd className="col-span-2">{e.phone}</dd>
                      <dt className="text-maroon-900/50">Email</dt>
                      <dd className="col-span-2">{e.email || "—"}</dd>
                      <dt className="text-maroon-900/50">Venue</dt>
                      <dd className="col-span-2">{[e.venue, e.city].filter(Boolean).join(", ") || "—"}</dd>
                      <dt className="text-maroon-900/50">Guests</dt>
                      <dd className="col-span-2">{e.guests ?? "—"}</dd>
                      <dt className="text-maroon-900/50">Budget</dt>
                      <dd className="col-span-2">{e.budget || "—"}</dd>
                      <dt className="text-maroon-900/50">Theme</dt>
                      <dd className="col-span-2">{themes.find((t) => t.slug === e.theme)?.name || "—"}</dd>
                      <dt className="text-maroon-900/50">Message</dt>
                      <dd className="col-span-2 whitespace-pre-line">{e.message || "—"}</dd>
                    </dl>

                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <a href={`tel:${e.phone}`} className="btn-outline-dark flex-1 py-2">
                          <FaPhoneAlt /> Call
                        </a>
                        <a
                          href={`https://wa.me/${waNumber(e.phone)}?text=${encodeURIComponent(
                            `Hi ${e.name}, thank you for contacting Yashraj Events about your ${
                              eventTypeLabels[e.eventType as EventType] ?? "event"
                            } decoration on ${formatDate(e.eventDate)}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn flex-1 bg-[#25D366] py-2 text-white"
                        >
                          <FaWhatsapp /> WhatsApp
                        </a>
                      </div>

                      <div>
                        <label className="label">Status</label>
                        <select className="input" value={e.status} onChange={(ev) => patch(e.id, { status: ev.target.value })}>
                          {STATUSES.map((s) => (
                            <option key={s} value={s} className="capitalize">{s.replace("-", " ")}</option>
                          ))}
                        </select>
                      </div>

                      <form
                        className="grid grid-cols-3 gap-2"
                        onSubmit={(ev) => {
                          ev.preventDefault();
                          const fd = new FormData(ev.currentTarget);
                          const amount = fd.get("quotedAmount");
                          patch(e.id, {
                            quotedAmount: amount ? Number(amount) : null,
                            adminNotes: String(fd.get("adminNotes") ?? ""),
                          });
                        }}
                      >
                        <div className="col-span-3">
                          <label className="label">Quoted amount (₹)</label>
                          <input name="quotedAmount" type="number" min={0} className="input" defaultValue={e.quotedAmount ?? ""} />
                          {e.quotedAmount ? <p className="mt-1 text-xs text-maroon-900/50">Current: {formatINR(e.quotedAmount)}</p> : null}
                        </div>
                        <div className="col-span-3">
                          <label className="label">Notes</label>
                          <textarea name="adminNotes" className="input min-h-20" defaultValue={e.adminNotes ?? ""} />
                        </div>
                        <button type="submit" className="btn-maroon col-span-3 py-2">Save quote & notes</button>
                      </form>

                      <div className="flex gap-2">
                        <button onClick={() => convertToBooking(e)} className="btn-gold flex-1 py-2" disabled={e.status === "confirmed"}>
                          {e.status === "confirmed" ? "Booked" : "Confirm → Add booking"}
                        </button>
                        <button onClick={() => remove(e.id)} className="btn flex-none border border-red-300 py-2 text-red-700 hover:bg-red-50">
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
