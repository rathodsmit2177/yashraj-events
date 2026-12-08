import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/utils";

export default function CtaBanner() {
  return (
    <section className="royal-pattern">
      <div className="container-x flex flex-col items-center gap-6 py-16 text-center">
        <h2 className="max-w-2xl text-3xl font-bold text-cream md:text-4xl">
          Planning a celebration? <span className="gold-text">Let&apos;s make it royal.</span>
        </h2>
        <p className="max-w-xl text-cream/75">
          Share your date, venue and budget — we&apos;ll suggest themes and send a free quotation.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact#quote" className="btn-gold">
            Get a Free Quote
          </Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <FaWhatsapp className="text-lg" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
