import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link href={href} className="btn">
      <ArrowLeft className="size-4" aria-hidden />
      {label}
    </Link>
  );
}
