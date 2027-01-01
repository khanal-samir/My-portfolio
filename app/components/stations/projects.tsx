import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects } from "../../lib/mdx";
import ProjectVisual from "./project-visual";

export default function Projects() {
  return (
    <div>
      <div className="projects-head">
        <h2 id="projects-title" className="headline">
          Projects
        </h2>
        <Link href="/projects">See all projects</Link>
      </div>
      <ul className="channels">
        {getAllProjects().map((p) => (
          <li key={p.slug}>
            <ProjectVisual slug={p.slug} />
            <div>
              <h3>
                <Link href={`/projects/${p.slug}`}>
                  {p.title}
                  <ArrowUpRight aria-hidden />
                </Link>
              </h3>
              <p>{p.description}</p>
              <ul aria-label="Technologies">
                {[p.status, ...p.tech].filter(Boolean).map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
