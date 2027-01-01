import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogs, getBlogBySlug } from "../../lib/mdx";
import { TechList } from "../../components/project-box";
import Reading from "../../components/reading";
import type { Metadata } from "next";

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
  a: (props: React.ComponentPropsWithoutRef<"a">) => (
    <a className="link" target="_blank" rel="noopener noreferrer" {...props} />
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
    <Reading
      back={{ href: "/blog", label: "All posts" }}
      prev={link(all[i + 1])}
      next={link(all[i - 1])}
    >
      <header>
        <p className="font-bold">
          {formatDate(post.date)}, {post.readTime}
        </p>
        <h1 className="font-display mt-2 text-[clamp(2rem,6vw,2.9rem)] leading-tight text-[var(--red)]">
          {post.title}
        </h1>
        {post.description && (
          <p className="mt-3 text-xl leading-8">{post.description}</p>
        )}
        <div className="mt-4">
          <TechList tech={post.tags} />
        </div>
      </header>
      <div className="prose-card">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>
    </Reading>
  );
}
