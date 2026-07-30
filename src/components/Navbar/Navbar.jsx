import { useState } from 'react';

function Navbar({ links, darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          Rayyan Bashir
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`text-sm font-medium transition-colors ${
                  activeLink === link.href
                    ? 'text-accent'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-accent'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle theme"
            onClick={onToggleTheme}
            className="w-9 h-9 grid place-items-center rounded-full border border-neutral-200 dark:border-neutral-800 hover:border-accent text-sm transition"
          >
            {darkMode ? '🌙' : '☀️'}
          </button>

          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            <span className="block w-5 h-0.5 bg-neutral-900 dark:bg-white"></span>
            <span className="block w-5 h-0.5 bg-neutral-900 dark:bg-white"></span>
            <span className="block w-5 h-0.5 bg-neutral-900 dark:bg-white"></span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-1 px-6 pb-5 border-t border-neutral-200 dark:border-neutral-800 pt-3">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`block py-2 text-sm font-medium ${
                  activeLink === link.href
                    ? 'text-accent'
                    : 'text-neutral-600 dark:text-neutral-400'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
