import { Layers3 } from "lucide-react";
import { PageShell } from "../../components/PageShell";
import { SectionHero } from "../../components/SectionHero";
import { projects } from "../../data/site";

export default function ProjectsPage() {
  return (
    <PageShell>
      <SectionHero
        label="Projects"
        title="Digital work in progress."
        description="A selection of projects and creator initiatives connected to the SwaggyChris brand."
      />
      <section className="projectsGrid">
        {projects.map((project) => (
          <article className="projectCard" key={project.title}>
            <div className="projectIcon"><Layers3 size={22} /></div>
            <small>{project.status}</small>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="tagList">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}
