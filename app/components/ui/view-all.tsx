import Link from "next/link";

export default function ViewAll({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <div className="mt-10">
      <Link href={href} className="sign sign-plain px-4 py-2 font-semibold">
        {label}
      </Link>
    </div>
  );
}
