"use client";

import { usePathname } from "next/navigation";
import { email, socials } from "../lib/data";
import { CopyEmail } from "./grid/toys";

export default function Footer() {
  // On the home sheet, contact is a cell of its own
  if (usePathname() === "/") return null;

  return (
    <footer className="foot-page" data-tone="tangerine">
      <div>
        <h2>Say hello</h2>
        <a className="mail" href={`mailto:${email}`}>
          {email}
        </a>
      </div>
      <div className="actions">
        <CopyEmail />
        <a
          className="btn btn-solid"
          href="/samir-khanal-resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume
        </a>
        <span className="socials">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              aria-label={name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon size={18} />
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
