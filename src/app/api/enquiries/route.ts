import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Enquiry } from "@/models/Enquiry";
import { eventTypeLabels, themes } from "@/data/site";
import { isValidDateString, isValidIndianPhone } from "@/lib/utils";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Public: customer submits the quote form
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Bots fill the hidden honeypot field — pretend success, store nothing
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const phone = str(body.phone, 20);
  const eventType = str(body.eventType, 40);
  const eventDate = str(body.eventDate, 10);
  const city = str(body.city, 80);

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!isValidIndianPhone(phone)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (!(eventType in eventTypeLabels)) return NextResponse.json({ error: "Please select an event type." }, { status: 400 });
  if (!isValidDateString(eventDate)) return NextResponse.json({ error: "Please select a valid event date." }, { status: 400 });
  if (!city) return NextResponse.json({ error: "Please enter your city." }, { status: 400 });

  const theme = str(body.theme, 60);
  const guests = typeof body.guests === "number" && body.guests >= 0 ? Math.floor(body.guests) : undefined;

  try {
    await connectDB();
    await Enquiry.create({
      name,
      phone,
      email: str(body.email, 120) || undefined,
      eventType,
      eventDate,
      city,
      venue: str(body.venue, 200) || undefined,
      guests,
      budget: str(body.budget, 60) || undefined,
      theme: themes.some((t) => t.slug === theme) ? theme : undefined,
      message: str(body.message, 2000) || undefined,
    });
    // TODO: send an email / WhatsApp notification to the owner here (e.g. Resend, Nodemailer)
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Enquiry create failed", err);
    return NextResponse.json({ error: "Could not save your enquiry. Please WhatsApp us instead." }, { status: 500 });
  }
}
