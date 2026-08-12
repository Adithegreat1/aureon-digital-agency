import { STATS } from "@/lib/constants";

export function StatsStrip() {
  return (
    <section className="border-y border-line bg-bg-elevated">
      <div className="section-pad container-max grid grid-cols-2 gap-8 py-12 md:grid-cols-5 md:gap-4 md:py-14">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className="animate-rise text-center md:text-left"
            style={{ animationDelay: `${0.05 * i}s` }}
          >
            <p className="font-display text-3xl font-bold tracking-tight text-neon md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-fg-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
