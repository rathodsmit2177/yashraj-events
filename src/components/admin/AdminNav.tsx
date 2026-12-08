"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LuCalendarDays, LuInbox, LuLayoutDashboard, LuLogOut } from "react-icons/lu";
import { GiCrown } from "react-icons/gi";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard", icon: LuLayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: LuInbox },
  { href: "/admin/bookings", label: "Bookings", icon: LuCalendarDays },
];

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <aside className="royal-pattern flex shrink-0 flex-col text-cream md:min-h-screen md:w-60">
      <div className="flex items-center gap-2 border-b border-gold-500/20 p-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-gradient text-maroon-800">
          <GiCrown />
        </span>
        <div className="leading-tight">
          <p className="font-serif font-bold">Yashraj Events</p>
          <p className="text-[10px] uppercase tracking-widest text-gold-300">Admin</p>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto p-3 md:flex-1 md:flex-col">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm transition",
                active ? "bg-gold-gradient font-semibold text-maroon-900" : "hover:bg-white/10"
              )}
            >
              <Icon className="text-lg" /> {label}
            </Link>
          );
        })}
      </nav>
      <div className="flex border-t border-gold-500/20 p-3 md:block">
        <Link href="/" target="_blank" className="block rounded-lg px-4 py-2 text-sm text-cream/70 hover:bg-white/10">
          View website ↗
        </Link>
        <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm text-cream/70 hover:bg-white/10">
          <LuLogOut /> Log out
        </button>
      </div>
    </aside>
  );
}
