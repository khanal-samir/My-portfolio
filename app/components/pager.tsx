import Link from "next/link";

type Item = { href: string; title: string } | null;

export default function Pager({ prev, next }: { prev: Item; next: Item }) {
  if (!prev && !next) return null;
  return (
    <nav className="pager" aria-label="More to read">
      {prev ? (
        <Link href={prev.href}>
          <span>Previous</span>
          <strong>{prev.title}</strong>
        </Link>
      ) : (
        <div />
      )}
      {next ? (
        <Link href={next.href}>
          <span>Next</span>
          <strong>{next.title}</strong>
        </Link>
      ) : (
        <div />
      )}
    </nav>
  );
}
