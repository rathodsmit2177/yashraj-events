import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of our wedding, engagement, haldi, birthday and baby shower decorations.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Our Gallery" subtitle="A glimpse of the celebrations we've had the joy of decorating." />
      <section className="section">
        <div className="container-x">
          <GalleryGrid />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
