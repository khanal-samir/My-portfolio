import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BodyKeys from "../radio/body-keys";
import { LightSwitch } from "../radio/switches";

/** The same faceplate as the radio, around an ordinary scrolling page */
export default function Frame({
  station,
  children,
}: {
  station: "projects" | "blog";
  children: React.ReactNode;
}) {
  const name = station === "blog" ? "Blog" : "Projects";
  return (
    <div className="subpage">
      <header className="faceplate">
        <div className="faceplate-top">
          <Link href="/" className="faceplate-name">
            Samir Khanal
          </Link>
          <LightSwitch />
        </div>
        <div className="faceplate-deck">
          <Link href={`/#${station}`} className="key">
            <ArrowLeft aria-hidden />
            Back to the radio
          </Link>
          <nav aria-label="Pages">
            {(["Projects", "Blog"] as const).map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase()}`}
                aria-current={label === name ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <BodyKeys />
        </div>
      </header>
      <main className="sheet">{children}</main>
    </div>
  );
}
