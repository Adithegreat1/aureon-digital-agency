import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ProjectsPreview } from "@/components/ProjectsPreview";

export const metadata: Metadata = {
  title: "Projektet",
  description:
    "Projektet e Aureon Digital Agency — website dhe produkte digjitale për biznese reale.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projektet"
        title="Punë të zgjedhura"
        description="Disa nga projektet që kemi ndërtuar — hap çdo link për të parë rezultatin live."
      />
      <div className="-mt-8 md:-mt-12">
        <ProjectsPreview />
      </div>
      <CtaBand />
    </>
  );
}
