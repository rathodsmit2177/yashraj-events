import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const BookingSchema = new Schema(
  {
    date: { type: String, required: true, index: true }, // YYYY-MM-DD
    clientName: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    eventType: { type: String, required: true },
    venue: { type: String, trim: true },
    totalAmount: { type: Number, min: 0, default: 0 },
    advancePaid: { type: Number, min: 0, default: 0 },
    notes: { type: String, maxlength: 2000 },
    enquiryId: { type: Schema.Types.ObjectId, ref: "Enquiry" },
    status: { type: String, enum: ["booked", "completed", "cancelled"], default: "booked" },
  },
  { timestamps: true }
);

export type BookingDoc = InferSchemaType<typeof BookingSchema> & { _id: mongoose.Types.ObjectId };

export const Booking = (mongoose.models.Booking ??
  mongoose.model("Booking", BookingSchema)) as unknown as Model<BookingDoc>;
