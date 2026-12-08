import Link from "next/link";

export default function PageHero({ title, subtitle, crumb }: { title: string; subtitle?: string; crumb?: string }) {
  return (
    <section className="royal-pattern relative pb-16 pt-36 text-center">
      <div className="container-x">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold-300/80">
          <Link href="/" className="hover:text-gold-200">
            Home
          </Link>{" "}
          / {crumb ?? title}
        </p>
        <h1 className="text-4xl font-bold text-cream md:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-cream/75">{subtitle}</p>}
        <div className="ornament mt-6 text-lg">✦</div>
      </div>
    </section>
  );
}
