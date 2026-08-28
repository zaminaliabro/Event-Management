import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Ticket,
  ArrowLeft,
  LogOut,
  Sun,
  Moon,
  X,
} from "lucide-react";
import useTheme from "../hooks/useTheme";
import { getSession, logout } from "./auth";

const NAV = [
  { label: "Overview", to: "/admin", end: true, Icon: LayoutDashboard },
  { label: "Events", to: "/admin/events", end: false, Icon: CalendarDays },
  { label: "Bookings", to: "/admin/bookings", end: false, Icon: Ticket },
];

export default function Sidebar({ onNavigate, showClose = false }) {
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const session = getSession();

  const handleLogout = () => {
    logout();
    onNavigate?.();
    navigate("/admin/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
      isActive
        ? "bg-raised text-cream font-medium"
        : "text-muted hover:text-cream hover:bg-raised/60"
    }`;

  return (
    <div className="flex flex-col h-full bg-surface border-r border-line">
      {/* Brand */}
      <div className="flex items-center justify-between gap-2 h-16 px-5 border-b border-line shrink-0">
        <Link to="/admin" onClick={onNavigate} className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-accent text-ink flex items-center justify-center shrink-0">
            <LayoutDashboard size={17} />
          </span>
          <span className="font-display text-lg tracking-tight text-cream">
            Event<span className="text-accent">ly</span>
          </span>
          <span className="px-1.5 py-0.5 rounded text-[0.6rem] uppercase tracking-wider bg-raised text-muted">
            Admin
          </span>
        </Link>

        {showClose && (
          <button
            onClick={onNavigate}
            aria-label="Close menu"
            className="p-2 -mr-2 text-muted hover:text-cream lg:hidden"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Dashboard">
        <p className="px-3 py-2 text-[0.65rem] uppercase tracking-[0.15em] text-faint">
          Manage
        </p>
        {NAV.map(({ label, to, end, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={linkClass}
          >
            <Icon size={17} className="shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Footer actions */}
      <div className="p-3 border-t border-line space-y-1 shrink-0">
        {session && (
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <span className="w-8 h-8 rounded-full bg-raised text-accent flex items-center justify-center text-xs font-semibold shrink-0">
              {session.name.charAt(0)}
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-cream truncate">
                {session.name}
              </span>
              <span className="block text-xs text-faint truncate">
                @{session.username}
              </span>
            </span>
          </div>
        )}

        <button
          onClick={toggle}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-cream hover:bg-raised/60 transition-colors"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>

        <Link
          to="/"
          onClick={onNavigate}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-cream hover:bg-raised/60 transition-colors"
        >
          <ArrowLeft size={17} />
          Back to site
        </Link>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-critical hover:bg-raised/60 transition-colors"
        >
          <LogOut size={17} />
          Log out
        </button>
      </div>
    </div>
  );
}
