function About() {
  return (
    <section id="about" className="py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
          01 / About
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-10">
          Hello, I'm <span className="text-accent">Rayyan</span>
        </h2>

        <div className="grid md:grid-cols-[1fr_340px] gap-10 items-start">
          <div>
            <p className="text-neutral-600 text-lg leading-relaxed mb-7">
              I'm a Computer Science student at COMSATS University Islamabad,
              Sahiwal Campus. I enjoy building things for the web — from
              clean layouts to smooth interactions. Currently exploring the
              full stack, one project at a time.
            </p>
            <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-neutral-900 font-medium text-sm hover:bg-accent2 hover:-translate-y-0.5 transition">
              ✦ Change My Story
            </button>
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
