import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaCheck, FaWhatsapp } from "react-icons/fa";
import PageHero from "@/components/PageHero";
import ImageBox from "@/components/ImageBox";
import SectionTitle from "@/components/SectionTitle";
import { eventTypeLabels, formatINR, gallery, services, themes } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.short };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedThemes = themes.filter((t) => t.eventTypes.includes(service.eventType));
  const photos = gallery.filter((g) => g.eventType === service.eventType).slice(0, 4);

  return (
    <>
      <PageHero title={service.title} subtitle={service.short} crumb="Services" />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="relative h-72 overflow-hidden rounded-2xl shadow-lg md:h-96">
              <ImageBox src={service.image} alt={service.title} priority sizes="(max-width:1024px) 100vw, 60vw" />
            </div>
            <h2 className="mt-8 text-2xl font-bold text-maroon-700">About this decor</h2>
            <p className="mt-3 leading-relaxed text-maroon-900/75">{service.description}</p>

            <h3 className="mt-8 text-xl font-semibold text-maroon-700">What&apos;s included</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="flex items-center gap-3 rounded-lg bg-white p-3 text-sm shadow-sm ring-1 ring-maroon-100">
                  <FaCheck className="text-gold-500" /> {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-2">
            <div className="card sticky top-28 p-8">
              <p className="text-xs uppercase tracking-wider text-maroon-900/50">Starting from</p>
              <p className="gold-text font-serif text-4xl font-bold">{formatINR(service.startingPrice)}</p>
              <p className="mt-3 text-sm text-maroon-900/65">
                Final price depends on venue size, theme, flowers (fresh / artificial) and add-ons.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link href={`/contact?event=${service.eventType}#quote`} className="btn-maroon">
                  Get a Free Quote
                </Link>
                <a
                  href={whatsappLink(`Hi Yashraj Events, I'm interested in ${service.title}. Please share details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-[#25D366] text-white hover:brightness-95"
                >
                  <FaWhatsapp className="text-lg" /> Ask on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {relatedThemes.length > 0 && (
        <section className="section bg-white">
          <div className="container-x">
            <SectionTitle eyebrow="Themes" title={`Themes for ${eventTypeLabels[service.eventType]}`} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedThemes.map((t) => (
                <div key={t.slug} className="card overflow-hidden">
                  <div className="relative h-44">
                    <ImageBox src={t.image} alt={t.name} />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-maroon-700">{t.name}</h3>
                    <p className="mt-1 text-sm text-maroon-900/65">{t.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {photos.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionTitle eyebrow="Gallery" title="Recent Work" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {photos.map((p) => (
                <div key={p.id} className="relative aspect-square overflow-hidden rounded-xl">
                  <ImageBox src={p.image} alt={p.title} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
