import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ImageBox from "@/components/ImageBox";
import CtaBanner from "@/components/CtaBanner";
import { eventTypeLabels, formatINR, themes } from "@/data/site";

export const metadata: Metadata = {
  title: "Decor Themes",
  description: "Royal Rajasthani, Traditional Gujarati, Floral, Pastel, Boho and kids' birthday decoration themes.",
};

export default function ThemesPage() {
  return (
    <>
      <PageHero title="Decor Themes" subtitle="Choose a style you love — we'll adapt it to your venue and budget." />
      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {themes.map((t) => (
            <article id={t.slug} key={t.slug} className="card group scroll-mt-28 overflow-hidden sm:flex">
              <div className="relative h-56 sm:h-auto sm:w-2/5">
                <ImageBox src={t.image} alt={t.name} className="transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-bold text-maroon-700">{t.name}</h2>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.eventTypes.map((e) => (
                    <span key={e} className="rounded-full bg-maroon-50 px-3 py-1 text-xs text-maroon-600">
                      {eventTypeLabels[e]}
                    </span>
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm text-maroon-900/70">{t.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm">
                    From <strong className="text-maroon-600">{formatINR(t.startingPrice)}</strong>
                  </span>
                  <Link href={`/contact?theme=${t.slug}#quote`} className="text-sm font-semibold text-gold-600 hover:underline">
                    Enquire →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
