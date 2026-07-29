import SkillCard from './SkillCard';
import SectionTitle from '../SectionTitle/SectionTitle';
import Button from '../Button/Button';

function Skills({ skills, learning }) {
  return (
    <section
      id="skills"
      className="py-24 px-5 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="02 / Skills" title="What I" highlight="Work With" />
        <p className="text-sm text-neutral-400 italic mb-10 -mt-6">
          👆 Hover a card to see it react
        </p>

        <div className="grid gap-5 grid-cols-2 md:grid-cols-4 mb-10">
          {skills.map((skill) => (
            <SkillCard key={skill.title} {...skill} />
          ))}
        </div>

        <Button variant="secondary">▼ Show Extra Info</Button>

        <div className="mt-5">
          <div className="bg-white border border-neutral-200 border-l-4 border-l-accent rounded-xl p-8">
            <h4 className="font-display font-bold mb-4">
              📚 Currently Learning
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-neutral-500">
              {learning.map((item) => (
                <li
                  key={item}
                  className="pl-5 relative before:content-['→'] before:absolute before:left-0 before:text-accent"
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
