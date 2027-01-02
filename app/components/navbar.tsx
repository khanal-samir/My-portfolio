"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../lib/data";
import PhotoDialog from "./photo-dialog";
import ThemeToggle from "./theme-toggle";

const item =
  "flex min-h-11 items-center justify-center text-[15px] font-semibold sm:text-[17px] underline-offset-8 decoration-[3px] transition-colors duration-150 hover:text-[hsl(var(--accent))]";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-solid border-[var(--ink)] bg-[hsl(var(--background))]">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3">
          <PhotoDialog />
          <Link href="/" className="hidden font-heading text-xl sm:block">
            Samir Khanal
          </Link>
        </div>
        <div className="flex items-center gap-2.5 sm:gap-6">
          {navLinks.map(({ href, label }) => {
            // Every path starts with "/", so home has to match exactly
            const active =
              href === "/" ? pathname === href : pathname.startsWith(href);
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
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
