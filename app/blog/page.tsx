import Link from "next/link";
import { getAllBlogs } from "../lib/mdx";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Samir Khanal",
  description:
    "Notes on full-stack engineering, LLM apps, and things I learn while building.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogPage() {
  const posts = getAllBlogs();

  return (
    <div className="page">
      <header className="head" data-tone="ultra">
        <h1>Blog</h1>
        <p>
          Notes on full-stack engineering, LLM apps, and things I learn while
          building.
        </p>
      </header>

      {posts.length === 0 && <p className="item">No posts yet.</p>}
      {posts.map((post) => (
        <article key={post.slug} className="item">
          <p className="note">
            {formatDate(post.date)}
            <br />
            {post.readTime}
          </p>
          <div>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="mt-3">{post.description}</p>
            <ul className="tags">
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
