import Image from "next/image";
import { getProjectBySlug, getAllProjects } from "../../lib/mdx";
import { notFound } from "next/navigation";
import { labelFor, TechList } from "../../components/project-box";
import Reading from "../../components/reading";
import type { Metadata } from "next";

interface ProjectDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectDetailPageProps): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: "Not Found" };
  return {
    title: `${project.title} | Samir Khanal`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const all = getAllProjects();
  const i = all.findIndex((p) => p.slug === project.slug);
  const link = (p?: (typeof all)[number]) =>
    p ? { href: `/projects/${p.slug}`, title: p.title } : null;
  const { Emblem } = labelFor(project);

  return (
    <Reading
      back={{ href: "/projects", label: "All projects" }}
      prev={link(all[i - 1])}
      next={link(all[i + 1])}
    >
      <header>
        <Emblem className="mb-5 w-40" />
        <p className="font-bold">
          {project.type} project
          {project.status ? `, ${project.status.toLowerCase()}` : ""}
        </p>
        <h1 className="font-display mt-1 text-[clamp(2rem,6vw,2.9rem)] leading-tight text-[var(--red)]">
          {project.title}
        </h1>
        <p className="mb-4 mt-3 text-xl leading-8">{project.description}</p>
        <TechList tech={project.tech} />
        {(project.github || project.live) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-red"
              >
                View source
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Live site
              </a>
            )}
          </div>
        )}
      </header>

      {project.image && (
        <Image
          src={project.image}
          alt={project.title}
          width={1200}
          height={630}
          className="mt-8 w-full border-[3px] border-solid border-[var(--teal)]"
        />
      )}

      {project.sections.map((section) => (
        <section key={section.title} className="mt-9">
          <h2 className="font-display text-2xl leading-snug text-[var(--teal)]">
            {section.title}
          </h2>
          <p className="mt-2 text-[1.15rem] leading-8">{section.content}</p>
          {section.image && (
            <Image
              src={section.image}
              alt={`${project.title} - ${section.title}`}
              width={1200}
              height={675}
              className="mt-4 w-full border-[3px] border-solid border-[var(--teal)]"
            />
          )}
        </section>
      ))}
    </Reading>
  );
}
