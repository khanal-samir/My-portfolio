import Link from "next/link";

type Item = { href: string; title: string } | null;

export default function PrevNext({ prev, next }: { prev: Item; next: Item }) {
  if (!prev && !next) return null;
  return (
    <nav className="prev-next" aria-label="More">
      {prev && (
        <Link href={prev.href}>
          <span>Previous</span>
          {prev.title}
        </Link>
      )}
      {next && (
        <Link href={next.href} className="ml-auto text-right">
          <span>Next</span>
          {next.title}
        </Link>
      )}
    </nav>
  );
}
