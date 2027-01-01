import { getAllProjects } from "../lib/mdx";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Samir Khanal",
  description:
    "Projects, prototypes, and ideas: everything I've built, tested, and shipped.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <h1 className="headline">Projects</h1>
      <p className="lede">
        Projects, prototypes, and ideas: everything I&apos;ve built, tested, and
        shipped.
      </p>
      {projects.length === 0 ? (
        <p>No projects yet.</p>
      ) : (
        <ul className="programmes">
          {projects.map((project) => (
            <li key={project.slug}>
              <h2>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p>{project.description}</p>
              <ul className="chips" aria-label="Technologies">
                {[project.status, ...project.tech].filter(Boolean).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {project.image && (
                <Image
                  src={project.image}
                  alt=""
                  width={1200}
                  height={630}
                  className="shot"
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
