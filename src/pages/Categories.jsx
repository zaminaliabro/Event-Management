import { Link } from "react-router-dom";
import {
  ArrowRight,
  Music,
  Wrench,
  Presentation,
  Users,
  PartyPopper,
  Trophy,
} from "lucide-react";
import { EVENTS, CATEGORIES } from "../data/events";
import { formatDateRange, formatPrice } from "../lib/format";

const ICONS = { Music, Wrench, Presentation, Users, PartyPopper, Trophy };

export default function Categories() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">
          Explore
        </p>
        <h1 className="text-3xl md:text-5xl font-display mb-4 text-cream">
          Categories
        </h1>
        <p className="text-muted max-w-lg">
          Six kinds of event across the city. Pick one to see everything in it.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {CATEGORIES.map((category) => {
          const Icon = ICONS[category.icon];
          const events = EVENTS.filter((e) => e.category === category.id).sort(
            (a, b) => new Date(a.date) - new Date(b.date),
          );
          const cheapest = Math.min(...events.map((e) => e.price));
          const cover = events[0]?.image;

          return (
            <section
              key={category.id}
              className="group bg-surface border border-line rounded-2xl overflow-hidden flex flex-col shadow-card transition-all duration-300 hover:border-accent/60 hover:shadow-lift"
            >
              <div className="relative aspect-[21/9] overflow-hidden">
                {cover && (
                  <img
                    src={cover}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-black/20" />

                <div className="absolute bottom-4 left-5 right-5 flex items-end gap-3">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent text-ink shrink-0 shadow-sm">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h2 className="text-xl md:text-2xl font-display text-cream">
                      {category.label}
                    </h2>
                    <p className="text-xs text-muted mt-0.5">
                      {events.length} {events.length === 1 ? "event" : "events"}{" "}
                      · from {formatPrice(cheapest)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-4 flex flex-col flex-1">
                <ul className="space-y-3 mb-6 flex-1">
                  {events.slice(0, 3).map((event) => (
                    <li key={event.id}>
                      <Link
                        to={`/events/${event.slug}`}
                        className="flex items-baseline justify-between gap-4 group/item"
                      >
                        <span className="text-sm text-soft group-hover/item:text-accent transition-colors line-clamp-1">
                          {event.title}
                        </span>
                        <span className="text-xs text-muted whitespace-nowrap shrink-0">
                          {formatDateRange(event.date, event.endsAt)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/events?category=${category.id}`}
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:gap-2.5 transition-all"
                >
                  See all {category.label.toLowerCase()}
                  <ArrowRight size={15} />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
