import Link from "next/link";
import { GiCrown } from "react-icons/gi";

export default function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2" aria-label="Yashraj Events home">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-gradient text-maroon-800 shadow-md">
        <GiCrown className="h-5 w-5" />
      </span>
      <span className="leading-tight">
        <span className={`block font-serif text-xl font-bold tracking-wide ${light ? "text-cream" : "text-maroon-700"}`}>
          Yashraj
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.35em] text-gold-400">Events</span>
      </span>
    </Link>
  );
}
