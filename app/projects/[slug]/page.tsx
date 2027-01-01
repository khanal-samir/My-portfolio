import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getProjectBySlug, getAllProjects } from "../../lib/mdx";
import { notFound } from "next/navigation";
import Pager from "../../components/pager";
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
    <article className="page">
      <Link href="/projects" className="back">
        <ArrowLeft size={16} /> All projects
      </Link>

      <header className="head" data-tone="pink">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <ul className="tags">
          <li>{project.status ?? `${project.type} project`}</li>
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {(project.github || project.live) && (
          <div className="actions">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                <FaGithub size={16} />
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
                <ArrowUpRight size={16} />
                Live demo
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
          className="h-auto w-full"
        />
      )}

      <div className="prose-cell">
        {project.sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.content}</p>
            {section.image && (
              <Image
                src={section.image}
                alt={`${project.title} - ${section.title}`}
                width={1200}
                height={675}
              />
            )}
          </section>
        ))}
      </div>

      <Pager prev={link(all[i - 1])} next={link(all[i + 1])} />
    </article>
  );
}
