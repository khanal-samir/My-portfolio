import Contributions from "./components/contributions";
import Education from "./components/education";
import Experience from "./components/experience";
import Hero from "./components/hero";
import RecentPosts from "./components/recent-posts";
import RecentProjects from "./components/recent-projects";
import Stack from "./components/stack";
import Thread from "./components/thread";

// From the open sky down to the street
export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <RecentProjects />
      <Contributions />
      <Experience />
      <Education />
      <Stack />
      <RecentPosts />
      <Thread />
    </div>
  );
}
