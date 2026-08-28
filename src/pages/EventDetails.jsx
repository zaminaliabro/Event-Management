import { Link, useParams, Navigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  Users,
  Mail,
  Phone,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import EventCard from "../components/EventCard";
import Countdown from "../components/Countdown";
import { EVENTS, getEventBySlug, getCategory } from "../data/events";
import { formatDateRange, formatTime, formatPrice } from "../lib/format";

function InfoRow({ Icon, label, children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-raised text-accent shrink-0">
        <Icon size={16} />
      </span>
      <div className="min-w-0">
        <dt className="text-[0.68rem] uppercase tracking-[0.14em] text-muted mb-0.5">
          {label}
        </dt>
        <dd className="text-sm text-cream">{children}</dd>
      </div>
    </div>
  );
}

export default function EventDetails() {
  const { slug } = useParams();
  const event = getEventBySlug(slug);

  if (!event) return <Navigate to="/404" replace />;

  const category = getCategory(event.category);
  const sold = event.capacity - event.ticketsLeft;
  const soldPct = Math.round((sold / event.capacity) * 100);

  const related = EVENTS.filter(
    (e) => e.category === event.category && e.id !== event.id,
  ).slice(0, 3);

  return (
    <div>
      {/* ---------- Cinematic hero ---------- */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10">
          {event.image ? (
            <img
              src={event.image}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-raised" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/45" />
        </div>

        <div className="max-w-6xl mx-auto px-5 pt-6 pb-12 md:pb-16">
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm text-soft hover:text-accent transition-colors mb-12 md:mb-24"
          >
            <ArrowLeft size={15} />
            Back to all events
          </Link>

          <div className="max-w-2xl">
            <Link
              to={`/events?category=${event.category}`}
              className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-accent text-ink mb-5 hover:opacity-90 transition"
            >
              {category?.label}
            </Link>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display leading-[1.08] mb-5 text-cream">
              {event.title}
            </h1>

            <p className="text-soft text-base md:text-lg leading-relaxed mb-7">
              {event.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-soft mb-8">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} className="text-accent" />
                {formatDateRange(event.date, event.endsAt)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={15} className="text-accent" />
                {formatTime(event.date)} – {formatTime(event.endsAt)}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-accent" />
                {event.venue.city}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={`/book?event=${event.slug}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-ink text-sm font-semibold shadow-lift transition hover:opacity-90 hover:gap-3"
              >
                {event.price === 0 ? "Register free" : "Book tickets"}
                <ArrowRight size={16} />
              </Link>
              <span className="text-sm text-muted">
                <span className="text-accent font-semibold text-base">
                  {formatPrice(event.price)}
                </span>{" "}
                per person
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Body ---------- */}
      <div className="max-w-6xl mx-auto px-5 py-12 md:py-16 grid lg:grid-cols-[1fr_340px] gap-12">
        <div className="space-y-12 min-w-0">
          <section>
            <h2 className="text-2xl font-display mb-5 text-cream">
              About this event
            </h2>
            <div className="space-y-4 text-soft leading-relaxed">
              {event.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-7">
              {event.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full text-xs border border-line text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-display mb-6 text-cream">Schedule</h2>
            <ol className="relative">
              {event.schedule.map((slot, i) => (
                <li key={i} className="relative pl-9 pb-7 last:pb-0">
                  {i < event.schedule.length - 1 && (
                    <span className="absolute left-[7px] top-4 bottom-0 w-px bg-line" />
                  )}
                  <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 border-accent bg-ink" />
                  <p className="text-xs uppercase tracking-[0.12em] text-accent mb-1">
                    {slot.time}
                  </p>
                  <h3 className="text-cream mb-0.5">{slot.title}</h3>
                  <p className="text-sm text-muted">{slot.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-display mb-5 text-cream">Venue</h2>
            <div className="bg-surface border border-line rounded-2xl p-6 shadow-card">
              <div className="flex items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-raised text-accent shrink-0">
                  <MapPin size={19} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg text-cream mb-1">{event.venue.name}</h3>
                  <p className="text-sm text-muted mb-4">
                    {event.venue.address}, {event.venue.city}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${event.venue.name}, ${event.venue.address}, ${event.venue.city}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:gap-2.5 transition-all"
                  >
                    Open in Maps
                    <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-display mb-5 text-cream">Organizer</h2>
            <div className="bg-surface border border-line rounded-2xl p-6 shadow-card">
              <div className="flex items-start gap-4 mb-5">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent text-ink font-display text-lg shrink-0">
                  {event.organizer.name.charAt(0)}
                </span>
                <div>
                  <h3 className="text-lg text-cream">{event.organizer.name}</h3>
                  <p className="text-[0.68rem] uppercase tracking-[0.14em] text-accent mt-0.5">
                    {event.organizer.role}
                  </p>
                </div>
              </div>

              <p className="text-sm text-soft leading-relaxed mb-5">
                {event.organizer.bio}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 pt-5 border-t border-line">
                <a
                  href={`mailto:${event.organizer.email}`}
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
                >
                  <Mail size={15} />
                  {event.organizer.email}
                </a>
                <a
                  href={`tel:${event.organizer.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
                >
                  <Phone size={15} />
                  {event.organizer.phone}
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* ---------- Sticky booking rail ---------- */}
        <aside className="lg:sticky lg:top-24 h-fit space-y-5">
          <div className="bg-surface border border-line rounded-2xl p-6 shadow-card">
            <Countdown target={event.date} />
          </div>

          <div className="bg-surface border border-line rounded-2xl p-6 shadow-card">
            <dl className="space-y-4 mb-6">
              <InfoRow Icon={CalendarDays} label="Date">
                {formatDateRange(event.date, event.endsAt)}
              </InfoRow>
              <InfoRow Icon={Clock} label="Time">
                {formatTime(event.date)} – {formatTime(event.endsAt)}
              </InfoRow>
              <InfoRow Icon={Ticket} label="Ticket price">
                {formatPrice(event.price)}
              </InfoRow>
            </dl>

            <div className="mb-6 pt-5 border-t border-line">
              <div className="flex items-center justify-between text-xs text-muted mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Users size={13} />
                  {event.ticketsLeft.toLocaleString()} left
                </span>
                <span>{soldPct}% booked</span>
              </div>
              <div
                className="h-1.5 rounded-full bg-raised overflow-hidden"
                role="progressbar"
                aria-valuenow={soldPct}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Tickets booked"
              >
                <div
                  className="h-full rounded-full bg-accent transition-all"
                  style={{ width: `${soldPct}%` }}
                />
              </div>
            </div>

            <Link
              to={`/book?event=${event.slug}`}
              className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-full bg-accent text-ink text-sm font-semibold transition hover:opacity-90"
            >
              {event.price === 0 ? "Register free" : "Book tickets"}
              <ArrowRight size={15} />
            </Link>

            <p className="text-xs text-muted text-center mt-3">
              No account needed · instant confirmation
            </p>
          </div>
        </aside>
      </div>

      {/* ---------- Related ---------- */}
      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 pb-8">
          <h2 className="text-2xl md:text-3xl font-display mb-8 text-cream">
            More {category?.label.toLowerCase()}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
