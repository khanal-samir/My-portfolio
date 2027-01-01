import Frame from "../components/subpage/frame";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Frame station="projects">{children}</Frame>;
}
