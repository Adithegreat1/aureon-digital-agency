import Link from "next/link";
import { SERVICES } from "@/lib/constants";

export function ServicesPreview() {
  return (
    <section className="section-pad container-max py-20 md:py-28">
      <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
            Shërbimet
          </p>
          <h2 className="font-display max-w-xl text-3xl font-bold tracking-tight text-fg md:text-5xl">
            Zgjidhje digjitale që sjellin rritje
          </h2>
        </div>
        <Link
          href="/sherbimet"
          className="link-underline w-fit text-sm font-medium text-fg-muted hover:text-neon"
        >
          Shiko të gjitha →
        </Link>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {SERVICES.map((service, i) => (
          <Link
            key={service.slug}
            href="/sherbimet"
            className="service-row group flex flex-col gap-4 py-8 transition md:flex-row md:items-center md:justify-between md:py-10"
          >
            <div className="flex items-start gap-5 md:items-center md:gap-8">
              <span className="service-index font-display text-sm font-bold text-fg-muted transition">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-fg transition group-hover:text-neon md:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-xl text-fg-muted">{service.short}</p>
              </div>
            </div>
            <span className="text-neon opacity-0 transition group-hover:opacity-100 md:text-lg">
              →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
