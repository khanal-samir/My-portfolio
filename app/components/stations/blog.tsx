import Link from "next/link";
import { getAllBlogs } from "../../lib/mdx";
import { formatDate } from "../../lib/date";

export default function Blog() {
  const posts = getAllBlogs();
  return (
    <div>
      <h2 id="blog-title" className="headline">
        Blog
      </h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      <ul className="programmes">
        {posts.map((post) => (
          <li key={post.slug}>
            <h3>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>
            <p className="soft">
              {formatDate(post.date)}, {post.readTime}
            </p>
            <p>{post.description}</p>
          </li>
        ))}
      </ul>
      <p className="more">
        <Link href="/blog">See all posts</Link>
      </p>
    </div>
  );
}
