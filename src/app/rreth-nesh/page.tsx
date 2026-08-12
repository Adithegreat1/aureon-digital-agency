import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { StatsStrip } from "@/components/StatsStrip";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Rreth Nesh",
  description:
    "Ekipi i Aureon Digital Agency — 7 profesionistë që ndërtojnë zgjidhje digjitale moderne.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Rreth Nesh"
        title="Ekipi Ynë"
        description="Profesionalizëm, komunikim dhe cilësi — baza e çdo bashkëpunimi."
      />

      <StatsStrip />

      <section className="section-pad container-max py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neon">
              Historia jonë
            </p>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-fg md:text-4xl">
              Ku kreativiteti takon teknologjinë
            </h2>
            <div className="mt-8 space-y-4 border-l border-neon/40 pl-6">
              <p className="text-sm text-fg-muted">Krijuar në {SITE.founded}</p>
              <p className="text-sm text-fg-muted">{SITE.teamSize} anëtarë ekipi</p>
              <p className="text-sm text-fg-muted">
                {SITE.businesses} biznese · {SITE.projects} projekte
              </p>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-fg-muted">
            <p>
              Aureon Digital Agency u krijua në vitin 2025 me synimin për t&apos;u ofruar
              bizneseve zgjidhje moderne dhe profesionale në botën digjitale.
            </p>
            <p>
              Ekipi ynë përbëhet nga 7 profesionistë, secili me 1–2 vite eksperiencë në fushën
              e teknologjisë dhe zhvillimit digjital. Ne ofrojmë një gamë të gjerë shërbimesh,
              duke përfshirë Web Development, App Development dhe SEO, duke ndihmuar bizneset
              të ndërtojnë dhe të forcojnë prezencën e tyre online.
            </p>
            <p>
              Jemi një ekip i përgjegjshëm, bashkëpunues dhe i përkushtuar, që i kushton rëndësi
              çdo detaji të projektit. Për ne, profesionalizmi, komunikimi me klientin dhe
              cilësia e punës janë baza e çdo bashkëpunimi.
            </p>
            <p className="text-fg">
              Ambicia jonë është e madhe: të krijojmë zgjidhje digjitale që sjellin vlerë reale
              dhe ndihmojnë bizneset të rriten.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bg-elevated">
        <div className="section-pad container-max py-16 md:py-20">
          <p className="mb-10 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
            Vlerat tona
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Profesionalizëm",
                text: "Çdo projekt trajtohet me seriozitet, planifikim dhe standard të lartë ekzekutimi.",
              },
              {
                title: "Komunikim",
                text: "Klientët janë partnerë. Qartësia dhe transparenca na mbajnë të gjithë në të njëjtin drejtim.",
              },
              {
                title: "Cilësi",
                text: "Detajet bëjnë diferencën. Ndërtojmë produkte digjitale që duken mirë dhe performojnë më mirë.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-xl font-bold text-fg">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
