import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-line bg-bg-elevated">
      <div className="section-pad container-max py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt={SITE.name}
                width={160}
                height={64}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-fg-muted">
              {SITE.slogan}
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-fg-muted transition hover:text-neon"
              >
                Instagram
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-fg-muted transition hover:text-neon"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neon">
              Navigimi
            </p>
            <ul className="space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-fg-muted transition hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-neon">
              Kontakt
            </p>
            <ul className="space-y-3 text-fg-muted">
              <li>
                <a href={`mailto:${SITE.email}`} className="transition hover:text-neon">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className="transition hover:text-neon">
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. Të gjitha të drejtat e rezervuara.</p>
          <Link
            href="/"
            className="font-medium text-fg transition hover:text-neon link-underline w-fit"
          >
            Developed by Aureon Digital Agency
          </Link>
        </div>
      </div>
    </footer>
  );
}
