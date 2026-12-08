import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ImageBox from "@/components/ImageBox";
import SectionTitle from "@/components/SectionTitle";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Yashraj Events — a decoration studio for weddings, engagements, birthdays and family functions.",
};

const values = [
  { title: "Creative designs", text: "Every setup is designed around your theme, venue and photos you love." },
  { title: "Quality materials", text: "Fresh flowers, rich fabrics, sturdy frames and safe lighting." },
  { title: "On-time setup", text: "Our team reaches early so everything is ready before your guests arrive." },
  { title: "Honest pricing", text: "Clear quotations with no hidden charges — choose what fits your budget." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Yashraj Events" subtitle="Decorating celebrations with tradition, colour and care." />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative h-80 overflow-hidden rounded-2xl shadow-xl md:h-[28rem]">
            <ImageBox src="" alt="Our founder and team" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-maroon-700">Our Story</h2>
            {/* TODO: write your real story */}
            <p className="mt-4 leading-relaxed text-maroon-900/75">
              Yashraj Events started with a simple belief — every family celebration deserves to look beautiful,
              whatever the budget. What began with small home functions has grown into a full decoration team handling
              weddings, engagements, birthdays and festive events.
            </p>
            <p className="mt-4 leading-relaxed text-maroon-900/75">
              We handle everything from design to setup and removal, so you can focus on enjoying the moment with your
              loved ones.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {siteConfig.stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-white p-4 text-center ring-1 ring-maroon-100">
                  <p className="gold-text font-serif text-3xl font-bold">{s.value}</p>
                  <p className="text-xs uppercase tracking-wider text-maroon-900/60">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section royal-pattern">
        <div className="container-x">
          <SectionTitle eyebrow="Why Choose Us" title="The Yashraj Promise" light />
          <div className="grid gap-6 md:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-gold-500/30 bg-maroon-900/40 p-6 text-center">
                <span className="text-2xl text-gold-400">✦</span>
                <h3 className="mt-3 text-lg text-gold-200">{v.title}</h3>
                <p className="mt-2 text-sm text-cream/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
