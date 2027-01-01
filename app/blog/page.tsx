import Link from "next/link";
import { getAllBlogs } from "../lib/mdx";
import { formatDate } from "../lib/format";
import SkyPage from "../components/ui/sky-page";
import Tag from "../components/ui/tag";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Samir Khanal",
  description:
    "Notes on full-stack engineering, LLM apps, and things I learn while building.",
};

export default function BlogPage() {
  const posts = getAllBlogs();

  return (
    <SkyPage>
      <h1 className="font-heading text-5xl leading-tight md:text-7xl">Blog</h1>
      <p className="mt-2 text-lg leading-8">
        Notes on full-stack engineering, LLM apps, and things I learn while
        building.
      </p>

      {posts.length === 0 && <p className="mt-8">No posts yet.</p>}

      <ul className="mt-8 flex flex-col gap-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="sheet group block p-6 md:p-8"
            >
              <p className="text-[15px] font-semibold text-[var(--link)]">
                {formatDate(post.date)}, {post.readTime}
              </p>
              <h2 className="mt-1 font-heading text-3xl leading-tight group-hover:underline">
                {post.title}
              </h2>
              <p className="mt-2 leading-7 text-[var(--ink-soft)]">
                {post.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </SkyPage>
  );
}
