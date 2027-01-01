import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Item = { href: string; title: string } | null;

export default function PrevNext({ prev, next }: { prev: Item; next: Item }) {
  if (!prev && !next) return null;
  return (
    <nav
      aria-label="More"
      className="mt-6 grid gap-4 sm:grid-cols-2 [&>a]:flex [&>a]:flex-col [&>a]:gap-1 [&>a]:p-5"
    >
      {prev && (
        <Link href={prev.href} className="sheet group">
          <span className="inline-flex items-center gap-1 text-[var(--link)]">
            <ArrowLeft className="size-4" aria-hidden /> Previous
          </span>
          <span className="font-heading text-xl group-hover:underline">
            {prev.title}
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={next.href}
          className="sheet group items-end text-right sm:col-start-2"
        >
          <span className="inline-flex items-center gap-1 text-[var(--link)]">
            Next <ArrowRight className="size-4" aria-hidden />
          </span>
          <span className="font-heading text-xl group-hover:underline">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
