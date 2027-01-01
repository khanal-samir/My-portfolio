import Link from "next/link";
import { getAllBlogs } from "../lib/mdx";
import { formatDate } from "../lib/format";

export default function RecentPosts() {
  const posts = getAllBlogs().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section data-thread className="bg-[var(--wall)] px-5 pb-28 pt-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-heading text-5xl leading-tight md:text-6xl">
          Writing
        </h2>
        <p className="mt-2 text-lg">Pasted up on the wall downstairs.</p>
        <ul className="mt-8 flex flex-col gap-8">
          {posts.map((post, i) => (
            <li
              key={post.slug}
              className={`relative max-w-2xl ${i % 2 ? "self-end" : ""}`}
            >
              <span
                aria-hidden
                className="absolute -top-3 left-8 z-[1] h-7 w-20 -rotate-6 bg-[var(--marigold)] opacity-90"
              />
              <Link
                href={`/blog/${post.slug}`}
                className="group sheet block -rotate-1 p-7 md:p-9"
              >
                <h3 className="font-heading text-3xl leading-tight group-hover:text-[var(--link)] md:text-4xl">
                  {post.title}
                </h3>
                <p className="mt-3 leading-7 text-[var(--ink-soft)]">
                  {post.description}
                </p>
                <p className="mt-3 text-[15px] font-semibold">
                  {formatDate(post.date)}, {post.readTime}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <Link href="/blog" className="btn">
            All posts
          </Link>
        </div>
      </div>
    </section>
  );
}
