"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { budgetRanges, eventTypeLabels, themes, type EventType } from "@/data/site";
import { cn, todayISO, whatsappLink } from "@/lib/utils";

type Availability = { status: "idle" | "checking" | "available" | "full" | "error"; message?: string };

const eventTypes = Object.entries(eventTypeLabels) as [EventType, string][];

export default function QuoteForm({
  defaultEvent,
  defaultTheme,
  defaultPackage,
}: {
  defaultEvent?: string;
  defaultTheme?: string;
  defaultPackage?: string;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: defaultEvent && defaultEvent in eventTypeLabels ? defaultEvent : "",
    eventDate: "",
    city: "",
    venue: "",
    guests: "",
    budget: "",
    theme: defaultTheme && themes.some((t) => t.slug === defaultTheme) ? defaultTheme : "",
    message: defaultPackage ? `Interested in the ${defaultPackage} package.` : "",
    website: "", // honeypot — real users never fill this
  });
  const [availability, setAvailability] = useState<Availability>({ status: "idle" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  // Check the date on the booking calendar whenever it changes
  useEffect(() => {
    if (!form.eventDate) {
      setAvailability({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    setAvailability({ status: "checking" });
    fetch(`/api/availability?date=${form.eventDate}`, { signal: controller.signal })
      .then((r) => r.json())
      .then((data: { available?: boolean; error?: string }) => {
        if (data.error) setAvailability({ status: "error", message: data.error });
        else
          setAvailability(
            data.available
              ? { status: "available", message: "Great news — this date is available!" }
              : { status: "full", message: "This date is fully booked. Send the enquiry anyway — we'll try our best or suggest options." }
          );
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setAvailability({ status: "error", message: "Couldn't check availability right now." });
      });
    return () => controller.abort();
  }, [form.eventDate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, guests: form.guests ? Number(form.guests) : undefined }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const waMessage = `Hi Yashraj Events, I'm ${form.name || "interested"}. I'd like decor for a ${
    eventTypeLabels[form.eventType as EventType] ?? "function"
  }${form.eventDate ? ` on ${form.eventDate}` : ""}${form.city ? ` in ${form.city}` : ""}.`;

  if (done) {
    return (
      <div className="card p-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-3xl text-maroon-800">
          ✓
        </span>
        <h3 className="mt-5 text-2xl font-bold text-maroon-700">Thank you, {form.name.split(" ")[0]}!</h3>
        <p className="mt-2 text-maroon-900/70">
          We&apos;ve received your enquiry and will call you within 24 hours with theme ideas and a quote.
        </p>
        <a
          href={whatsappLink(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-6 bg-[#25D366] text-white hover:brightness-95"
        >
          <FaWhatsapp className="text-lg" /> Send reference photos on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-5 p-6 md:grid-cols-2 md:p-8">
      <div>
        <label className="label" htmlFor="name">Your name *</label>
        <input id="name" className="input" required maxLength={100} value={form.name} onChange={update("name")} placeholder="Full name" />
      </div>
      <div>
        <label className="label" htmlFor="phone">Phone / WhatsApp *</label>
        <input id="phone" className="input" required type="tel" maxLength={20} value={form.phone} onChange={update("phone")} placeholder="98765 43210" />
      </div>
      <div>
        <label className="label" htmlFor="email">Email</label>
        <input id="email" className="input" type="email" maxLength={120} value={form.email} onChange={update("email")} placeholder="you@example.com" />
      </div>
      <div>
        <label className="label" htmlFor="eventType">Event type *</label>
        <select id="eventType" className="input" required value={form.eventType} onChange={update("eventType")}>
          <option value="">Select event</option>
          {eventTypes.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="eventDate">Event date *</label>
        <input id="eventDate" className="input" required type="date" min={todayISO()} value={form.eventDate} onChange={update("eventDate")} />
        {availability.status !== "idle" && (
          <p
            className={cn(
              "mt-1.5 text-xs",
              availability.status === "available" && "text-green-700",
              availability.status === "full" && "text-red-700",
              (availability.status === "checking" || availability.status === "error") && "text-maroon-900/60"
            )}
          >
            {availability.status === "checking" ? "Checking availability…" : availability.message}
          </p>
        )}
      </div>
      <div>
        <label className="label" htmlFor="city">City *</label>
        <input id="city" className="input" required maxLength={80} value={form.city} onChange={update("city")} placeholder="e.g. Ahmedabad" />
      </div>
      <div className="md:col-span-2">
        <label className="label" htmlFor="venue">Venue (home / hall / farmhouse name)</label>
        <input id="venue" className="input" maxLength={200} value={form.venue} onChange={update("venue")} placeholder="Venue name or area" />
      </div>
      <div>
        <label className="label" htmlFor="guests">Approx. guests</label>
        <input id="guests" className="input" type="number" min={0} max={100000} value={form.guests} onChange={update("guests")} placeholder="e.g. 200" />
      </div>
      <div>
        <label className="label" htmlFor="budget">Budget</label>
        <select id="budget" className="input" value={form.budget} onChange={update("budget")}>
          <option value="">Select budget</option>
          {budgetRanges.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="label" htmlFor="theme">Preferred theme</label>
        <select id="theme" className="input" value={form.theme} onChange={update("theme")}>
          <option value="">Not sure yet — suggest me</option>
          {themes.map((t) => (
            <option key={t.slug} value={t.slug}>{t.name}</option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="label" htmlFor="message">Tell us more</label>
        <textarea
          id="message"
          className="input min-h-28"
          maxLength={2000}
          value={form.message}
          onChange={update("message")}
          placeholder="Colours you like, things you want (entry gate, swing, neon name…), timing etc."
        />
      </div>

      {/* Honeypot field, hidden from humans */}
      <input type="text" name="website" value={form.website} onChange={update("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {error && <p className="text-sm text-red-700 md:col-span-2">{error}</p>}

      <div className="flex flex-col gap-3 sm:flex-row md:col-span-2">
        <button type="submit" className="btn-maroon flex-1" disabled={submitting}>
          {submitting ? "Sending…" : "Get My Free Quote"}
        </button>
        <a href={whatsappLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn flex-1 bg-[#25D366] text-white hover:brightness-95">
          <FaWhatsapp className="text-lg" /> Send on WhatsApp instead
        </a>
      </div>
    </form>
  );
}
