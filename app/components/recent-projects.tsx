import Link from "next/link";
import { getAllProjects } from "../lib/mdx";
import { Cloud } from "./art/city";
import ProjectKite from "./project-kite";

export default function RecentProjects() {
  const projects = getAllProjects().slice(0, 3);
  // the kites fly at different heights
  const lift = ["md:mt-16", "md:mt-0", "md:mt-28"];

  return (
    <section
      data-thread
      className="relative isolate overflow-hidden bg-[linear-gradient(var(--sky-2),var(--sky-3))] pb-24 pt-20 md:pt-28"
    >
      <Cloud className="absolute left-[6%] top-10 -z-10 w-44 opacity-80" />
      <Cloud className="absolute right-[-3rem] top-[30%] -z-10 w-64 opacity-60" />
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-heading text-5xl leading-tight md:text-7xl">
          Projects
        </h2>
        <p className="mt-2 max-w-[46ch] text-lg">
          Three I&apos;m flying right now. Pick a kite to see how it was built.
        </p>
        <ul className="mt-8 grid items-start gap-16 md:grid-cols-3 md:gap-7">
          {projects.map((project, i) => (
            <li key={project.slug} className={lift[i]}>
              <ProjectKite project={project} />
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/projects" className="btn">
            All projects
          </Link>
        </div>
      </div>
    </section>
  );
}
