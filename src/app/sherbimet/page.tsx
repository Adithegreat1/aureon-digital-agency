import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Shërbimet",
  description:
    "SEO, Web Development dhe App Development — shërbimet e Aureon Digital Agency.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Shërbimet"
        title="Çfarë ofrojmë"
        description="Tre shtylla për prezencë digjitale të fortë: dukshmëri, web dhe aplikacione."
        ctaHref="/kontakti"
        ctaLabel="Kërko ofertë"
      />

      <section className="section-pad container-max pb-20 md:pb-28">
        <div className="space-y-6">
          {SERVICES.map((service, i) => (
            <article
              key={service.slug}
              id={service.slug}
              className="overflow-hidden rounded-[1.75rem] border border-line bg-bg-soft"
            >
              <div className="grid gap-8 p-8 md:grid-cols-[auto_1fr] md:gap-12 md:p-12">
                <span className="font-display text-5xl font-bold text-neon/30 md:text-7xl">
                  0{i + 1}
                </span>
                <div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-fg md:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-fg-muted">
                    {service.description}
                  </p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-fg">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neon" />
                        <span className="text-fg-muted">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-fg-muted">Ke një ide specifike? Le të flasim.</p>
          <Link
            href="/kontakti"
            className="mt-4 inline-flex text-sm font-semibold text-neon hover:underline"
          >
            Shko te kontaktet →
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
