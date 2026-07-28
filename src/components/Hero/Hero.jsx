function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,197,71,0.15),transparent_60%)] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-5 py-24 md:py-32 flex flex-col gap-6">
        <span className="font-display text-xs font-semibold tracking-widest uppercase text-accent">
          COMSATS University Islamabad · Sahiwal Campus
        </span>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight max-w-3xl">
          Hi, I'm Rayyan — I build things for the{' '}
          <span className="text-accent">web</span>.
        </h1>

        <p className="max-w-xl text-neutral-500 text-base md:text-lg">
          CS undergrad and software development intern, currently learning
          React while working my way toward DevOps &amp; data engineering.
        </p>

        <div className="flex flex-wrap gap-4 mt-2">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-neutral-900 font-medium text-sm hover:bg-accent2 hover:-translate-y-0.5 transition"
          >
            View my work ✦
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-neutral-300 text-sm font-medium hover:border-accent hover:text-accent transition"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
