import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import SectionTitle from "@/components/SectionTitle";
import ServiceCard from "@/components/ServiceCard";
import PackageCard from "@/components/PackageCard";
import GalleryGrid from "@/components/GalleryGrid";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import ImageBox from "@/components/ImageBox";
import { formatINR, packages, processSteps, services, siteConfig, themes } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      {/* Stats strip */}
      <section className="bg-maroon-700">
        <div className="container-x grid grid-cols-2 gap-6 py-10 text-center md:grid-cols-4">
          {siteConfig.stats.map((s) => (
            <div key={s.label}>
              <p className="gold-text font-serif text-3xl font-bold md:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-cream/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About short */}
      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-2xl shadow-xl md:h-[28rem]">
            <ImageBox src="" alt="Yashraj Events decor team at work" />
            <div className="absolute inset-3 rounded-xl border border-gold-400/50" />
          </div>
          <div>
            <p className="ornament mb-3 justify-start text-xs font-semibold uppercase tracking-[0.3em] before:hidden">
              Welcome to Yashraj Events
            </p>
            <h2 className="text-3xl font-bold text-maroon-700 md:text-4xl">
              We turn your venue into a <span className="gold-text">royal celebration</span>
            </h2>
            <p className="mt-5 leading-relaxed text-maroon-900/75">
              Yashraj Events is a decoration studio for weddings, engagements, birthdays and every family function in
              between. We design the theme, bring the flowers, fabrics, lights and props, set everything up on time —
              and take it all down after the celebration.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-maroon-900/80 sm:grid-cols-2">
              {["Custom themes for every budget", "Fresh & artificial florals", "On-time setup & removal", "Home, hall, farmhouse & lawn"].map(
                (p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="text-gold-500">✦</span> {p}
                  </li>
                )
              )}
            </ul>
            <Link href="/about" className="btn-maroon mt-8">
              Know More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionTitle
            eyebrow="What We Decorate"
            title="Decoration Services"
            subtitle="From an intimate home birthday to a grand wedding — one team for all your decor."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="section royal-pattern">
        <div className="container-x">
          <SectionTitle eyebrow="Pick Your Style" title="Popular Decor Themes" light />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {themes.slice(0, 4).map((t) => (
              <Link
                key={t.slug}
                href={`/themes#${t.slug}`}
                className="group relative h-72 overflow-hidden rounded-2xl ring-1 ring-gold-500/30"
              >
                <ImageBox src={t.image} alt={t.name} className="transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-900 via-maroon-900/30 to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <h3 className="text-xl text-cream">{t.name}</h3>
                  <p className="mt-1 text-xs text-gold-300">From {formatINR(t.startingPrice)}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/themes" className="btn-outline">
              See All Themes
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="How It Works" title="Simple 4-Step Booking" />
          <div className="grid gap-6 md:grid-cols-4">
            {processSteps.map((step, i) => (
              <div key={step.title} className="card relative p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-gradient font-serif text-xl font-bold text-maroon-800">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-maroon-700">{step.title}</h3>
                <p className="mt-2 text-sm text-maroon-900/70">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section bg-white">
        <div className="container-x">
          <SectionTitle
            eyebrow="Packages"
            title="Decor Packages"
            subtitle="Starting prices — every package can be customised to your venue and theme."
          />
          <div className="grid items-center gap-8 lg:grid-cols-3">
            {packages.map((p) => (
              <PackageCard key={p.name} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="section">
        <div className="container-x">
          <SectionTitle eyebrow="Our Work" title="Recent Decorations" />
          <GalleryGrid limit={8} />
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn-maroon">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
