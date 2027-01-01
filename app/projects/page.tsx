import type { Metadata } from "next";
import Link from "next/link";
import Frame from "../components/art/frame";
import { labelFor, TechList } from "../components/project-box";
import { getAllProjects } from "../lib/mdx";

export const metadata: Metadata = {
  title: "Projects | Samir Khanal",
  description:
    "Projects, prototypes, and ideas: everything I've built, tested, and shipped.",
};

const tilts = ["-rotate-1", "rotate-[1.4deg]", "-rotate-[1.6deg]"];

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6">
      <h1 className="name-card font-display text-4xl">Projects</h1>
      <p className="mt-4 max-w-[60ch] text-lg leading-7 text-[var(--on-table)]">
        Projects, prototypes, and ideas: everything I&apos;ve built, tested, and
        shipped.
      </p>
      {projects.length === 0 && (
        <p className="mt-8 text-[var(--on-table)]">No projects yet.</p>
      )}
      <div className="mt-10 flex flex-col gap-10">
        {projects.map((project, i) => {
          const { name, subtitle, Emblem, ink } = labelFor(project);
          return (
            <article
              key={project.slug}
              className={`paper box-edge press-box relative sm:${tilts[i % 3]}`}
            >
              <div
                className={`grid items-center gap-6 px-6 py-7 sm:px-8 ${i % 2 ? "sm:grid-cols-[1fr_220px]" : "sm:grid-cols-[220px_1fr]"}`}
              >
                <Emblem
                  className={`mx-auto w-full max-w-[240px] ${i % 2 ? "sm:order-2" : ""}`}
                />
                <div>
                  <h2 className="font-display text-3xl leading-tight text-[var(--red)]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="stretched"
                    >
                      {name}
                    </Link>
                  </h2>
                  {subtitle && (
                    <p className="mt-1 text-lg font-bold">{subtitle}</p>
                  )}
                  <p className="mb-3 mt-2 leading-6">{project.description}</p>
                  <TechList tech={project.tech} />
                </div>
              </div>
              <Frame ink={ink} />
              <span aria-hidden className="striker-edge" />
            </article>
          );
        })}
      </div>
    </div>
  );
}
