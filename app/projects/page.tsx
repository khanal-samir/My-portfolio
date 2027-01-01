import { getAllProjects } from "../lib/mdx";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Samir Khanal",
  description:
    "Projects, prototypes, and ideas — everything I've built, tested, and shipped.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="page">
      <header className="head" data-tone="ultra">
        <h1>Projects</h1>
        <p>
          Projects, prototypes, and ideas: everything I&apos;ve built, tested,
          and shipped.
        </p>
      </header>

      {projects.length === 0 && <p className="item">No projects yet.</p>}
      {projects.map((project) => (
        <article key={project.slug} className="item">
          <div>
            <h2>
              <Link href={`/projects/${project.slug}`}>
                {project.title.split(" — ")[0]}
              </Link>
            </h2>
            <p className="note">
              {project.status ?? `${project.type} project`}
            </p>
          </div>
          <div>
            <p>{project.description}</p>
            <ul className="tags">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
