import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PackageCard from "@/components/PackageCard";
import CtaBanner from "@/components/CtaBanner";
import { packages } from "@/data/site";

export const metadata: Metadata = {
  title: "Packages & Pricing",
  description: "Decoration packages for home functions, engagements and weddings.",
};

const addOns = [
  "Fresh flower upgrade",
  "Neon name sign",
  "Cold pyro / sparkular entry",
  "Dry-ice / fog entry",
  "Photo booth with props",
  "Extra entry gate",
  "Car decoration",
  "Bride / groom entry umbrella or phoolon ki chadar",
];

const faqs = [
  {
    q: "How much advance do I need to pay?",
    a: "A small advance confirms your date on our calendar. The balance is paid on or before the event day.",
  },
  { q: "Do you decorate at home?", a: "Yes — homes, society halls, banquets, farmhouses, lawns and hotels." },
  { q: "Is setup and removal included?", a: "Yes, our team sets up before the event and removes everything after." },
  { q: "Can I customise a package?", a: "Absolutely. Share your theme or reference photos and we'll tailor the quote." },
  { q: "How early should I book?", a: "Weddings: 1–3 months ahead. Birthdays and small functions: 1–2 weeks is usually enough." },
];

export default function PackagesPage() {
  return (
    <>
      <PageHero title="Packages & Pricing" subtitle="Transparent starting prices. Every package can be customised." />
      <section className="section">
        <div className="container-x grid items-center gap-8 lg:grid-cols-3">
          {packages.map((p) => (
            <PackageCard key={p.name} pkg={p} />
          ))}
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-maroon-700">Popular Add-ons</h2>
            <p className="mt-2 text-maroon-900/65">Make it extra special — ask for these in your quote.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {addOns.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-lg bg-cream p-3 text-sm ring-1 ring-maroon-100">
                  <span className="text-gold-500">✦</span> {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-maroon-700">FAQs</h2>
            <div className="mt-6 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-lg bg-cream p-4 ring-1 ring-maroon-100">
                  <summary className="cursor-pointer list-none font-medium text-maroon-700">
                    <span className="mr-2 text-gold-500 group-open:hidden">+</span>
                    <span className="mr-2 hidden text-gold-500 group-open:inline">−</span>
                    {f.q}
                  </summary>
                  <p className="mt-2 text-sm text-maroon-900/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
