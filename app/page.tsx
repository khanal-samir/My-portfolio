import Radio from "./components/radio/radio";
import Blog from "./components/stations/blog";
import Contact from "./components/stations/contact";
import Education from "./components/stations/education";
import Home from "./components/stations/home";
import Projects from "./components/stations/projects";
import Stack from "./components/stations/stack";
import Work from "./components/stations/work";

export default function Page() {
  return (
    <main>
      {/* Same order as the station list in radio/stations.ts */}
      <Radio
        panels={[
          <Home key="home" />,
          <Work key="work" />,
          <Projects key="projects" />,
          <Education key="education" />,
          <Stack key="stack" />,
          <Blog key="blog" />,
          <Contact key="contact" />,
        ]}
      />
    </main>
  );
}
