function SectionTitle({ eyebrow, title, highlight }) {
  return (
    <div className="mb-10">
      <div className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl md:text-4xl font-extrabold">
        {title} <span className="text-accent">{highlight}</span>
      </h2>
    </div>
  );
}

export default SectionTitle;
