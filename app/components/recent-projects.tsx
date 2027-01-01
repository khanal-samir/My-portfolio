import { getAllProjects } from "../lib/mdx";
import ProjectCard from "./project-card";
import ViewAll from "./ui/view-all";

export default function RecentProjects() {
  const all = getAllProjects();
  const projects = all.slice(0, 3);
  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-5xl scroll-mt-20 px-4"
    >
      <h2 className="font-heading text-4xl leading-tight md:text-5xl">
        Things I&apos;ve put on the road
      </h2>
      <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
      {all.length > projects.length && (
        <ViewAll href="/projects" label="All projects" />
      )}
    </section>
  );
}
