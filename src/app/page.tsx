import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { ProjectsPreview } from "@/components/ProjectsPreview";
import { ServicesPreview } from "@/components/ServicesPreview";
import { StatsStrip } from "@/components/StatsStrip";
import { SITE } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(184,255,0,0.14),transparent_55%)]" />
          <div className="absolute inset-0 grid-bg" />
          <div className="blob left-[5%] top-[35%] h-80 w-80 bg-neon/15" />
          <div
            className="blob right-[8%] bottom-[10%] h-72 w-72 bg-white/5"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="section-pad container-max relative flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:justify-center md:pb-24 md:pt-28">
          <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <Image
                src="/logo.png"
                alt={SITE.name}
                width={420}
                height={168}
                className="animate-rise mb-8 h-36 w-auto transition-[height,width,transform] duration-500 ease-out sm:h-40 md:h-48 lg:h-56"
                priority
              />
              <h1 className="animate-rise delay-1 font-display max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-tight text-fg sm:text-5xl md:text-6xl lg:text-7xl">
                {SITE.slogan}
              </h1>
              <p className="animate-rise delay-2 mt-6 max-w-xl text-lg leading-relaxed text-fg-muted md:text-xl">
                Agjenci digjitale që ndërton website, aplikacione dhe strategji SEO për biznese
                që duan të rriten online.
              </p>
              <div className="animate-rise delay-3 mt-9 flex flex-wrap gap-4">
                <Link
                  href="/kontakti"
                  className="neon-glow rounded-full bg-neon px-7 py-3.5 text-sm font-semibold text-bg transition hover:bg-white hover:shadow-none"
                >
                  Fillo projektin
                </Link>
                <Link
                  href="/projektet"
                  className="rounded-full border border-line-strong px-7 py-3.5 text-sm font-semibold text-fg transition hover:border-neon hover:text-neon"
                >
                  Shiko projektet
                </Link>
              </div>
            </div>

            <div className="animate-rise delay-4 relative hidden lg:block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-bg-soft">
                <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(184,255,0,0.18),transparent_45%),radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_50%)]" />
                <div className="absolute inset-0 flex flex-col justify-between p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon">
                    Digital Agency · 2025
                  </p>
                  <div>
                    <p className="font-display text-4xl font-bold leading-tight text-fg">
                      Formë.
                      <br />
                      Funksion.
                      <br />
                      <span className="text-neon">Ndikim.</span>
                    </p>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
                      Nga ideja te produkti final — çdo detaj me qëllim.
                    </p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full border border-neon/30" />
                <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-neon/20 blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip />
      <ServicesPreview />
      <ProjectsPreview limit={4} />

      <section className="section-pad container-max py-16 md:py-24">
        <div className="grid gap-10 border-t border-line pt-16 md:grid-cols-2 md:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
              Rreth nesh
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg md:text-4xl">
              Ekip i vogël. Ambicie e madhe.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-fg-muted">
            <p>
              Aureon Digital Agency u krijua në {SITE.founded} për t&apos;u ofruar bizneseve
              zgjidhje moderne në botën digjitale. Jemi {SITE.teamSize} profesionistë të
              përkushtuar te cilësia, komunikimi dhe rezultatet reale.
            </p>
            <Link
              href="/rreth-nesh"
              className="link-underline inline-flex text-sm font-semibold text-fg hover:text-neon"
            >
              Lexo më shumë →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
