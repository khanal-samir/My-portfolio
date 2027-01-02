import Education from "./components/education";
import Experience from "./components/experience";
import Hero from "./components/hero";
import RecentPosts from "./components/recent-posts";
import RecentProjects from "./components/recent-projects";
import Stack from "./components/stack";
import YearClimb from "./components/year-climb";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 md:gap-32">
      <Hero />
      <RecentProjects />
      <Experience />
      <Education />
      <YearClimb />
      <Stack />
      <RecentPosts />
    </div>
  );
}
