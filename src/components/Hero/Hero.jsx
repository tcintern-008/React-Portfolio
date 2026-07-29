import Button from '../Button/Button';

function Hero({ eyebrow, title, description }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-neutral-200"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,197,71,0.15),transparent_60%)] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-5 py-24 md:py-32 flex flex-col gap-6">
        <span className="font-display text-xs font-semibold tracking-widest uppercase text-accent">
          {eyebrow}
        </span>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight max-w-3xl">
          {title}
        </h1>

        <p className="max-w-xl text-neutral-500 text-base md:text-lg">
          {description}
        </p>

        <div className="flex flex-wrap gap-4 mt-2">
          <Button href="#projects" variant="primary">
            View my work ✦
          </Button>
          <Button href="#contact" variant="secondary">
            Get in touch
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
