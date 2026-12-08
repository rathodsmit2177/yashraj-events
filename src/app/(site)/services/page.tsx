import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import CtaBanner from "@/components/CtaBanner";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Decoration Services",
  description: "Wedding, engagement, haldi, mehendi, birthday, baby shower, anniversary and housewarming decoration.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Decoration Services"
        subtitle="Every function, every budget — beautifully decorated by one trusted team."
      />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
