import Link from "next/link";
import type { ProjectData } from "../lib/mdx";
import Kite, { type KitePattern } from "./art/kite";
import Tag from "./ui/tag";

const LOOKS: Record<string, { pattern: KitePattern; tilt: string }> = {
  lazycode: { pattern: "quarters", tilt: "-rotate-[9deg]" },
  "pnc-csit": { pattern: "moon", tilt: "rotate-[7deg]" },
  "e-com": { pattern: "checker", tilt: "-rotate-[4deg]" },
};

export default function ProjectKite({
  project,
  as: Heading = "h3",
}: {
  project: ProjectData;
  as?: "h2" | "h3";
}) {
  const { pattern, tilt } = LOOKS[project.slug] ?? LOOKS.lazycode;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="kite-link group relative flex h-full flex-col items-center text-center"
    >
      <span
        className={`block w-[min(17rem,72vw)] md:w-full md:max-w-[19rem] ${tilt}`}
      >
        <span className="kite-body cut block">
          <Kite pattern={pattern} className="block w-full" />
        </span>
      </span>
      {/* its string, down to the note */}
      <svg
        viewBox="0 0 40 48"
        className="-mt-1 h-12 w-10 shrink-0"
        fill="none"
        aria-hidden
      >
        <path d="M22 0Q34 24 20 48" stroke="var(--line)" strokeWidth="1.5" />
      </svg>
      <span className="sheet flex w-full max-w-[24rem] flex-1 flex-col items-center px-5 pb-5 pt-4">
        <Heading className="text-balance font-heading text-[1.7rem] leading-tight group-hover:text-[var(--link)]">
          {project.title.replace(" — ", ": ")}
        </Heading>
        <span className="mt-1 block text-[15px] font-semibold text-[var(--link)]">
          {project.status ?? `${project.type} project`}
        </span>
        <span className="mt-2 block leading-6 text-[var(--ink-soft)]">
          {project.description}
        </span>
        <span className="mt-4 flex flex-wrap justify-center gap-1.5">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </span>
      </span>
    </Link>
  );
}
