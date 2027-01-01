import { email, socials } from "../lib/data";
import CopyEmail from "./copy-email";
import Item from "./item";
import { HandMatch } from "./art/emblems";
import Frame from "./art/frame";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 pt-20">
      <Item className="mx-auto max-w-3xl">
        <div className="paper box-edge relative md:rotate-[0.8deg]">
          <div className="grid items-center gap-6 px-6 py-9 sm:grid-cols-[170px_1fr] sm:px-10">
            <HandMatch className="mx-auto w-36 sm:w-full" />
            <div>
              <h2 className="font-display text-4xl leading-tight text-[var(--red)]">
                Let&apos;s work together
              </h2>
              <p className="mt-2 max-w-[44ch] text-lg leading-7">
                Have a project in mind or just want to say hi? My inbox is
                always open.
              </p>
              <p className="mt-3 break-words text-lg font-bold">{email}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a href={`mailto:${email}`} className="btn btn-red">
                  Email me
                </a>
                <CopyEmail />
              </div>
              <ul className="mt-4 flex gap-1">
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
          </div>
          <Frame ink="var(--teal)" />
        </div>
      </Item>
      <p className="mt-10 text-center text-[var(--on-table)]">
        &copy; {new Date().getFullYear()} Samir Khanal
      </p>
    </footer>
  );
}
