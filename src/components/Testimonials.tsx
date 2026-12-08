import { FaQuoteLeft, FaStar } from "react-icons/fa";
import { testimonials } from "@/data/site";
import SectionTitle from "./SectionTitle";

export default function Testimonials() {
  return (
    <section className="section bg-maroon-50/60">
      <div className="container-x">
        <SectionTitle eyebrow="Happy Clients" title="What Families Say" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="card relative p-8">
              <FaQuoteLeft className="text-3xl text-gold-400/60" />
              <blockquote className="mt-4 text-sm leading-relaxed text-maroon-900/80">{t.message}</blockquote>
              <div className="mt-5 flex gap-1 text-gold-500">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <FaStar key={j} />
                ))}
              </div>
              <figcaption className="mt-3">
                <p className="font-semibold text-maroon-700">{t.name}</p>
                <p className="text-xs uppercase tracking-wider text-maroon-900/50">{t.event}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
