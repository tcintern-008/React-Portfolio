import ProjectCard from './ProjectCard';
import SectionTitle from '../SectionTitle/SectionTitle';

function Projects({ projects }) {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle eyebrow="Projects" title="Some of My" highlight="Work" />

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.number} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
