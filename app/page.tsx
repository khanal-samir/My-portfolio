import Link from "next/link";
import Contributions from "./components/contributions";
import Education from "./components/education";
import Experience from "./components/experience";
import Hero from "./components/hero";
import Item from "./components/item";
import PostBox from "./components/post-box";
import ProjectBox from "./components/project-box";
import StackTray from "./components/stack-tray";
import { getAllBlogs, getAllProjects } from "./lib/mdx";

// Each box sits a little differently: width, drop and angle
const spots = [
  { tilt: -1.4, column: "w-full self-start sm:w-[92%] lg:w-full lg:pt-2" },
  { tilt: 2.2, column: "w-[88%] self-end sm:w-[80%] lg:w-full lg:pt-24" },
  { tilt: -2.6, column: "w-[94%] self-center sm:w-[86%] lg:w-full lg:pt-9" },
];

/** A name card lying on the table, naming what is around it. */
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <Item className="mb-7">
      <h2 className="name-card font-display">{children}</h2>
    </Item>
  );
}

export default function Home() {
  const projects = getAllProjects().slice(0, 3);
  const posts = getAllBlogs().slice(0, 2);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pt-4 lg:gap-28">
      <Hero />

      <section>
        <Tag>Things I&apos;ve made</Tag>
        <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1.12fr_0.86fr_1fr] lg:items-start lg:gap-9">
          {projects.map((project, i) => (
            <ProjectBox
              key={project.slug}
              project={project}
              tilt={spots[i].tilt}
              className={spots[i].column}
            />
          ))}
        </div>
        <Item className="mt-8 text-center">
          <Link href="/projects" className="btn">
            All projects
          </Link>
        </Item>
      </section>

      <section>
        <Tag>Experience</Tag>
        <Experience className="lg:mr-16" />
      </section>

      <div className="grid gap-20 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-start lg:gap-14">
        <section className="mx-auto w-[92%] sm:w-[70%] lg:w-full">
          <Tag>Education</Tag>
          <Education />
        </section>
        <section className="lg:pt-14">
          <Tag>What I build with</Tag>
          <Item className="lg:rotate-[0.9deg]">
            <StackTray />
          </Item>
        </section>
      </div>

      <Contributions />

      {posts.length > 0 && (
        <section>
          <Tag>Things I&apos;ve written</Tag>
          <div className="grid justify-center gap-10 sm:grid-cols-[repeat(auto-fit,minmax(0,340px))] lg:justify-start lg:pl-40">
            {posts.map((post, i) => (
              <Item
                key={post.slug}
                className={i % 2 ? "sm:rotate-2" : "sm:-rotate-2"}
              >
                <PostBox post={post} />
              </Item>
            ))}
          </div>
          <Item className="mt-8 text-center lg:pl-56 lg:text-left">
            <Link href="/blog" className="btn">
              All posts
            </Link>
          </Item>
        </section>
      )}
    </div>
  );
}
