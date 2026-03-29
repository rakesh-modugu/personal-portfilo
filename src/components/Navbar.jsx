import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="w-full max-w-5xl rounded-full backdrop-blur-md bg-gray-900/80 border border-gray-700 shadow-lg px-6 py-3 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent whitespace-nowrap"
        >
          &lt;Rakesh /&gt;
        </a>

        {/* Center Nav Links — hidden on mobile */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-gray-300 hover:text-emerald-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Resume button — always visible */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-4 py-1.5 rounded-full border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-gray-900 transition-all duration-300 hover:shadow-[0_0_12px_rgba(52,211,153,0.4)]"
          >
            Resume
          </a>

          {/* Hamburger — visible on mobile */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 group"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-6 bg-gray-300 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gray-300 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-gray-300 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-16 left-4 right-4 rounded-2xl backdrop-blur-md bg-gray-900/90 border border-gray-700 shadow-xl px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start text-sm font-medium px-4 py-1.5 rounded-full border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-gray-900 transition-all duration-300"
          >
            Resume
          </a>
        </div>
      )}
    </div>
  );
}
