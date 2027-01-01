import Image from "next/image";
import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { email, experiences, socials } from "../lib/data";
import { Cloud, Mountains, Skyline } from "./art/city";
import KiteFlight from "./kite-flight";

const current = experiences[0];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(var(--sky-1),var(--sky-2))]">
      <Cloud className="absolute left-[44%] top-3 -z-10 w-36 opacity-70 md:w-44" />
      <Cloud className="absolute right-[4%] top-16 -z-10 w-40 opacity-80 md:top-24" />
      <Mountains className="absolute inset-x-0 bottom-16 -z-10 h-44 w-full md:h-[max(15rem,15.3vw)]" />
      <Skyline
        low
        className="absolute inset-x-0 bottom-10 -z-10 hidden h-[max(150px,10.42vw)] w-full md:block"
      />

      <div className="mx-auto grid max-w-6xl px-5 md:min-h-[min(760px,calc(100svh-4rem))] md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-6">
        <div className="order-2 self-center pb-6 pt-6 md:order-1 md:pb-24 md:pt-10">
          <p lang="ne" className="font-heading text-4xl leading-normal">
            नमस्ते
          </p>
          <h1 className="max-w-[15ch] text-balance font-heading text-[2.6rem] leading-[1.08] sm:text-6xl md:text-5xl xl:text-[4.1rem]">
            I&apos;m Samir. I take data-heavy web apps from idea to production.
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="btn btn-main">
              <Mail className="size-5" aria-hidden />
              Email me
            </a>
            <a
              href="/samir-khanal-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              <FileText className="size-5" aria-hidden />
              Resume
            </a>
            <span className="flex">
              {socials.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="p-3"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </span>
          </div>
          <div className="sheet mt-6 max-w-[54ch] p-5 text-[17px] leading-7">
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
            <p className="mt-3">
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

        <div className="relative order-1 h-[18.5rem] md:order-2 md:h-auto">
          <Skyline
            low
            className="absolute -inset-x-5 bottom-0 h-[150px] w-[calc(100%+2.5rem)] md:hidden"
          />
          <div className="absolute inset-0 md:bottom-10">
            <KiteFlight>
              {/* a printed photo, propped on the parapet */}
              <figure className="sheet absolute bottom-0 left-0 w-28 -rotate-3 !bg-[#fffdf7] p-1.5 pb-0.5 text-[#1c2056] sm:w-48 sm:p-2 sm:pb-1">
                <Image
                  src="/avatar.png"
                  alt="Samir giving a thumbs up in front of a mural of blue mountains and coral clouds"
                  width={384}
                  height={440}
                  className="aspect-[7/8] w-full object-cover object-[50%_20%]"
                  priority
                />
                <figcaption className="whitespace-nowrap py-1 text-center font-heading text-sm sm:text-xl">
                  Samir Khanal
                </figcaption>
              </figure>
            </KiteFlight>
          </div>
          <span
            aria-hidden
            className="absolute -inset-x-5 -bottom-3 h-3 border-t-[6px] border-solid border-[#e8ddc8] bg-[var(--brick)] md:hidden"
          />
        </div>
      </div>

      {/* the edge of the roof */}
      <div
        aria-hidden
        data-parapet
        className="h-10 border-t-[10px] border-solid border-[#e8ddc8] bg-[var(--brick)] bg-[repeating-linear-gradient(90deg,transparent_0_38px,rgba(0,0,0,0.18)_38px_40px),repeating-linear-gradient(transparent_0_13px,rgba(0,0,0,0.18)_13px_15px)] dark:border-[#6a5f7d]"
      />
    </section>
  );
}
