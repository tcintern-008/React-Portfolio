import SectionTitle from '../SectionTitle/SectionTitle';
import Button from '../Button/Button';

function About({ intro }) {
  return (
    <section id="about" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="01 / About" title="Hello, I'm" highlight="Rayyan" />

        <div className="grid md:grid-cols-[1fr_340px] gap-10 items-start">
          <div>
            <p className="text-neutral-600 text-lg leading-relaxed mb-7">
              {intro}
            </p>
            <Button variant="primary">✦ Change My Story</Button>
          </div>

          <div className="relative bg-neutral-100 border border-neutral-200 rounded-xl p-8 text-center overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-accent2"></div>
            <div className="text-xs font-semibold tracking-widest uppercase text-neutral-500 mb-5">
              Live Date &amp; Time
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-display text-4xl font-extrabold text-accent">
                --:--:--
              </span>
              <span className="text-sm text-neutral-500">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
