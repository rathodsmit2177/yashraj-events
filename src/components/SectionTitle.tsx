import { cn } from "@/lib/utils";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto mb-12 max-w-2xl text-center", className)}>
      {eyebrow && <p className="ornament mb-3 text-xs font-semibold uppercase tracking-[0.3em]">{eyebrow}</p>}
      <h2 className={cn("text-3xl font-bold md:text-4xl", light ? "text-cream" : "text-maroon-700")}>{title}</h2>
      {subtitle && <p className={cn("mt-4 text-base", light ? "text-cream/75" : "text-maroon-900/70")}>{subtitle}</p>}
    </div>
  );
}
