"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { experiences } from "../lib/data";
import Manifest from "./manifest";
import Tag from "./ui/tag";

/** Seen from above, heading down the page: back through the years. */
function TruckFromAbove() {
  return (
    <svg viewBox="0 0 40 84" className="w-8 md:w-10" aria-hidden>
      <path
        d="M8 74 2 84h12Zm24 0-6 10h12Z"
        fill="#ffe9a8"
        style={{ opacity: "var(--night)" }}
      />
      <rect
        x="3"
        y="2"
        width="34"
        height="52"
        rx="3"
        fill="var(--truck-body)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      <rect
        x="8"
        y="7"
        width="24"
        height="42"
        rx="2"
        fill="var(--truck-panel)"
        stroke="var(--paint-gold)"
        strokeWidth="2.5"
      />
      <path
        d="M20 17v22M14 33l6 7 6-7"
        fill="none"
        stroke="var(--paint-gold)"
        strokeWidth="3"
      />
      <rect
        x="5"
        y="56"
        width="30"
        height="20"
        rx="4"
        fill="var(--paint-gold)"
        stroke="var(--ink)"
        strokeWidth="2.5"
      />
      <path
        d="M8 67h24l-2 6H10Z"
        fill="#bfe3ee"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Roadside kilometre stone carrying the start date */
function Stone({ month, year }: { month: string; year: string }) {
  return (
    <div
      aria-hidden
      className="flex h-[84px] w-[62px] shrink-0 flex-col overflow-hidden rounded-t-full border-[3px] border-solid border-[var(--ink)] bg-[var(--paint-white)] text-center text-[var(--ink)]"
    >
      <span className="h-7 border-b-[3px] border-solid border-[var(--ink)] bg-[var(--paint-gold)]" />
      <span className="flex flex-1 flex-col justify-center font-heading leading-none">
        <span className="text-sm">{month}</span>
        <span className="text-lg">{year}</span>
      </span>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-5xl scroll-mt-32 px-4"
    >
      <h2 className="font-heading text-4xl leading-tight md:text-5xl">
        The road so far
      </h2>
      <div className="mt-8 grid grid-cols-[44px_1fr] gap-4 md:grid-cols-[72px_1fr] md:gap-8">
        <div className="relative rounded-lg bg-[var(--road)]">
          <div
            aria-hidden
            className="absolute inset-y-3 left-1/2 w-1 -translate-x-1/2 bg-[repeating-linear-gradient(var(--paint-white)_0_26px,transparent_26px_52px)] opacity-70"
          />
          {/* Sticky positioning does the driving: the road scrolls, the truck holds */}
          <div className="sticky top-[38vh] flex justify-center py-3">
            <TruckFromAbove />
          </div>
        </div>
        <ol className="flex flex-col gap-12 py-4">
          {experiences.map((exp) => (
            <Stop key={exp.company} {...exp} />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Stop({
  role,
  company,
  duration,
  type,
  website,
  description,
  bullets,
  tech,
}: (typeof experiences)[number]) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const [month, year] = duration.split(" ");

  return (
    <li className="flex flex-col gap-4 sm:flex-row md:gap-6">
      <Stone month={month.slice(0, 3)} year={year} />
      <div className="min-w-0">
        <h3 className="font-heading text-2xl leading-tight">
          {role},{" "}
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[hsl(var(--accent))] decoration-2 underline-offset-4 transition-colors duration-150 hover:text-[hsl(var(--accent))]"
          >
            {company}
          </a>
        </h3>
        <p className="mt-1 text-[hsl(var(--muted-foreground))]">
          {duration}, {type.toLowerCase()}
        </p>
        <p className="mt-3 max-w-[65ch] leading-7">{description}</p>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={id}
          className="mt-2 inline-flex items-center gap-1.5 py-1.5 font-semibold text-[hsl(var(--accent))]"
        >
          {open ? "Hide what I worked on" : "See what I worked on"}
          <ChevronDown
            className={`size-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
        <div id={id} className="expander" data-open={open}>
          <ul className="flex max-w-[65ch] list-disc flex-col gap-1.5 overflow-hidden pl-5 marker:text-[hsl(var(--accent))]">
            {bullets.map((b) => (
              <li key={b} className="leading-7 first:mt-1 last:mb-2">
                {b}
              </li>
            ))}
          </ul>
        </div>
        {company === "Sync GTM" && <Manifest />}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
    </li>
  );
}
