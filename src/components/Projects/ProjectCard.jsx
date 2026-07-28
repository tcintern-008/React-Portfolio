function ProjectCard({ number, title, desc, tags }) {
  return (
    <div className="group relative bg-neutral-50 border border-neutral-200 rounded-xl p-8 overflow-hidden hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl transition">
      <div className="font-display text-5xl font-extrabold text-neutral-200 mb-3 group-hover:text-accent/20 transition">
        {number}
      </div>
      <h3 className="font-display font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm text-neutral-500 mb-5">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;
