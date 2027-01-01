import Image from "next/image";
import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { email, experiences, socials } from "../lib/data";
import Scene from "./truck/scene";

const current = experiences[0];

const link =
  "font-semibold text-[hsl(var(--foreground))] underline decoration-[hsl(var(--accent))] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[hsl(var(--accent))]";

export default function Hero() {
  return (
    <section>
      <Scene />
      <div className="mx-auto grid max-w-5xl gap-10 px-4 pt-14 md:grid-cols-[1fr_auto] md:gap-16 md:pt-20">
        <div>
          <h1 className="max-w-[17ch] text-balance font-heading text-4xl leading-[1.12] sm:text-5xl lg:text-6xl">
            I&apos;m Samir. I haul data-heavy web apps from idea to production.
          </h1>
          <div className="mt-6 flex max-w-[60ch] flex-col gap-4 text-lg leading-8 text-[hsl(var(--muted-foreground))]">
            <p>
              I&apos;m a full-stack software engineer with 2+ years of
              professional experience, from dashboards to real-time systems.
              Right now I&apos;m an {current.role} at{" "}
              <a
                href={current.website}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Dohoro
              </a>
              .
            </p>
            <p>
              I care about the parts users never see: fast queries, clean APIs,
              and code the next developer can read. Lately I&apos;m exploring AI
              agents and LLM tooling, and I{" "}
              <Link href="/blog" className={link}>
                write
              </Link>{" "}
              about what I learn.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="sign px-4 py-2 font-semibold"
            >
              <Mail className="size-5" aria-hidden />
              Email me
            </a>
            <a
              href="/samir-khanal-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="sign sign-plain px-4 py-2 font-semibold"
            >
              <FileText className="size-5" aria-hidden />
              Resume
            </a>
            <span className="flex items-center gap-1 pl-1">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="p-2.5 text-[hsl(var(--muted-foreground))] transition-colors duration-150 hover:text-[hsl(var(--accent))]"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </span>
          </div>
        </div>
        <div className="w-52 self-start rounded-2xl border-[3px] border-solid border-[var(--ink)] bg-[var(--paint-red)] p-2.5 md:w-64">
          <Image
            src="/avatar.png"
            alt="Samir giving a thumbs up in front of a mural of blue mountains and coral clouds"
            width={512}
            height={640}
            className="aspect-[4/5] w-full rounded-lg border-[3px] border-solid border-[var(--paint-gold)] object-cover object-[50%_20%]"
            priority
          />
        </div>
      </div>
    </section>
  );
}
