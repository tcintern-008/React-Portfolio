function SectionTitle({ eyebrow, title, highlight }) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-8 h-px bg-accent"></span>
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
    </div>
  );
}

export default SectionTitle;
