import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogs, getBlogBySlug } from "../../lib/mdx";
import PrevNext from "../../components/subpage/prev-next";
import { formatDate } from "../../lib/date";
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

const mdxComponents = {
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a target="_blank" rel="noopener noreferrer" {...props} />
  ),
  // Long code lines scroll, so the block has to be reachable by keyboard
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre tabIndex={0} {...props} />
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
    <article>
      <p className="soft">
        {formatDate(post.date)}, {post.readTime}
      </p>
      <h1 className="headline">{post.title}</h1>
      {post.description && <p className="lede">{post.description}</p>}
      <ul className="chips" aria-label="Topics">
        {post.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <div className="article">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
      <PrevNext prev={link(all[i + 1])} next={link(all[i - 1])} />
    </article>
  );
}
