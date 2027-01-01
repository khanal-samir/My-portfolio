import Image from "next/image";
import Link from "next/link";
import { email, experiences, socials } from "../lib/data";
import { Tiger } from "./art/emblems";
import Frame from "./art/frame";
import Item from "./item";
import Striker from "./striker";

const current = experiences[0];

export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
    >
      {/* The big box */}
      <Item className="lg:row-span-2">
        <div className="paper box-edge relative lg:-rotate-[1.6deg]">
          <div className="px-6 pb-6 pt-5 text-center sm:px-9 sm:pb-7 sm:pt-7">
            <h1 className="lettering font-display text-[clamp(3.4rem,15vw,6.6rem)] leading-[1.02] lg:text-[clamp(4.5rem,7.4vw,6.6rem)]">
              Samir <br />
              Khanal
            </h1>
            <Tiger className="mx-auto mt-1 w-full max-w-[250px] sm:max-w-[380px]" />
            <p className="banner font-display relative mx-auto -mt-3 text-[clamp(1rem,4.3vw,1.7rem)] leading-snug">
              Full-stack software engineer
            </p>
            <p className="mt-4 font-semibold text-[var(--teal)]">
              Safety matches. Strikes on the first try, mostly.
            </p>
          </div>
          <Frame />
          <span aria-hidden className="striker-edge" />
        </div>
      </Item>

      {/* The slip beside it */}
      <Item>
        <div className="paper box-edge px-6 py-6 sm:px-8 lg:rotate-[0.9deg]">
          <p className="font-display text-[1.6rem] leading-tight text-[var(--teal)]">
            I build data-heavy web apps, from idea to production.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="btn btn-red">
              Email me
            </a>
            <a
              href="/samir-khanal-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Resume
            </a>
            <ul className="flex">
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
          <p className="mt-2 break-words font-semibold">{email}</p>
          <div className="mt-4 flex flex-col gap-3 text-[1.15rem] leading-7">
            <p>
              I&apos;m a full-stack software engineer with 2+ years of
              professional experience, from dashboards to real-time systems.
              Right now I&apos;m an {current.role} at{" "}
              <a
                href={current.website}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Dohoro
              </a>
              .
            </p>
            <p>
              I care about the parts users never see: fast queries, clean APIs,
              and code the next developer can read. Lately I&apos;m exploring AI
              agents and LLM tooling, and I{" "}
              <Link href="/blog" className="link">
                write
              </Link>{" "}
              about what I learn.
            </p>
          </div>
        </div>
      </Item>

      <Item className="grid items-end gap-6 sm:grid-cols-[minmax(0,220px)_1fr]">
        <figure className="paper box-edge mx-auto w-52 -rotate-3 p-2.5 sm:w-full">
          <Image
            src="/avatar.png"
            alt="Samir giving a thumbs up in front of a mural of blue mountains and coral clouds"
            width={380}
            height={440}
            className="aspect-[5/6] w-full border-[3px] border-solid border-[var(--red)] object-cover object-[50%_18%]"
            priority
          />
          <figcaption className="font-display pt-1.5 text-center text-lg text-[var(--teal)]">
            That&apos;s me
          </figcaption>
        </figure>
        <div className="sm:rotate-[1.4deg]">
          <Striker />
        </div>
      </Item>
    </section>
  );
}
