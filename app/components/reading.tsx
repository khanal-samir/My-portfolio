import Link from "next/link";
import Frame from "./art/frame";

type Neighbour = { href: string; title: string } | null;

/** The long card for reading: a project or a post, laid flat on the table. */
export default function Reading({
  back,
  prev,
  next,
  children,
}: {
  back: { href: string; label: string };
  prev: Neighbour;
  next: Neighbour;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-3 pt-2 sm:px-4">
      <Link href={back.href} className="btn btn-sm">
        {back.label}
      </Link>
      <article className="paper box-edge reading relative mt-5">
        <div className="px-6 py-9 sm:px-12 sm:py-12">{children}</div>
        <Frame ink="var(--teal)" />
      </article>
      {(prev || next) && (
        <nav aria-label="More" className="mt-8 grid gap-4 sm:grid-cols-2">
          {[prev, next].map((n, i) =>
            n ? (
              <Link
                key={n.href}
                href={n.href}
                className={`paper box-edge press-box block px-5 py-4 ${i ? "sm:col-start-2 sm:text-right" : ""}`}
              >
                <span className="block">{i ? "Next" : "Previous"}</span>
                <span className="font-display text-lg leading-snug text-[var(--red)]">
                  {n.title}
                </span>
              </Link>
            ) : null,
          )}
        </nav>
      )}
    </div>
  );
}
