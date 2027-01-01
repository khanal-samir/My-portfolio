import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogs, getBlogBySlug } from "../../lib/mdx";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Pager from "../../components/pager";
import type { Metadata } from "next";
import type { ComponentPropsWithoutRef } from "react";

interface BlogDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllBlogs().map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: BlogDetailPageProps): Metadata {
  const post = getBlogBySlug(params.slug);
  if (!post) return { title: "Not Found" };
  return {
    title: `${post.title} | Samir Khanal`,
    description: post.description,
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const mdxComponents = {
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a target="_blank" rel="noopener noreferrer" {...props} />
  ),
};

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();

  // Newest first: the older post is "previous"
  const all = getAllBlogs();
  const i = all.findIndex((p) => p.slug === post.slug);
  const link = (p?: (typeof all)[number]) =>
    p ? { href: `/blog/${p.slug}`, title: p.title } : null;

  return (
    <article className="page">
      <Link href="/blog" className="back">
        <ArrowLeft size={16} /> All posts
      </Link>

      <header className="head" data-tone="ultra">
        <h1>{post.title}</h1>
        {post.description && <p>{post.description}</p>}
        <p className="text-sm">
          {formatDate(post.date)}, {post.readTime}
        </p>
        <ul className="tags">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <div className="prose-cell">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>

      <Pager prev={link(all[i + 1])} next={link(all[i - 1])} />
    </article>
  );
}
