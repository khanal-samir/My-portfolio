"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { email, navLinks } from "../lib/data";
import ThemeToggle from "./theme-toggle";

export default function Navbar() {
  const pathname = usePathname();
  // The home sheet has its own bar
  if (pathname === "/") return null;

  return (
    <header className="bar bar-page">
      <Link href="/" className="bar-home">
        Samir Khanal
      </Link>
      <nav aria-label="Site">
        {navLinks
          .filter(({ href }) => href !== "/")
          .map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        <a href="/samir-khanal-resume.pdf" target="_blank" rel="noreferrer">
          Resume
        </a>
        <a href={`mailto:${email}`} className="nav-mail">
          Email
        </a>
        <ThemeToggle />
      </nav>
    </header>
  );
}
