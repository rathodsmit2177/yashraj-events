import { connectDB } from "@/lib/db";
import { ENQUIRY_STATUSES, Enquiry, type EnquiryStatus } from "@/models/Enquiry";
import { toEnquiryRow } from "@/lib/serialize";
import EnquiryTable from "@/components/admin/EnquiryTable";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ status?: string }> };

export default async function EnquiriesPage({ searchParams }: Props) {
  const { status } = await searchParams;
  const filter = status && ENQUIRY_STATUSES.includes(status as EnquiryStatus) ? { status } : {};

  await connectDB();
  const docs = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(500).lean();

  return (
    <div>
      <h1 className="text-2xl font-bold text-maroon-700 md:text-3xl">Enquiries</h1>
      <p className="text-sm text-maroon-900/60">Quote requests from the website. Update status as you follow up.</p>
      <EnquiryTable enquiries={docs.map(toEnquiryRow)} activeStatus={status ?? "all"} />
    </div>
  );
}
