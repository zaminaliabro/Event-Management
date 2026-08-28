import { Link } from "react-router-dom";
import { Compass, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-5 py-24 md:py-32 text-center">
      <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-raised text-accent mb-6">
        <Compass size={28} />
      </span>

      <p className="text-sm uppercase tracking-[0.2em] text-accent mb-3">
        404
      </p>
      <h1 className="text-3xl md:text-4xl font-display mb-4">
        We couldn&apos;t find that page
      </h1>
      <p className="text-muted mb-9">
        The event may have been removed, or the link might be mistyped. Try
        browsing what is coming up instead.
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90"
        >
          Browse events
          <ArrowRight size={15} />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 rounded-full border border-line text-cream text-sm font-medium transition hover:border-accent hover:text-accent"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
