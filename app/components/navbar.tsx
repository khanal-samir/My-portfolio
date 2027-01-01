"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { email, navLinks } from "../lib/data";
import RouteStrip from "./route-strip";
import ThemeToggle from "./theme-toggle";

const item =
  "flex min-h-11 items-center justify-center font-semibold underline-offset-8 decoration-[3px] transition-colors duration-150 hover:text-[hsl(var(--accent))]";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-solid border-[var(--ink)] bg-[hsl(var(--background))]">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="font-heading text-xl"
          aria-label="Samir Khanal, home"
        >
          <span className="hidden sm:inline">Samir Khanal</span>
          <span className="sm:hidden">SK</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          {navLinks
            .filter(({ href }) => href !== "/")
            .map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`${item} ${active ? "underline decoration-[hsl(var(--accent))]" : ""}`}
                >
                  {label}
                </Link>
              );
            })}
          <a
            href="/samir-khanal-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={item}
          >
            Resume
          </a>
          <a href={`mailto:${email}`} className={item}>
            Email
          </a>
          <ThemeToggle />
        </div>
      </nav>
      {pathname === "/" && <RouteStrip />}
    </header>
  );
}
