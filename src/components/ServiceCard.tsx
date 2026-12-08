import Link from "next/link";
import type { Service } from "@/data/site";
import { formatINR } from "@/data/site";
import ImageBox from "./ImageBox";
import ServiceIcon from "./ServiceIcon";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-52 overflow-hidden">
        <ImageBox src={service.image} alt={service.title} className="transition duration-500 group-hover:scale-105" />
        <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient text-xl text-maroon-800 shadow">
          <ServiceIcon icon={service.icon} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-maroon-700">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm text-maroon-900/70">{service.short}</p>
        <div className="mt-5 flex items-center justify-between border-t border-maroon-100 pt-4">
          <span className="text-sm text-maroon-900/60">
            From <strong className="text-maroon-600">{formatINR(service.startingPrice)}</strong>
          </span>
          <span className="text-sm font-semibold text-gold-600 group-hover:underline">View details →</span>
        </div>
      </div>
    </Link>
  );
}
