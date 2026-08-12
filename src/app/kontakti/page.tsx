import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Kontakto Aureon Digital Agency — email, telefon, Instagram dhe LinkedIn.",
};

const channels = [
  {
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    hint: "Për oferta & bashkëpunime",
  },
  {
    label: "Telefon",
    value: SITE.phone,
    href: SITE.phoneHref,
    hint: "Na telefononi direkt",
  },
  {
    label: "Instagram",
    value: "@aureondigitalagency",
    href: SITE.instagram,
    hint: "Ndiqni punën tonë",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Aureon Digital Agency",
    href: SITE.linkedin,
    hint: "Rrjeti profesional",
    external: true,
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Le të flasim për projektin tënd"
        description="Na shkruaj ose na telefononi — jemi gati të kthejmë vizionin tënd në formë digjitale."
      />

      <section className="section-pad container-max pb-20 md:pb-28">
        <div className="grid gap-5 md:grid-cols-2">
          {channels.map((item) => (
            <a
              key={item.label}
              href={item.href}
              {...("external" in item && item.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group rounded-[1.5rem] border border-line bg-bg-soft p-8 transition hover:border-neon/50 md:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon">
                {item.label}
              </p>
              <p className="font-display mt-4 text-2xl font-bold tracking-tight text-fg transition group-hover:text-neon md:text-3xl">
                {item.value}
              </p>
              <p className="mt-3 text-sm text-fg-muted">{item.hint}</p>
              <p className="mt-8 text-sm font-medium text-fg-muted transition group-hover:text-neon">
                Hap →
              </p>
            </a>
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-line bg-bg-elevated p-8 md:p-12">
          <div className="blob right-0 top-0 h-48 w-48 bg-neon/20" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-fg md:text-3xl">
              {SITE.slogan}
            </h2>
            <p className="mt-4 text-fg-muted">
              Dërgo një email te{" "}
              <a href={`mailto:${SITE.email}`} className="text-neon hover:underline">
                {SITE.email}
              </a>{" "}
              me një përshkrim të shkurtër të projektit — ne kthehemi shpejt me hapat e
              ardhshëm.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
