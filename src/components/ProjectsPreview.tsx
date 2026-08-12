import Link from "next/link";
import { PROJECTS } from "@/lib/constants";

export function ProjectsPreview({ limit }: { limit?: number }) {
  const items = limit ? PROJECTS.slice(0, limit) : PROJECTS;

  return (
    <section className="section-pad container-max py-20 md:py-28">
      <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
            Projektet
          </p>
          <h2 className="font-display max-w-xl text-3xl font-bold tracking-tight text-fg md:text-5xl">
            Punë që flasin vetë
          </h2>
        </div>
        {limit ? (
          <Link
            href="/projektet"
            className="link-underline w-fit text-sm font-medium text-fg-muted hover:text-neon"
          >
            Të gjitha projektet →
          </Link>
        ) : null}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {items.map((project, i) => (
          <a
            key={project.url}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card group relative overflow-hidden rounded-2xl border border-line bg-bg-soft p-7 transition hover:border-neon/40 md:p-9"
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition group-hover:opacity-100"
              style={{
                background:
                  i % 2 === 0
                    ? "rgba(184,255,0,0.25)"
                    : "rgba(255,255,255,0.12)",
              }}
            />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neon">
                  {project.category}
                </p>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-fg md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-md text-fg-muted">{project.description}</p>
              </div>
              <span className="project-arrow text-xl text-fg-muted transition">↗</span>
            </div>
            <p className="relative mt-8 text-sm text-fg-muted/70 break-all">
              {project.url.replace("https://", "")}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
