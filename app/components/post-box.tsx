import Link from "next/link";
import type { BlogPost } from "../lib/mdx";
import { Nib } from "./art/emblems";
import Frame from "./art/frame";

export default function PostBox({
  post,
  as: Heading = "h3",
  wide = false,
}: {
  post: BlogPost;
  as?: "h2" | "h3";
  /** Landscape: art beside the words. */
  wide?: boolean;
}) {
  return (
    <article className="paper box-edge press-box relative">
      <div
        className={`px-[22px] pb-6 pt-[22px] ${wide ? "sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-center sm:gap-6" : ""}`}
      >
        <Nib className="block w-full" />
        <div className={wide ? "mt-3 sm:mt-0" : "mt-3"}>
          <Heading className="font-display text-2xl leading-snug text-[var(--red)]">
            <Link href={`/blog/${post.slug}`} className="stretched">
              {post.title}
            </Link>
          </Heading>
          <p className="mt-2 leading-6">{post.description}</p>
          <p className="mt-2 font-bold">{post.readTime}</p>
        </div>
      </div>
      <Frame ink="var(--teal)" />
      <span aria-hidden className="striker-edge" />
    </article>
  );
}
