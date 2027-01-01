import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import Sheet, { type CellDef } from "./components/grid/sheet";
import Rows from "./components/grid/rows";
import Chart from "./components/grid/chart";
import { CopyEmail, Paint, Pull } from "./components/grid/toys";
import {
  education,
  email,
  experiences,
  githubUsername,
  socials,
  techStack,
} from "./lib/data";
import { getYearOnGithub } from "./lib/github";
import { getAllBlogs, getAllProjects } from "./lib/mdx";

const current = experiences[0];
const resume = "/samir-khanal-resume.pdf";
const out = { target: "_blank", rel: "noopener noreferrer" };
const alt =
  "Samir giving a thumbs up in front of a mural of blue mountains and coral clouds";

const dateLabel = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default async function Home() {
  const projects = getAllProjects().slice(0, 3);
  const posts = getAllBlogs();
  const year = await getYearOnGithub();
  const github = `https://github.com/${githubUsername}`;

  const projectCells: CellDef[] = projects.map((p, i) => {
    const [title, subtitle] = p.title.split(" — ");
    return {
      id: p.slug,
      c: i + 1,
      r: 1,
      tone: ["pink", undefined, undefined][i],
      name: title,
      short: "Project",
      alias: ["project", "projects"],
      keys: p.tech.join(" "),
      formula: `=PROJECT("${title}")`,
      open: [0.52, 0.7],
      rest: (
        <div className="face">
          <h2 className="title title-m">{title}</h2>
          <p className="note">{subtitle ?? p.status ?? `${p.type} project`}</p>
          <p className="note foot" data-pin="bottom">
            {p.tech.slice(0, 3).join(", ")}
          </p>
        </div>
      ),
      full: (
        <>
          <h2>{p.title}</h2>
          <p className="lead">{p.description}</p>
          <p className="actions">
            <Link className="btn btn-solid" href={`/projects/${p.slug}`}>
              Read the project
            </Link>
            {p.github && (
              <a className="btn" href={p.github} {...out}>
                Source code <ArrowUpRight size={16} />
              </a>
            )}
            {p.live && (
              <a className="btn" href={p.live} {...out}>
                Live demo <ArrowUpRight size={16} />
              </a>
            )}
          </p>
          <ul className="tags">
            {p.tech.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.sections.slice(0, 2).map((s) => (
            <div key={s.title}>
              <h3 className="mt-5">{s.title}</h3>
              <p>{s.content}</p>
            </div>
          ))}
        </>
      ),
    };
  });

  const cells: CellDef[] = [
    {
      id: "about",
      c: 0,
      r: 0,
      cs: 2,
      tone: "ultra",
      name: "Samir Khanal",
      short: "Full-stack engineer",
      alias: ["about", "intro", "home"],
      formula: '=ABOUT("Samir Khanal")',
      open: [0.56, 0.6],
      rest: (
        <div className="face face-name">
          <h1 data-rubber>
            <span>Samir</span> <span>Khanal</span>
          </h1>
          <p>
            Full-stack engineer. I build data-heavy web apps, from idea to
            production.
          </p>
        </div>
      ),
      full: (
        <>
          <h2>About me</h2>
          <p className="lead">
            I&apos;m a full-stack software engineer with 2+ years of
            professional experience, from dashboards to real-time systems. Right
            now I&apos;m an {current.role} at{" "}
            <a href={current.website} {...out}>
              Dohoro
            </a>
            .
          </p>
          <p className="lead">
            I care about the parts users never see: fast queries, clean APIs,
            and code the next developer can read. Lately I&apos;m exploring AI
            agents and LLM tooling, and I <Link href="/blog">write</Link> about
            what I learn.
          </p>
        </>
      ),
    },
    {
      id: "photo",
      c: 2,
      r: 0,
      name: "Photo",
      short: "Thumbs up",
      alias: ["picture", "avatar"],
      formula: '=IMAGE("avatar.png")',
      open: [0.42, 0.82],
      rest: (
        <Image
          className="portrait"
          src="/avatar.png"
          alt={alt}
          fill
          sizes="(min-width: 960px) 22vw, 100vw"
          priority
        />
      ),
      full: (
        <>
          <h2>That is me</h2>
          <Image
            className="portrait-big"
            src="/avatar.png"
            alt={alt}
            width={1024}
            height={1280}
            sizes="(min-width: 960px) 42vw, 100vw"
          />
        </>
      ),
    },
    {
      id: "now",
      c: 3,
      r: 0,
      name: "Now",
      short: "At Dohoro",
      alias: ["current"],
      keys: "job work dohoro",
      formula: '=NOW("Dohoro")',
      open: [0.5, 0.66],
      rest: (
        <div className="face">
          <p className="note">Right now</p>
          <h2 className="title">{current.role}</h2>
          <p className="note foot" data-pin="bottom">
            at Dohoro, since April 2026
          </p>
        </div>
      ),
      full: (
        <>
          <h2>{current.role}</h2>
          <p className="note">
            <a href={current.website} {...out}>
              {current.company}
            </a>
            , {current.duration}, {current.type.toLowerCase()}
          </p>
          <p className="lead">{current.description}</p>
        </>
      ),
    },
    {
      id: "contact",
      c: 4,
      r: 0,
      tone: "tangerine",
      name: "Contact",
      short: "Email and resume",
      alias: ["email", "resume", "cv", "hire"],
      keys: "github linkedin twitter",
      formula: `=MAILTO("${email}")`,
      rest: (
        <div className="face face-contact">
          <h2 className="title title-m">Say hello</h2>
          <a className="mail" href={`mailto:${email}`}>
            {email}
          </a>
          <div className="foot" data-pin="bottom">
            <div className="actions">
              <a className="btn btn-solid" href={resume} {...out}>
                <FileText size={16} /> Resume
              </a>
              <CopyEmail />
            </div>
            <div className="socials">
              {socials.map(({ name, href, icon: Icon }) => (
                <a key={name} href={href} aria-label={name} {...out}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "experience",
      c: 0,
      r: 1,
      rs: 2,
      name: "Experience",
      short: `${experiences.length} roles`,
      alias: ["work", "jobs", "job"],
      keys: experiences.map((e) => e.company).join(" "),
      formula: `=EXPERIENCE("Sync GTM")`,
      open: [0.68, 0.84],
      rest: (
        <div className="face">
          <h2 className="title">Experience</h2>
          <ul className="roles">
            {experiences.map((e) => (
              <li key={e.company}>
                <strong>
                  {e.company.replace(" Management Pvt. Ltd.", "")}
                </strong>
                <span>{e.role}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
      full: (
        <>
          <h2>Experience</h2>
          <div className="jobs">
            {experiences.map((e) => (
              <article key={e.company}>
                <h3>{e.role}</h3>
                <p className="note">
                  <a href={e.website} {...out}>
                    {e.company}
                  </a>
                  <br />
                  {e.duration}, {e.type.toLowerCase()}
                </p>
                <p>{e.description}</p>
                <ul className="bullets">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ul className="tags">
                  {e.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </>
      ),
    },
    {
      id: "education",
      c: 1,
      r: 2,
      tone: "mint",
      name: "Education",
      short: "Tribhuvan University",
      alias: ["school", "university", "college", "degree"],
      keys: "csit study",
      formula: '=EDUCATION("Tribhuvan University")',
      open: [0.48, 0.6],
      rest: (
        <div className="face">
          <h2 className="title title-s">Education</h2>
          <p className="note strong">{education.school}</p>
          <p className="note foot" data-pin="bottom">
            BSc CSIT, since 2023
          </p>
        </div>
      ),
      full: (
        <>
          <h2>Education</h2>
          <h3>{education.school}</h3>
          <p className="lead">{education.degree}</p>
          <p className="note">{education.duration}</p>
          <p>{education.description}</p>
        </>
      ),
    },
    ...projectCells,
    {
      id: "rows",
      c: 4,
      r: 1,
      rs: 2,
      tone: "ink",
      name: "100,000 rows",
      short: "Fling the table",
      alias: ["rows", "table"],
      keys: "virtualisation virtualization batch demo",
      formula: "=ROWS(1, 100000)",
      open: [0.55, 0.86],
      rest: (
        <div className="face face-rows">
          <p className="huge" data-rubber>
            100k
          </p>
          <h2 className="title title-s">rows in one cell</h2>
          <ul className="ledger" aria-hidden>
            {[62, 38, 74, 50, 66].map((w, i) => (
              <li key={w}>
                <span>{(99_996 + i).toLocaleString("en-US")}</span>
                <i style={{ width: `${w}%` }} />
              </li>
            ))}
          </ul>
          <p className="note foot" data-pin="bottom">
            Open it, throw the table, then update 10,000 cells at once.
          </p>
        </div>
      ),
      full: (
        <>
          <h2>100,000 rows</h2>
          <p className="note">
            Row virtualisation and batch updates, written by hand: the kind of
            work I did at Sync GTM.
          </p>
          <Rows />
        </>
      ),
    },
    {
      id: "contributions",
      c: 1,
      r: 3,
      cs: 3,
      name: "Contributions",
      short: year
        ? `${year.total.toLocaleString("en-US")} in the last year`
        : "On GitHub",
      alias: ["github", "commits"],
      keys: "activity graph",
      formula: year
        ? `=SUM(contributions) returns ${year.total.toLocaleString("en-US")}`
        : "=SUM(contributions)",
      open: [0.74, 0.62],
      rest: year ? (
        <div className="face face-chart">
          <h2 className="title title-s">
            {year.total.toLocaleString("en-US")} contributions this year
          </h2>
          <Chart weeks={year.weeks} label="Contributions per week" />
        </div>
      ) : (
        <div className="face">
          <h2 className="title title-s">Contributions</h2>
          <p className="note">
            <a href={github} {...out}>
              See my activity on GitHub
            </a>
          </p>
        </div>
      ),
      full: year ? (
        <>
          <h2>
            {year.total.toLocaleString("en-US")} contributions in the last year
          </h2>
          <Chart weeks={year.weeks} label="Contributions per week, enlarged" />
          <dl className="stats">
            <div>
              <dt>Longest streak</dt>
              <dd>{year.longest} days</dd>
            </div>
            <div>
              <dt>Current streak</dt>
              <dd>{year.current} days</dd>
            </div>
          </dl>
          <p className="actions">
            <a className="btn btn-solid" href={github} {...out}>
              GitHub profile <ArrowUpRight size={16} />
            </a>
          </p>
        </>
      ) : undefined,
    },
    {
      id: "stack",
      c: 0,
      r: 3,
      name: "Stack",
      short: `${techStack.length} tools`,
      alias: ["skills", "tools"],
      keys: techStack.map((t) => t.name).join(" "),
      formula: `=COUNTA(stack) returns ${techStack.length}`,
      open: [0.46, 0.7],
      rest: (
        <div className="face">
          <h2 className="title title-s">Stack</h2>
          <ul className="icons" aria-label="Some of the tools I use">
            {techStack.slice(0, 18).map(({ name, icon: Icon }) => (
              <li key={name} title={name}>
                <Icon size={19} aria-label={name} />
              </li>
            ))}
          </ul>
        </div>
      ),
      full: (
        <>
          <h2>Stack</h2>
          <ul className="tools">
            {techStack.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a href={href} {...out}>
                  <Icon size={18} aria-hidden />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "blog",
      c: 2,
      r: 2,
      name: "Blog",
      short: posts[0]?.title ?? "Notes",
      alias: ["posts", "writing"],
      keys: posts.map((p) => p.title).join(" "),
      formula: `=LATEST("blog")`,
      open: [0.48, 0.62],
      rest: (
        <div className="face">
          <h2 className="title title-s">Blog</h2>
          {posts[0] && (
            <p className="note strong">
              <Link href={`/blog/${posts[0].slug}`}>
                {posts[0].title.split(":")[0]}
              </Link>
            </p>
          )}
          {posts[0] && (
            <p className="note foot" data-pin="bottom">
              {posts[0].readTime}
            </p>
          )}
        </div>
      ),
      full: (
        <>
          <h2>Blog</h2>
          {posts.map((p) => (
            <article key={p.slug} className="post">
              <h3>
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </h3>
              <p className="note">
                {dateLabel(p.date)}, {p.readTime}
              </p>
              <p>{p.description}</p>
            </article>
          ))}
          <p className="actions">
            <Link className="btn btn-solid" href="/blog">
              All posts
            </Link>
          </p>
        </>
      ),
    },
    {
      id: "pull",
      c: 3,
      r: 2,
      name: "Pull",
      short: "A rubber toy",
      alias: ["toy"],
      keys: "stretch rubber play fun",
      formula: '=STRETCH("pull")',
      rest: (
        <>
          <Pull />
          <p className="note pull-hint" data-pin="bottom">
            Drag the word and let go
          </p>
        </>
      ),
    },
    {
      id: "paint",
      c: 4,
      r: 3,
      name: "Fill colour",
      short: "Paint A1",
      alias: ["paint", "colour", "color"],
      formula: "=FILL(A1)",
      rest: (
        <div className="face">
          <h2 className="title title-s">Paint my name</h2>
          <Paint />
          <p className="note foot" data-pin="bottom">
            <a href={`mailto:${email}`}>
              <Mail size={14} /> or just email me
            </a>
          </p>
        </div>
      ),
    },
  ];

  return <Sheet cells={cells} />;
}
