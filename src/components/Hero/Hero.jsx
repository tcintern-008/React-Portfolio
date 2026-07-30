import Button from '../Button/Button';

function Hero({ eyebrow, title, description }) {
  return (
    <section
      id="home"
      className="border-b border-neutral-200 dark:border-neutral-800"
    >
      <div className="max-w-5xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-[1fr_auto] gap-12 items-center">
        <div className="flex flex-col gap-6">
          <span className="text-sm font-semibold tracking-wide text-accent">
            {eyebrow}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] max-w-xl">
            {title}
          </h1>

          <p className="max-w-lg text-neutral-600 dark:text-neutral-400 text-base leading-relaxed">
            {description}
          </p>

          <div className="flex flex-wrap gap-3 mt-2">
            <Button href="#projects" variant="primary">
              View my work
            </Button>
            <Button href="#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>

        <div className="justify-self-center md:justify-self-end">
          <img
            src={`${import.meta.env.BASE_URL}profile.jpeg`}
            alt="Rayyan Bashir"
            className="w-40 h-40 md:w-52 md:h-52 rounded-2xl object-cover border border-neutral-200 dark:border-neutral-800 shadow-sm"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
