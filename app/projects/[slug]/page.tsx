import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getProjectBySlug, getAllProjects } from "../../lib/mdx";
import { notFound } from "next/navigation";
import PrevNext from "../../components/subpage/prev-next";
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

  return (
    <article>
      <p className="soft">{project.type} project</p>
      <h1 className="headline">{project.title}</h1>
      <p className="lede">{project.description}</p>
      <ul className="chips" aria-label="Technologies">
        {[project.status, ...project.tech].filter(Boolean).map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {(project.github || project.live) && (
        <div className="contact-keys">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="key key-hot"
            >
              <FaGithub aria-hidden />
              View source
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="key"
            >
              <ArrowUpRight aria-hidden />
              Live demo
            </a>
          )}
        </div>
      )}

      {project.image && (
        <Image
          src={project.image}
          alt={project.title}
          width={1200}
          height={630}
          className="shot"
        />
      )}

      {project.sections.map((section) => (
        <section key={section.title} className="article">
          <h2>{section.title}</h2>
          <p>{section.content}</p>
          {section.image && (
            <Image
              src={section.image}
              alt={`${project.title} - ${section.title}`}
              width={1200}
              height={675}
              className="shot"
            />
          )}
        </section>
      ))}

      <PrevNext prev={link(all[i - 1])} next={link(all[i + 1])} />
    </article>
  );
}
