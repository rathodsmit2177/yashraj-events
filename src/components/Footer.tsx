import Link from "next/link";
import { FaEnvelope, FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaYoutube } from "react-icons/fa";
import Logo from "./Logo";
import { services, siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="royal-pattern text-cream/85">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-cream/70">{siteConfig.description}</p>
          <div className="mt-6 flex gap-3">
            {[
              { href: siteConfig.social.instagram, icon: FaInstagram, label: "Instagram" },
              { href: siteConfig.social.facebook, icon: FaFacebookF, label: "Facebook" },
              { href: siteConfig.social.youtube, icon: FaYoutube, label: "YouTube" },
              { href: whatsappLink(), icon: FaWhatsapp, label: "WhatsApp" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/50 text-gold-300 transition hover:bg-gold-400 hover:text-maroon-900"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-lg text-gold-300">Decor Services</h4>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-gold-300">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg text-gold-300">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              ["/themes", "Decor Themes"],
              ["/packages", "Packages & Pricing"],
              ["/gallery", "Gallery"],
              ["/about", "About Us"],
              ["/contact#quote", "Get a Quote"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-gold-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-lg text-gold-300">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <FaPhoneAlt className="mt-1 shrink-0 text-gold-400" />
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a>
            </li>
            <li className="flex gap-3">
              <FaEnvelope className="mt-1 shrink-0 text-gold-400" />
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-gold-400" />
              <span>{siteConfig.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold-500/20">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Crafted with love in Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
