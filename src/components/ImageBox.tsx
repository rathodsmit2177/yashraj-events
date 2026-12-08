import Image from "next/image";
import { GiCrown } from "react-icons/gi";
import { cn } from "@/lib/utils";

/**
 * Shows a real photo when `src` is set, otherwise a maroon & gold placeholder.
 * Parent must be `relative` with a fixed height / aspect ratio.
 */
export default function ImageBox({
  src,
  alt,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 33vw",
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={cn("object-cover", className)} />;
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn("royal-pattern absolute inset-0 flex flex-col items-center justify-center gap-2 text-center", className)}
    >
      <GiCrown className="h-10 w-10 text-gold-400/70" />
      <span className="px-4 font-serif text-sm text-gold-200/80">{alt}</span>
    </div>
  );
}
