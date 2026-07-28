function SkillCard({ icon, title, desc, level }) {
  return (
    <div className="group bg-white border border-neutral-200 rounded-xl p-6 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-display font-bold mb-1.5">{title}</h3>
      <p className="text-sm text-neutral-500 mb-4">{desc}</p>
      <div className="h-1 rounded-full bg-neutral-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}

export default SkillCard;
