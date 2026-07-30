function ProjectCard({ title, desc, tags }) {
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:border-accent/50 hover:shadow-sm transition">
      <h3 className="font-display font-semibold text-base mb-2">{title}</h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5 leading-relaxed">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium text-neutral-600 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProjectCard;
