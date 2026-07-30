function Footer({ name, regNo, campus, campusLine2 }) {
  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 py-6 px-6">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-sm">
        <div>
          <span className="font-display font-semibold">{name}</span>{' '}
          <span className="text-neutral-400 dark:text-neutral-600">· {regNo}</span>
        </div>
        <div className="text-neutral-400 dark:text-neutral-600">
          &copy; 2026
        </div>
        <div className="text-neutral-400 dark:text-neutral-600 text-right">
          {campus}, {campusLine2}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
