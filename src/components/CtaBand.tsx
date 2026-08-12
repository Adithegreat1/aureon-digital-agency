import Link from "next/link";
import { SITE } from "@/lib/constants";

export function CtaBand() {
  return (
    <section className="section-pad container-max py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-bg-soft px-8 py-14 md:px-14 md:py-20">
        <div className="blob right-[-5%] top-[-20%] h-64 w-64 bg-neon/30" />
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="relative max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
            Gati për të nisur?
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-fg md:text-5xl">
            Le ta kthejmë vizionin tënd në formë digjitale.
          </h2>
          <p className="mt-5 text-lg text-fg-muted">
            Na trego idenë — ne ndërtojmë website, aplikacione dhe strategji SEO që sjellin
            rezultat.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/kontakti"
              className="rounded-full bg-neon px-6 py-3 text-sm font-semibold text-bg transition hover:bg-white"
            >
              Na kontakto
            </Link>
            <a
              href={`mailto:${SITE.email}`}
              className="rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-fg transition hover:border-neon hover:text-neon"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
