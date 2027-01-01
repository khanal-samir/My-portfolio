import { email, socials } from "../lib/data";
import CopyEmail from "./copy-email";

export default function Footer() {
  return (
    <footer id="contact" className="mt-24 scroll-mt-20 overflow-hidden">
      <div className="mx-auto max-w-5xl px-3 sm:px-4">
        {/* The last thing you see of a truck is its tailgate */}
        <div className="rounded-t-2xl border-4 border-solid border-[var(--ink)] bg-[var(--paint-red)] p-3 sm:p-4">
          <div className="rounded-xl border-4 border-solid border-[var(--paint-gold)] bg-[var(--paint-blue-deep)] px-4 py-10 text-center text-white sm:py-14">
            <p
              lang="ne"
              className="painted font-heading text-5xl leading-tight sm:text-7xl"
            >
              फेरि भेटौँला
            </p>
            <p className="mt-2 text-lg text-white/85">See you again</p>
            <h2 className="mt-10 font-heading text-3xl leading-tight sm:text-4xl">
              Let&apos;s work together
            </h2>
            <p className="mx-auto mt-2 max-w-[46ch] text-lg text-white/85">
              Have a project in mind or just want to say hi? My inbox is always
              open.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${email}`}
                className="sign px-4 py-2 font-semibold"
              >
                {email}
              </a>
              <CopyEmail />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between px-2 sm:mt-4">
            <span aria-hidden className="lamp size-8" />
            <div className="flex items-center gap-1 rounded-md border-2 border-solid border-white bg-[var(--ink)] px-2 text-white">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 transition-colors duration-150 hover:text-[var(--paint-gold)]"
                  aria-label={name}
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
            <span aria-hidden className="lamp size-8" />
          </div>
        </div>
        <div
          aria-hidden
          className="hazard -mx-1 h-7 rounded border-4 border-solid border-[var(--ink)]"
        />
      </div>

      <div className="bg-[linear-gradient(transparent_2.5rem,var(--road)_2.5rem)] text-white">
        <div className="mx-auto max-w-5xl px-3 sm:px-4">
          <div className="relative flex justify-between px-8 sm:px-16">
            <span
              aria-hidden
              className="h-16 w-20 rounded-b-xl bg-[#232842] sm:w-28"
            />
            <div className="shoe-wrap flex items-start gap-3">
              <svg
                viewBox="0 0 60 70"
                className="shoe w-12 overflow-visible"
                aria-hidden
              >
                <path
                  d="M30 0v30"
                  stroke="hsl(var(--muted-foreground))"
                  strokeWidth="2.5"
                />
                <path
                  d="M14 30h16q2 12 16 15 10 3 9 13H12q-3-14 2-28Z"
                  fill="var(--paint-gold)"
                  stroke="var(--ink)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 58h45v6H11Z"
                  fill="var(--paint-white)"
                  stroke="var(--ink)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="m30 38 7-4M34 43l7-4"
                  stroke="var(--ink)"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
            <span
              aria-hidden
              className="h-16 w-20 rounded-b-xl bg-[#232842] sm:w-28"
            />
          </div>
          <div className="flex flex-col gap-2 py-8 text-white/85 sm:flex-row sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Samir Khanal</p>
            <p className="max-w-[52ch] sm:text-right">
              Nepali truck drivers hang a shoe on the back to keep envy away.
              This one is for bugs.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
