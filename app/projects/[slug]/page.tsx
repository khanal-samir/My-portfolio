import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { getProjectBySlug, getAllProjects } from "../../lib/mdx";
import { notFound } from "next/navigation";
import BackLink from "../../components/ui/back-link";
import PrevNext from "../../components/ui/prev-next";
import SkyPage from "../../components/ui/sky-page";
import Tag from "../../components/ui/tag";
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
    <SkyPage>
      <BackLink href="/projects" label="All projects" />

      <article className="sheet mt-5 px-5 pb-10 pt-8 md:px-10">
        <header>
          <p className="text-[15px] font-semibold text-[var(--link)]">
            {project.type} project
          </p>
          <h1 className="mt-2 text-balance font-heading text-4xl leading-tight md:text-5xl">
            {project.title.replace(" — ", ": ")}
          </h1>
          <p className="mt-3 text-[19px] leading-8 text-[var(--ink-soft)]">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {project.status && <Tag>{project.status}</Tag>}
            {project.tech.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          {(project.github || project.live) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-main"
                >
                  <FaGithub className="size-4" aria-hidden />
                  View source
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn !bg-[var(--sheet-2)] !text-[var(--ink)]"
                >
                  <ArrowUpRight className="size-4" aria-hidden />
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
            className="mt-8 w-full rounded-[3px] object-cover"
          />
        )}

        <div className="mt-8 flex flex-col gap-8">
          {project.sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-2">
              <h2 className="font-heading text-2xl">{section.title}</h2>
              <p className="leading-8 text-[var(--ink-soft)]">
                {section.content}
              </p>
              {section.image && (
                <Image
                  src={section.image}
                  alt={`${project.title} - ${section.title}`}
                  width={1200}
                  height={675}
                  className="mt-2 w-full rounded-[3px]"
                />
              )}
            </section>
          ))}
        </div>
      </article>

      <PrevNext prev={link(all[i - 1])} next={link(all[i + 1])} />
    </SkyPage>
  );
}
