"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "../lib/data";
import ThemeToggle from "./theme-toggle";

const item =
  "relative top-[2px] py-3 font-bold underline-offset-8 decoration-[3px] decoration-[var(--link)] hover:underline";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-[var(--sky-1)] shadow-[0_6px_12px_-10px_var(--shadow)]">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link
          href="/"
          className="flex items-center gap-2 py-2 font-heading text-2xl"
          aria-label="Samir Khanal, home"
        >
          <span
            aria-hidden
            className="size-5 bg-[linear-gradient(135deg,#d42f3f_50%,#f7a81b_50%)] [clip-path:polygon(50%_0,100%_50%,50%_100%,0_50%)]"
          />
          <span className="hidden sm:inline">Samir Khanal</span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-7">
          {navLinks
            .filter(({ href }) => href !== "/")
            .map(({ href, label }) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`${item} ${active ? "underline" : ""}`}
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
