import { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';
import Button from '../Button/Button';

function About({ short, full }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle eyebrow="About" title="Hello, I'm" highlight="Rayyan" />

        <div className="grid md:grid-cols-[1fr_300px] gap-12 items-start">
          <div>
            <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed mb-6">
              {expanded ? full : short}
            </p>
            <Button variant="secondary" onClick={() => setExpanded(!expanded)}>
              {expanded ? 'Show Less' : 'Show More'}
            </Button>
          </div>

          <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 text-center">
            <div className="text-xs font-semibold tracking-wide uppercase text-neutral-400 dark:text-neutral-500 mb-4">
              Live Date &amp; Time
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-3xl font-bold text-accent">
                --:--:--
              </span>
              <span className="text-sm text-neutral-500 dark:text-neutral-400">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
