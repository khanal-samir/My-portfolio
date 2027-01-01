import Link from "next/link";
import type { ProjectData } from "../lib/mdx";
import { TechCrates } from "./truck/crates";
import Tailgate from "./truck/tailgate";
import Tag from "./ui/tag";

export default function ProjectCard({
  project,
  index,
  as: Heading = "h3",
}: {
  project: ProjectData;
  index: number;
  as?: "h2" | "h3";
}) {
  const [short, rest] = project.title.split(" — ");
  return (
    <article className="group flex flex-col">
      <Tailgate
        title={short}
        plate={project.status ?? `${project.type} project`}
        index={index}
      >
        <TechCrates name={short} tech={project.tech} />
      </Tailgate>
      <Link
        href={`/projects/${project.slug}`}
        className="group/link mt-4 flex flex-col outline-offset-8 transition-transform duration-150 ease-out active:scale-[0.98]"
      >
        <Heading className="font-heading text-2xl leading-tight transition-colors duration-150 group-hover/link:text-[hsl(var(--accent))]">
          {rest ? `${short}: ${rest}` : short}
        </Heading>
        <p className="mt-2 leading-7 text-[hsl(var(--muted-foreground))]">
          {project.description}
        </p>
        <span className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
          {project.tech.length > 5 && (
            <Tag>{`and ${project.tech.length - 5} more`}</Tag>
          )}
        </span>
      </Link>
    </article>
  );
}
