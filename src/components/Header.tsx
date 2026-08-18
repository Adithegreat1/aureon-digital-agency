"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/constants";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);

  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || open ? "nav-blur" : "bg-transparent"
      }`}
    >
      <div className="section-pad container-max flex h-[72px] items-center justify-between md:h-20">
        <Link href="/" className="relative z-50 flex items-center gap-2" aria-label={SITE.name}>
          <Image
            src="/logo.png"
            alt={SITE.name}
            width={140}
            height={56}
            className="h-10 w-auto md:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors ${
                  active ? "text-neon" : "text-fg-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/kontakti"
            className="rounded-full bg-neon px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-white"
          >
            Fillo projektin
          </Link>
        </nav>

        <button
          type="button"
          className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label={open ? "Mbyll menunë" : "Hap menunë"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-6 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full bg-fg transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`h-0.5 w-full bg-fg transition ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-full bg-fg transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-bg transition-opacity duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="section-pad flex h-full flex-col justify-center gap-6 pt-20">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display text-4xl font-bold tracking-tight text-fg transition hover:text-neon"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col gap-3 text-fg-muted">
            <a href={`mailto:${SITE.email}`} className="hover:text-neon">
              {SITE.email}
            </a>
            <a href={SITE.phoneHref} className="hover:text-neon">
              {SITE.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
