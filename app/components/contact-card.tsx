import { email, socials } from "../lib/data";
import CopyEmail from "./copy-email";
import { HandMatch } from "./art/emblems";
import Frame from "./art/frame";

export default function ContactCard({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`paper box-edge relative ${className}`}>
      <div className="px-7 py-8 sm:px-9">
        <div className="flex items-center gap-4">
          <HandMatch className="w-24 shrink-0" />
          <h2 className="font-display text-[2rem] leading-tight text-[var(--red)]">
            Let&apos;s work together
          </h2>
        </div>
        <p className="mt-4 max-w-[44ch] text-lg leading-7">
          Have a project in mind or just want to say hi? My inbox is always
          open.
        </p>
        <p className="mt-3 break-words text-lg font-bold">{email}</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a href={`mailto:${email}`} className="btn btn-red">
            Email me
          </a>
          <CopyEmail />
        </div>
        <ul className="mt-3 flex gap-1">
          {socials.map(({ name, href, icon: Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="press flex size-11 items-center justify-center text-[var(--teal)]"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Frame ink="var(--teal)" />
    </div>
  );
}
