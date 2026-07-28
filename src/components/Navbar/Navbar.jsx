const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-xl font-extrabold">
          RB<span className="text-accent">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-4 py-2 rounded-full text-sm text-neutral-500 hover:text-accent hover:bg-accent/10 transition"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className="block w-6 h-0.5 bg-neutral-900"></span>
          <span className="block w-6 h-0.5 bg-neutral-900"></span>
          <span className="block w-6 h-0.5 bg-neutral-900"></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
