import ProjectCard from './ProjectCard';

const projectsData = [
  {
    number: '01',
    title: 'FG Drink Corner',
    desc: 'A Java Swing point-of-sale desktop app with SQLite storage and thermal receipt printing.',
    tags: ['Java', 'Swing', 'SQLite'],
  },
  {
    number: '02',
    title: 'BikeBidz',
    desc: 'A two-sided Flutter marketplace app for bike repair, backed by Firebase.',
    tags: ['Flutter', 'Firebase'],
  },
  {
    number: '03',
    title: 'Expense Manager',
    desc: 'A personal expense tracker with full CRUD and auth, built with PHP and MySQL.',
    tags: ['PHP', 'MySQL', 'Bootstrap'],
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
          03 / Projects
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-10">
          Some of My <span className="text-accent">Work</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard key={project.number} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
