import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/utils";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-3xl text-white shadow-xl transition hover:scale-110"
    >
      <FaWhatsapp />
    </a>
  );
}
