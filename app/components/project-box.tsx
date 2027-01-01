import Link from "next/link";
import type { ProjectData } from "../lib/mdx";
import { Bell, Laptop, Nib, Parrot } from "./art/emblems";
import Matchbox from "./matchbox";

const labels: Record<
  string,
  { Emblem: typeof Parrot; line: string; ink: string }
> = {
  lazycode: {
    Emblem: Parrot,
    line: "A self-hostable coding-agent platform, still in progress.",
    ink: "var(--teal)",
  },
  "pnc-csit": {
    Emblem: Bell,
    line: "School management for Prithvi Narayan Campus, B.Sc. CSIT.",
    ink: "var(--red)",
  },
  "e-com": {
    Emblem: Laptop,
    line: "A laptop store for Nepal, with eSewa and Khalti test payments.",
    ink: "var(--teal)",
  },
};

export function labelFor(project: ProjectData) {
  const [name, subtitle] = project.title.split(" — ");
  const label = labels[project.slug] ?? {
    Emblem: Nib,
    line: project.description,
    ink: "var(--red)",
  };
  return { name, subtitle, ...label };
}

export function TechList({ tech }: { tech: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectBox({
  project,
  tilt,
  className,
}: {
  project: ProjectData;
  tilt: number;
  className?: string;
}) {
  const { name, subtitle, Emblem, line, ink } = labelFor(project);
  return (
    <Matchbox
      name={name}
      title={name}
      summary={line}
      tilt={tilt}
      ink={ink}
      className={className}
      art={<Emblem className="mx-auto w-full max-w-[300px]" />}
    >
      {subtitle && <p className="text-lg font-bold">{subtitle}</p>}
      <p className="leading-6">{project.description}</p>
      {project.status && (
        <p className="mt-2 font-bold text-[var(--red)]">{project.status}</p>
      )}
      <div className="mt-3">
        <TechList tech={project.tech} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link href={`/projects/${project.slug}`} className="btn btn-sm btn-red">
          Read about {name}
        </Link>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Source code
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Live site
          </a>
        )}
      </div>
    </Matchbox>
  );
}
