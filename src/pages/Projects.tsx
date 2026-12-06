import SectionHead from "../components/SectionHead";
import Underline from "../components/Underline";
import ProjectsGrid from "../components/ProjectsGrid";

export default function Projects() {
  return (
    <section id="work" className="page-top">
      <SectionHead
        eyebrow="PROJECTS"
        title={<>Things I’ve <Underline>built</Underline>.</>}
        note="My own projects first, then work from industry and university systems."
      />
      <ProjectsGrid />
    </section>
  );
}
