"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../lib/data";
import ThemeToggle from "./theme-toggle";

const item =
  "py-2 font-semibold decoration-[3px] underline-offset-8 hoverable:hover:underline hoverable:hover:decoration-[var(--sun)]";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="relative z-20 text-[var(--on-table)]">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="font-display whitespace-nowrap text-2xl"
          aria-label="Samir Khanal, home"
        >
          <span className="hidden sm:inline">Samir Khanal</span>
          <span className="sm:hidden">SK</span>
        </Link>
        <div className="flex items-center gap-3.5 text-[1.05rem] sm:gap-6">
          {navLinks
            .filter(({ href }) => href !== "/")
            .map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`${item} ${active ? "underline decoration-[var(--sun)]" : ""}`}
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
