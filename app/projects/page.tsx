import { getAllProjects } from "../lib/mdx";
import ProjectKite from "../components/project-kite";
import SkyPage from "../components/ui/sky-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Samir Khanal",
  description:
    "Projects, prototypes, and ideas — everything I've built, tested, and shipped.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <SkyPage wide>
      <h1 className="font-heading text-5xl leading-tight md:text-7xl">
        Projects
      </h1>
      <p className="mt-2 max-w-[60ch] text-lg">
        Projects, prototypes, and ideas: everything I&apos;ve built, tested, and
        shipped.
      </p>

      {projects.length === 0 ? (
        <p className="mt-8">No projects yet.</p>
      ) : (
        <ul className="mt-10 grid gap-x-7 gap-y-16 md:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectKite project={project} as="h2" />
            </li>
          ))}
        </ul>
      )}
    </SkyPage>
  );
}
