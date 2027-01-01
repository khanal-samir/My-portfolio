"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { experiences } from "../lib/data";

export default function Job({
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

  return (
    <div className="min-w-0 flex-1">
      <h3 className="font-heading text-[1.75rem] leading-tight md:text-4xl">
        {role}
      </h3>
      <p className="mt-1 text-lg">
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline decoration-2 underline-offset-4 focus-visible:outline-current"
        >
          {company}
        </a>
        <span className="block">
          {duration}, {type.toLowerCase()}
        </span>
      </p>
      <p className="mt-3 max-w-[66ch] leading-7">{description}</p>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
        className="btn mt-4"
      >
        {open ? "Hide what I worked on" : "See what I worked on"}
        <ChevronDown
          className={`size-4 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
      <div id={id} className="expander" data-open={open}>
        <div className="overflow-hidden">
          <ul className="flex max-w-[68ch] list-disc flex-col gap-2 pb-1 pl-5 pt-4 leading-7">
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech used">
        {tech.map((t) => (
          <li
            key={t}
            className="rounded-[2px] bg-[#fffdf7] px-2 py-0.5 text-[15px] font-semibold text-[#1c2056]"
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
