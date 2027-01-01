import Link from "next/link";
import { getAllBlogs } from "../lib/mdx";
import { formatDate } from "../lib/date";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Samir Khanal",
  description:
    "Notes on full-stack engineering, LLM apps, and things I learn while building.",
};

export default function BlogPage() {
  const posts = getAllBlogs();

  return (
    <>
      <h1 className="headline">Blog</h1>
      <p className="lede">
        Notes on full-stack engineering, LLM apps, and things I learn while
        building.
      </p>
      {posts.length === 0 && <p>No posts yet.</p>}
      <ul className="programmes">
        {posts.map((post) => (
          <li key={post.slug}>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="soft">
              {formatDate(post.date)}, {post.readTime}
            </p>
            <p>{post.description}</p>
            <ul className="chips" aria-label="Topics">
              {post.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
