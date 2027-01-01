import Link from "next/link";
import { getAllBlogs } from "../lib/mdx";
import ViewAll from "./ui/view-all";

export default function RecentPosts() {
  const all = getAllBlogs();
  const posts = all.slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="mx-auto w-full max-w-5xl scroll-mt-20 px-4">
      <h2 className="font-heading text-4xl leading-tight md:text-5xl">
        Notes from the road
      </h2>
      <div className="mt-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block border-t-2 border-solid border-[hsl(var(--border))] py-5"
          >
            <h3 className="font-heading text-2xl leading-tight transition-colors duration-150 group-hover:text-[hsl(var(--accent))]">
              {post.title}
            </h3>
            <p className="mt-2 max-w-[65ch] leading-7 text-[hsl(var(--muted-foreground))]">
              {post.description}
            </p>
            <p className="mt-2 text-[hsl(var(--muted-foreground))]">
              {post.readTime}
            </p>
          </Link>
        ))}
      </div>
      {all.length > posts.length && <ViewAll href="/blog" label="All posts" />}
    </section>
  );
}
