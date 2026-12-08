"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { heroSlides } from "@/data/site";
import ImageBox from "./ImageBox";
import { cn } from "@/lib/utils";

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const total = heroSlides.length;

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 6000);
    return () => clearInterval(t);
  }, [total]);

  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);

  return (
    <section className="relative h-[100svh] min-h-[600px] overflow-hidden">
      {heroSlides.map((slide, i) => (
        <div
          key={i}
          className={cn("absolute inset-0 transition-opacity duration-1000", i === index ? "opacity-100" : "opacity-0")}
          aria-hidden={i !== index}
        >
          <ImageBox src={slide.image} alt={slide.title} priority={i === 0} sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/90 via-maroon-900/60 to-maroon-900/30" />
        </div>
      ))}

      <div className="container-x relative z-10 flex h-full flex-col justify-center">
        <div key={index} className="max-w-2xl animate-fade-up">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-gold-300">
            Yashraj Events · Decor Specialists
          </p>
          <h1 className="text-4xl font-bold leading-tight text-cream sm:text-5xl md:text-6xl">
            {heroSlides[index].title}
          </h1>
          <p className="mt-5 text-lg text-cream/80">{heroSlides[index].subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/contact#quote" className="btn-gold">
              Get a Free Quote
            </Link>
            <Link href="/gallery" className="btn-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous slide" className="text-gold-300 hover:text-gold-100">
          <FaChevronLeft />
        </button>
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={cn("h-2 rounded-full transition-all", i === index ? "w-8 bg-gold-400" : "w-2 bg-cream/50")}
          />
        ))}
        <button onClick={() => go(1)} aria-label="Next slide" className="text-gold-300 hover:text-gold-100">
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
