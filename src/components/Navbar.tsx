"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/themes", label: "Themes" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open ? "bg-maroon-800/95 shadow-lg backdrop-blur" : "bg-gradient-to-b from-black/50 to-transparent"
      )}
    >
      <nav className="container-x flex h-20 items-center justify-between">
        <Logo />

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "text-sm font-medium uppercase tracking-wider transition hover:text-gold-300",
                  isActive(l.href) ? "text-gold-300" : "text-cream/90"
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/contact#quote" className="btn-gold hidden lg:inline-flex">
          Get a Free Quote
        </Link>

        <button
          className="text-2xl text-cream lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold-500/20 bg-maroon-800 lg:hidden">
          <ul className="container-x flex flex-col py-4">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    "block py-3 text-sm font-medium uppercase tracking-wider",
                    isActive(l.href) ? "text-gold-300" : "text-cream"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link href="/contact#quote" className="btn-gold w-full">
                Get a Free Quote
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
