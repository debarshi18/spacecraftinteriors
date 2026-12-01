import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicePath, type ServiceSummary } from "@/data/services";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";

export function ServiceCard({ service, sizes }: { service: ServiceSummary; sizes: string }) {
  return (
    <Link
      href={servicePath(service.id)}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
    >
      <div className="overflow-hidden">
        <ResponsiveImage
          name={service.image.name}
          alt={service.image.alt}
          sizes={sizes}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 items-end justify-between gap-3 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">{service.title}</h3>
          <p className="mt-1 text-sm leading-snug text-ink-muted">{service.blurb}</p>
        </div>
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-ink/80 text-ink transition-colors group-hover:border-orange-deep group-hover:bg-orange-deep group-hover:text-white">
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
