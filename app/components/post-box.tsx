import Link from "next/link";
import type { BlogPost } from "../lib/mdx";
import { Nib } from "./art/emblems";
import Frame from "./art/frame";

export default function PostBox({
  post,
  as: Heading = "h3",
}: {
  post: BlogPost;
  as?: "h2" | "h3";
}) {
  return (
    <article className="paper box-edge press-box relative">
      <div className="px-[22px] pb-6 pt-[22px]">
        <Nib className="block w-full" />
        <Heading className="font-display mt-3 text-2xl leading-snug text-[var(--red)]">
          <Link href={`/blog/${post.slug}`} className="stretched">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 leading-6">{post.description}</p>
        <p className="mt-2 font-bold">{post.readTime}</p>
      </div>
      <Frame ink="var(--teal)" />
      <span aria-hidden className="striker-edge" />
    </article>
  );
}
