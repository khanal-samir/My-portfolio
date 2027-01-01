import { getAllProjects } from "../lib/mdx";
import ProjectCard from "../components/project-card";
import SectionHeading from "../components/ui/section-heading";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Samir Khanal",
  description:
    "Projects, prototypes, and ideas — everything I've built, tested, and shipped.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-5xl pb-16 pt-6">
      <SectionHeading as="h1" title="Projects" />
      <p className="line-b px-4 pb-5 text-lg leading-8 text-[hsl(var(--muted-foreground))]">
        Projects, prototypes, and ideas — everything I&apos;ve built, tested,
        and shipped.
      </p>

      {projects.length === 0 ? (
        <p className="px-4 py-8 text-sm text-[hsl(var(--muted-foreground))]">
          No projects yet. Check back soon!
        </p>
      ) : (
        <div className="grid gap-x-8 gap-y-14 px-4 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              as="h2"
            />
          ))}
        </div>
      )}
    </div>
  );
}
