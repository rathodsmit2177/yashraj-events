import type { Metadata } from "next";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import PageHero from "@/components/PageHero";
import QuoteForm from "@/components/QuoteForm";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Free Quote",
  description: "Get a free decoration quote from Yashraj Events. Share your event date, venue and budget.",
};

type Props = { searchParams: Promise<{ event?: string; theme?: string; package?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { event, theme, package: pkg } = await searchParams;

  const contacts = [
    { icon: FaPhoneAlt, label: "Call us", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: FaWhatsapp, label: "WhatsApp", value: siteConfig.phone, href: whatsappLink() },
    { icon: FaEnvelope, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: FaMapMarkerAlt, label: "Studio", value: siteConfig.address },
    { icon: FaClock, label: "Hours", value: siteConfig.hours },
  ];

  return (
    <>
      <PageHero title="Get a Free Quote" subtitle="Tell us about your celebration — we'll reply within 24 hours." crumb="Contact" />

      <section id="quote" className="section scroll-mt-20">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuoteForm defaultEvent={event} defaultTheme={theme} defaultPackage={pkg} />
          </div>

          <aside className="space-y-4">
            {contacts.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-gradient text-maroon-800">
                    <Icon />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wider text-maroon-900/50">{label}</span>
                    <span className="block text-sm font-medium text-maroon-800">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card flex items-center gap-4 p-4 transition hover:shadow-md">
                  {content}
                </a>
              ) : (
                <div key={label} className="card flex items-center gap-4 p-4">
                  {content}
                </div>
              );
            })}
          </aside>
        </div>
      </section>

      {siteConfig.mapEmbedUrl && (
        <section className="pb-16">
          <div className="container-x">
            <iframe
              src={siteConfig.mapEmbedUrl}
              title="Yashraj Events location"
              className="h-80 w-full rounded-2xl border-0 shadow"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      )}
    </>
  );
}
