// Plain shapes passed from server components to client components

export interface EnquiryRow {
  id: string;
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  city?: string;
  venue?: string;
  guests?: number;
  budget?: string;
  theme?: string;
  message?: string;
  status: string;
  quotedAmount?: number;
  adminNotes?: string;
  createdAt: string;
}

export interface BookingRow {
  id: string;
  date: string;
  clientName: string;
  phone?: string;
  eventType: string;
  venue?: string;
  totalAmount: number;
  advancePaid: number;
  notes?: string;
  status: string;
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export function toEnquiryRow(d: any): EnquiryRow {
  return {
    id: String(d._id),
    name: d.name,
    phone: d.phone,
    email: d.email ?? undefined,
    eventType: d.eventType,
    eventDate: d.eventDate,
    city: d.city ?? undefined,
    venue: d.venue ?? undefined,
    guests: d.guests ?? undefined,
    budget: d.budget ?? undefined,
    theme: d.theme ?? undefined,
    message: d.message ?? undefined,
    status: d.status,
    quotedAmount: d.quotedAmount ?? undefined,
    adminNotes: d.adminNotes ?? undefined,
    createdAt: new Date(d.createdAt).toISOString(),
  };
}

export function toBookingRow(d: any): BookingRow {
  return {
    id: String(d._id),
    date: d.date,
    clientName: d.clientName,
    phone: d.phone ?? undefined,
    eventType: d.eventType,
    venue: d.venue ?? undefined,
    totalAmount: d.totalAmount ?? 0,
    advancePaid: d.advancePaid ?? 0,
    notes: d.notes ?? undefined,
    status: d.status,
  };
}
