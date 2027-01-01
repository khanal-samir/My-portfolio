import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllProjects } from "../../lib/mdx";

export default function Projects() {
  return (
    <div>
      <h2 id="projects-title" className="headline">
        Projects
      </h2>
      <ul className="programmes">
        {getAllProjects().map((p) => (
          <li key={p.slug}>
            <h3>
              <Link href={`/projects/${p.slug}`}>
                {p.title}
                <ArrowUpRight aria-hidden />
              </Link>
            </h3>
            <p>{p.description}</p>
            <ul className="chips" aria-label="Technologies">
              {[p.status, ...p.tech].filter(Boolean).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="more">
        <Link href="/projects">See all projects</Link>
      </p>
    </div>
  );
}
