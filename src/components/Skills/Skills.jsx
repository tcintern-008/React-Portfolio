import SkillCard from './SkillCard';
import SectionTitle from '../SectionTitle/SectionTitle';
import Button from '../Button/Button';

function Skills({ skills, learning }) {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-800"
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle eyebrow="Skills" title="What I" highlight="Work With" />

        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-8">
          {skills.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>

        <Button variant="secondary">Show Extra Info</Button>

        <div className="mt-5">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6">
            <h4 className="font-display font-semibold mb-4 text-sm">
              Currently Learning
            </h4>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-neutral-500 dark:text-neutral-400">
              {learning.map((item) => (
                <li
                  key={item}
                  className="pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-accent"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
