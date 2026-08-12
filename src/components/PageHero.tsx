import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaHref?: string;
  ctaLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  ctaHref,
  ctaLabel,
}: Props) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="blob left-[-10%] top-[20%] h-72 w-72 bg-neon/20" />
      <div className="section-pad container-max relative">
        {eyebrow ? (
          <p className="animate-rise mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="animate-rise delay-1 font-display max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description ? (
          <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted md:text-xl">
            {description}
          </p>
        ) : null}
        {ctaHref && ctaLabel ? (
          <div className="animate-rise delay-3 mt-8">
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-neon px-6 py-3 text-sm font-semibold text-bg transition hover:bg-white"
            >
              {ctaLabel}
              <span aria-hidden>→</span>
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
