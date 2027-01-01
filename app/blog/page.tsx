import type { Metadata } from "next";
import PostBox from "../components/post-box";
import { getAllBlogs } from "../lib/mdx";

export const metadata: Metadata = {
  title: "Blog | Samir Khanal",
  description:
    "Notes on full-stack engineering, LLM apps, and things I learn while building.",
};

export default function BlogPage() {
  const posts = getAllBlogs();

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6">
      <h1 className="name-card font-display text-4xl">Blog</h1>
      <p className="mt-4 max-w-[60ch] text-lg leading-7 text-[var(--on-table)]">
        Notes on full-stack engineering, LLM apps, and things I learn while
        building.
      </p>
      {posts.length === 0 && (
        <p className="mt-8 text-[var(--on-table)]">No posts yet.</p>
      )}
      <div className="mt-10 grid gap-10 sm:grid-cols-[repeat(auto-fill,minmax(0,360px))]">
        {posts.map((post) => (
          <PostBox key={post.slug} post={post} as="h2" />
        ))}
      </div>
    </div>
  );
}
