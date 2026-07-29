import ProjectCard from './ProjectCard';
import SectionTitle from '../SectionTitle/SectionTitle';

function Projects({ projects }) {
  return (
    <section id="projects" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="03 / Projects" title="Some of My" highlight="Work" />

        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.number} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
