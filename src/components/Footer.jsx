import { Link } from "react-router-dom";
import { CalendarDays, Mail, Phone, MapPin } from "lucide-react";
import { CATEGORIES } from "../data/events";

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 5.68a4.16 4.16 0 1 0 0 8.32 4.16 4.16 0 0 0 0-8.32Zm0 6.86a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Zm5.3-7.02a.97.97 0 1 1-1.94 0 .97.97 0 0 1 1.94 0Z" />
    </svg>
  );
}

function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z" />
    </svg>
  );
}

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "X", href: "https://x.com", Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-surface mt-24">
      <div className="max-w-6xl mx-auto px-5 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <span className="w-8 h-8 rounded-lg bg-accent text-ink flex items-center justify-center">
              <CalendarDays size={17} />
            </span>
            <span className="font-display text-lg tracking-tight">
              Event<span className="text-accent">ly</span>
            </span>
          </Link>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            Find concerts, workshops, conferences and festivals near you — and
            book a seat in under a minute.
          </p>
        </div>

        <nav aria-label="Browse">
          <h2 className="text-sm font-medium text-cream mb-4">Browse</h2>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/events" className="text-muted hover:text-accent transition-colors">
                All events
              </Link>
            </li>
            <li>
              <Link to="/categories" className="text-muted hover:text-accent transition-colors">
                Categories
              </Link>
            </li>
            <li>
              <Link to="/book" className="text-muted hover:text-accent transition-colors">
                Book tickets
              </Link>
            </li>
            <li>
              <Link to="/bookings" className="text-muted hover:text-accent transition-colors">
                My bookings
              </Link>
            </li>
            <li>
              <Link to="/admin" className="text-muted hover:text-accent transition-colors">
                Dashboard
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Categories">
          <h2 className="text-sm font-medium text-cream mb-4">Categories</h2>
          <ul className="space-y-2.5 text-sm">
            {CATEGORIES.slice(0, 5).map((category) => (
              <li key={category.id}>
                <Link
                  to={`/events?category=${category.id}`}
                  className="text-muted hover:text-accent transition-colors"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-cream mb-4">Contact</h2>
          <ul className="space-y-2.5 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Mail size={15} className="shrink-0" />
              <a href="mailto:hello@evently.pk" className="hover:text-accent transition-colors">
                hello@evently.pk
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="shrink-0" />
              <a href="tel:+922135550100" className="hover:text-accent transition-colors">
                +92 21 3555 0100
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={15} className="shrink-0 mt-0.5" />
              <span>Clifton Block 5, Karachi</span>
            </li>
          </ul>

          <div className="flex items-center gap-3 mt-5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted hover:text-accent transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="max-w-6xl mx-auto px-5 py-5 text-xs text-muted text-center sm:text-left">
          © {new Date().getFullYear()} Evently. A student project — events and
          organisers shown here are fictional.
        </p>
      </div>
    </footer>
  );
}
