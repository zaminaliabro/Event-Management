import { Link } from "react-router-dom";
import { CalendarDays, MapPin } from "lucide-react";
import EventPoster from "./EventPoster";
import { getCategory } from "../data/events";
import { formatDateRange, formatTime, formatPrice } from "../lib/format";

export default function EventCard({ event, priority = false }) {
  const category = getCategory(event.category);
  const almostGone = event.ticketsLeft <= event.capacity * 0.1;
  const start = new Date(event.date);

  return (
    <article className="group relative bg-surface border border-line rounded-2xl overflow-hidden flex flex-col shadow-card transition-all duration-300 hover:border-accent/60 hover:shadow-lift hover:-translate-y-1 focus-within:border-accent">
      <div className="relative">
        <EventPoster
          event={event}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Date chip — poster ke upar, calendar tear-off jaisa */}
        <div className="absolute top-3 left-3 w-12 rounded-lg bg-ink/85 backdrop-blur-sm border border-white/10 overflow-hidden text-center">
          <div className="bg-accent text-ink text-[0.6rem] font-semibold uppercase tracking-wider py-0.5">
            {start.toLocaleDateString("en-GB", { month: "short" })}
          </div>
          <div className="text-cream text-lg font-display leading-tight py-1">
            {start.getDate()}
          </div>
        </div>

        {almostGone && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[0.68rem] font-semibold bg-accent text-ink shadow-sm">
            Almost sold out
          </span>
        )}

        <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[0.68rem] font-medium bg-black/55 text-white backdrop-blur-sm">
          {category?.label.replace(/s$/, "")}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-display leading-snug mb-3 text-cream">
          <Link
            to={`/events/${event.slug}`}
            className="after:absolute after:inset-0 focus:outline-none group-hover:text-accent transition-colors"
          >
            {event.title}
          </Link>
        </h3>

        <dl className="text-sm text-muted space-y-1.5 mb-4">
          <div className="flex items-start gap-2">
            <dt className="sr-only">Date and time</dt>
            <CalendarDays size={15} className="mt-0.5 shrink-0" />
            <dd>
              {formatDateRange(event.date, event.endsAt)} ·{" "}
              {formatTime(event.date)}
            </dd>
          </div>
          <div className="flex items-start gap-2">
            <dt className="sr-only">Venue</dt>
            <MapPin size={15} className="mt-0.5 shrink-0" />
            <dd className="line-clamp-1">
              {event.venue.name}, {event.venue.city}
            </dd>
          </div>
        </dl>

        <p className="text-sm text-soft leading-relaxed mb-5 line-clamp-2">
          {event.summary}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-line">
          <span>
            <span className="block text-[0.68rem] uppercase tracking-wider text-muted">
              {event.price === 0 ? "Entry" : "From"}
            </span>
            <span className="text-accent font-semibold">
              {formatPrice(event.price)}
            </span>
          </span>
          <span className="text-sm text-muted group-hover:text-accent transition-colors">
            View details →
          </span>
        </div>
      </div>
    </article>
  );
}
