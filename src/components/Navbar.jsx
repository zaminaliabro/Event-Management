import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, CalendarDays, Sun, Moon } from "lucide-react";
import useTheme from "../hooks/useTheme";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/events" },
  { label: "Categories", to: "/categories" },
  { label: "Book", to: "/book" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm transition-colors ${
      isActive
        ? "text-cream after:absolute after:left-3 after:right-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-accent"
        : "text-muted hover:text-cream"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-ink/85 backdrop-blur-md border-b border-line">
      <nav className="max-w-6xl mx-auto px-5" aria-label="Main">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-accent text-ink flex items-center justify-center">
              <CalendarDays size={17} />
            </span>
            <span className="font-display text-lg tracking-tight">
              Event<span className="text-accent">ly</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="p-2 rounded-lg text-muted hover:text-accent transition-colors"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              to="/book"
              className="hidden md:inline-flex items-center px-4 py-2 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90"
            >
              Book tickets
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="md:hidden p-2 text-cream"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5 pt-3 flex flex-col border-t border-line">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-3 border-b border-line last:border-none ${
                  isActive ? "text-accent" : "text-soft"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/book"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex justify-center px-4 py-3 rounded-full bg-accent text-ink text-sm font-medium"
          >
            Book tickets
          </Link>
        </div>
      </div>
    </header>
  );
}
