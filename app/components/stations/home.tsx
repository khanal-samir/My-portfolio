import Image from "next/image";
import Link from "next/link";
import { experiences } from "../../lib/data";
import { getYearOnGithub } from "../../lib/github";
import SignalMeter from "./signal-meter";

const current = experiences[0];

export default async function Home() {
  const year = await getYearOnGithub();

  return (
    <div className="home">
      <div className="home-intro">
        <h2 id="home-title" className="headline">
          I’m Samir. I take data-heavy web apps from idea to production.
        </h2>
        <figure className="portrait">
          <Image
            src="/avatar.png"
            alt="Samir giving a thumbs up in front of a mural of blue mountains and coral clouds"
            width={440}
            height={550}
            priority
          />
        </figure>
        <div className="prose-screen">
          <p>
            I’m a full-stack software engineer with 2+ years of professional
            experience, from dashboards to real-time systems. Right now I’m an{" "}
            {current.role} at{" "}
            <a href={current.website} target="_blank" rel="noopener noreferrer">
              Dohoro
            </a>
            .
          </p>
          <p>
            I care about the parts users never see: fast queries, clean APIs,
            and code the next developer can read. Lately I’m exploring AI agents
            and LLM tooling, and I <Link href="/blog">write</Link> about what I
            learn.
          </p>
        </div>
      </div>
      {year && (
        <SignalMeter
          weeks={year.weeks}
          total={year.total}
          longest={year.longest}
          current={year.current}
        />
      )}
    </div>
  );
}
