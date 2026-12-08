import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

export const ENQUIRY_STATUSES = ["new", "contacted", "quote-sent", "confirmed", "completed", "lost"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

const EnquirySchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    email: { type: String, trim: true, lowercase: true, maxlength: 120 },
    eventType: { type: String, required: true },
    eventDate: { type: String, required: true }, // YYYY-MM-DD
    city: { type: String, trim: true, maxlength: 80 },
    venue: { type: String, trim: true, maxlength: 200 },
    guests: { type: Number, min: 0 },
    budget: { type: String },
    theme: { type: String },
    message: { type: String, trim: true, maxlength: 2000 },
    status: { type: String, enum: ENQUIRY_STATUSES, default: "new" },
    quotedAmount: { type: Number, min: 0 },
    adminNotes: { type: String, maxlength: 2000 },
  },
  { timestamps: true }
);

EnquirySchema.index({ status: 1, createdAt: -1 });

export type EnquiryDoc = InferSchemaType<typeof EnquirySchema> & { _id: mongoose.Types.ObjectId };

export const Enquiry = (mongoose.models.Enquiry ??
  mongoose.model("Enquiry", EnquirySchema)) as unknown as Model<EnquiryDoc>;
