function SkillCard({ icon, title, desc, level }) {
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 hover:border-accent/50 transition-colors">
      <div className="text-2xl mb-3">{icon}</div>
      <h3 className="font-display font-semibold mb-1 text-sm">{title}</h3>
      <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4 leading-relaxed">{desc}</p>
      <div className="h-1 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-accent"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}

export default SkillCard;
