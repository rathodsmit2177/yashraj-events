import Link from "next/link";
import { FaCheck } from "react-icons/fa";
import { formatINR, type Package } from "@/data/site";
import { cn } from "@/lib/utils";

export default function PackageCard({ pkg }: { pkg: Package }) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-2xl p-8 transition duration-300 hover:-translate-y-1",
        pkg.popular
          ? "bg-royal-gradient text-cream shadow-2xl ring-2 ring-gold-400 lg:scale-105"
          : "bg-white text-maroon-900 shadow-sm ring-1 ring-maroon-100"
      )}
    >
      {pkg.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-gradient px-4 py-1 text-xs font-bold uppercase tracking-wider text-maroon-900">
          Most Popular
        </span>
      )}
      <h3 className={cn("text-2xl font-bold", pkg.popular ? "text-gold-300" : "text-maroon-700")}>{pkg.name}</h3>
      <p className={cn("mt-1 text-sm", pkg.popular ? "text-cream/70" : "text-maroon-900/60")}>{pkg.tagline}</p>
      <p className="mt-6">
        <span className="text-xs uppercase tracking-wider opacity-70">Starting from</span>
        <span className={cn("block font-serif text-4xl font-bold", pkg.popular ? "gold-text" : "text-maroon-600")}>
          {formatINR(pkg.price)}
        </span>
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        {pkg.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <FaCheck className="mt-0.5 shrink-0 text-gold-500" />
            {f}
          </li>
        ))}
      </ul>
      <Link
        href={`/contact?package=${encodeURIComponent(pkg.name)}#quote`}
        className={cn("mt-8 w-full", pkg.popular ? "btn-gold" : "btn-outline-dark")}
      >
        Enquire Now
      </Link>
    </div>
  );
}
