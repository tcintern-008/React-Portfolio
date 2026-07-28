import SkillCard from './SkillCard';

const skillsData = [
  {
    icon: '🌐',
    title: 'HTML5',
    desc: 'Semantic markup, accessibility, structured layouts',
    level: 90,
  },
  {
    icon: '🎨',
    title: 'CSS3 / Tailwind',
    desc: 'Flexbox, Grid, utility-first styling, responsive design',
    level: 85,
  },
  {
    icon: '⚡',
    title: 'JavaScript',
    desc: 'DOM manipulation, events, ES6+ features',
    level: 75,
  },
  {
    icon: '💎',
    title: 'Flutter',
    desc: 'Widgets, Material & Cupertino, hot reload',
    level: 70,
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-5 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
          02 / Skills
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-3">
          What I <span className="text-accent">Work With</span>
        </h2>
        <p className="text-sm text-neutral-400 italic mb-10">
          👆 Hover a card to see it react
        </p>

        <div className="grid gap-5 grid-cols-2 md:grid-cols-4 mb-10">
          {skillsData.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>

        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-neutral-300 text-sm font-medium hover:border-accent hover:text-accent transition">
          ▼ Show Extra Info
        </button>

        <div className="mt-5">
          <div className="bg-white border border-neutral-200 border-l-4 border-l-accent rounded-xl p-8">
            <h4 className="font-display font-bold mb-4">
              📚 Currently Learning
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-neutral-500">
              <li className="pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-accent">
                React.js — component-based UI building
              </li>
              <li className="pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-accent">
                .NET — backend fundamentals
              </li>
              <li className="pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-accent">
                MySQL — relational databases
              </li>
              <li className="pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-accent">
                Git &amp; GitHub — version control workflows
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
