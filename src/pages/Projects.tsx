import SectionHead from "../components/SectionHead";
import ProjectsGrid from "../components/ProjectsGrid";
import { underlined } from "../components/Underline";
import { t } from "../i18n";

export default function Projects() {
  return (
    <section id="work" className="page-top">
      <SectionHead
        eyebrow={t("PROJECTS")}
        title={underlined("Things I’ve <u>built</u>.")}
        note={t("My own projects first, then work from industry and university systems, and my games at the end.")}
      />
      <ProjectsGrid />
    </section>
  );
}
