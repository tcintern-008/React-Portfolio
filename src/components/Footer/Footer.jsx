function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-7 px-5">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="font-display font-bold text-sm">Rayyan Bashir</span>
          <span className="text-xs tracking-wide text-accent">SP24-BCS-059</span>
        </div>
        <div className="text-sm text-neutral-400">
          Built while learning React &copy; 2026
        </div>
        <div className="text-xs text-neutral-400 text-right leading-relaxed">
          COMSATS University Islamabad
          <br />
          Sahiwal Campus
        </div>
      </div>
    </footer>
  );
}

export default Footer;
