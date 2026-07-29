function Footer({ name, regNo, campus, campusLine2 }) {
  return (
    <footer className="border-t border-neutral-200 py-7 px-5">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="font-display font-bold text-sm">{name}</span>
          <span className="text-xs tracking-wide text-accent">{regNo}</span>
        </div>
        <div className="text-sm text-neutral-400">
          Built while learning React &copy; 2026
        </div>
        <div className="text-xs text-neutral-400 text-right leading-relaxed">
          {campus}
          <br />
          {campusLine2}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
