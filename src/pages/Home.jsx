import { Link } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Ticket,
  ShieldCheck,
  Music,
  Wrench,
  Presentation,
  Users,
  PartyPopper,
  Trophy,
  Star,
} from "lucide-react";
import EventCard from "../components/EventCard";
import Countdown from "../components/Countdown";
import EventPoster from "../components/EventPoster";
import { EVENTS, CATEGORIES } from "../data/events";
import { formatDateRange, formatTime, formatPrice } from "../lib/format";

const ICONS = { Music, Wrench, Presentation, Users, PartyPopper, Trophy };

const HIGHLIGHTS = [
  {
    Icon: Search,
    title: "Find it fast",
    body: "Search by name or filter by category and date — no scrolling through pages of listings.",
  },
  {
    Icon: Ticket,
    title: "Book in a minute",
    body: "Pick your event, choose how many tickets you need, and you are done. No account required.",
  },
  {
    Icon: ShieldCheck,
    title: "Instant confirmation",
    body: "Every booking gets a reference code you can bring to the door or look up later.",
  },
];

export default function Home() {
  const upcoming = [...EVENTS].sort((a, b) => new Date(a.date) - new Date(b.date));
  const spotlight = upcoming.find((event) => event.featured) ?? upcoming[0];
  const featured = upcoming.filter((e) => e.featured && e.id !== spotlight.id).slice(0, 3);
  const soon = upcoming.filter((e) => e.id !== spotlight.id).slice(0, 6);

  const categoryCards = CATEGORIES.map((category) => {
    const events = EVENTS.filter((e) => e.category === category.id);
    return { ...category, count: events.length, cover: events[0]?.image };
  });

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative isolate overflow-hidden">
        {/* Banner photo + overlays taake text har jagah readable rahe */}
        <div className="absolute inset-0 -z-10">
          <img
            src="/events/hero.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="w-full h-full object-cover object-center"
          />
          {/* Mobile: text upar hai to overlay vertical. Desktop: text baayen
              hai, is liye horizontal — photo dayen taraf saaf dikhti hai. */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/55 lg:bg-gradient-to-r lg:from-ink lg:via-ink/80 lg:to-ink/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
        </div>

        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28 lg:py-32 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-xs uppercase tracking-[0.18em] text-accent mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              {EVENTS.length} events open for booking
            </span>

            <h1 className="text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl font-display leading-[1.02] mb-6 text-cream">
              Every event worth
              <br />
              <span className="text-accent">your evening.</span>
            </h1>

            <p className="text-soft text-base md:text-lg leading-relaxed max-w-lg mb-9">
              Concerts, workshops, conferences and festivals across the city.
              Browse what is coming up, read the full schedule, and book your
              seat in under a minute.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-accent text-ink text-sm font-semibold shadow-lift transition hover:opacity-90 hover:gap-3"
              >
                Browse all events
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-cream text-sm font-medium transition hover:border-accent hover:text-accent"
              >
                Book tickets
              </Link>
            </div>

            <dl className="flex flex-wrap gap-x-10 gap-y-4 pt-7 border-t border-white/10">
              {[
                { value: EVENTS.length, label: "Live events" },
                { value: CATEGORIES.length, label: "Categories" },
                { value: "60s", label: "To book" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="text-2xl font-display text-cream">
                    {stat.value}
                  </dd>
                  <p className="text-xs text-muted mt-0.5">{stat.label}</p>
                </div>
              ))}
            </dl>
          </div>

          {/* Spotlight event card */}
          <div className="relative">
            <div className="group bg-surface/95 backdrop-blur-sm border border-line rounded-3xl overflow-hidden shadow-lift">
              <div className="relative">
                <EventPoster event={spotlight} ratio="16/9" priority />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-accent text-ink shadow-sm">
                  <Star size={12} fill="currentColor" />
                  Spotlight
                </span>
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-display mb-2 text-cream">
                  {spotlight.title}
                </h2>
                <p className="text-sm text-muted mb-6">
                  {formatDateRange(spotlight.date, spotlight.endsAt)} ·{" "}
                  {formatTime(spotlight.date)} · {spotlight.venue.city}
                </p>

                <div className="mb-6">
                  <Countdown target={spotlight.date} />
                </div>

                <div className="flex items-center justify-between gap-4 pt-5 border-t border-line">
                  <div>
                    <p className="text-[0.68rem] uppercase tracking-wider text-muted">
                      From
                    </p>
                    <p className="text-accent font-semibold text-lg">
                      {formatPrice(spotlight.price)}
                    </p>
                  </div>
                  <Link
                    to={`/events/${spotlight.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-ink text-sm font-semibold transition hover:opacity-90 hover:gap-3"
                  >
                    View details
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-24">
        <div className="flex items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">
              Explore
            </p>
            <h2 className="text-2xl md:text-4xl font-display text-cream mb-2">
              Browse by category
            </h2>
            <p className="text-muted text-sm">
              Six kinds of event, one place to find them.
            </p>
          </div>
          <Link
            to="/categories"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors shrink-0"
          >
            See all
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {categoryCards.map((category) => {
            const Icon = ICONS[category.icon];
            return (
              <Link
                key={category.id}
                to={`/events?category=${category.id}`}
                className="group relative rounded-2xl overflow-hidden border border-line shadow-card transition-all duration-300 hover:border-accent/60 hover:-translate-y-1 hover:shadow-lift aspect-[4/5] sm:aspect-square"
              >
                {category.cover && (
                  <img
                    src={category.cover}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25" />
                <div className="relative h-full flex flex-col items-center justify-end text-center p-4">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm text-accent mb-2.5 transition group-hover:scale-110">
                    <Icon size={18} />
                  </span>
                  <p className="text-sm font-medium text-white">
                    {category.label}
                  </p>
                  <p className="text-xs text-white/60 mt-0.5">
                    {category.count}{" "}
                    {category.count === 1 ? "event" : "events"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      {featured.length > 0 && (
        <section className="max-w-6xl mx-auto px-5 pb-16 md:pb-24">
          <div className="mb-9">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">
              Don&apos;t miss
            </p>
            <h2 className="text-2xl md:text-4xl font-display text-cream mb-2">
              Featured events
            </h2>
            <p className="text-muted text-sm">
              Hand-picked from what is coming up.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Upcoming ---------- */}
      <section className="max-w-6xl mx-auto px-5 pb-16 md:pb-24">
        <div className="flex items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">
              What&apos;s next
            </p>
            <h2 className="text-2xl md:text-4xl font-display text-cream mb-2">
              Upcoming events
            </h2>
            <p className="text-muted text-sm">Sorted by whichever is soonest.</p>
          </div>
          <Link
            to="/events"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors shrink-0"
          >
            All {EVENTS.length} events
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {soon.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        <div className="sm:hidden mt-8">
          <Link
            to="/events"
            className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-full border border-line text-sm text-cream"
          >
            All {EVENTS.length} events
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="border-y border-line bg-surface/40">
        <div className="max-w-6xl mx-auto px-5 py-16 md:py-24">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">
              How it works
            </p>
            <h2 className="text-2xl md:text-4xl font-display text-cream">
              Booking, without the friction
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {HIGHLIGHTS.map(({ Icon, title, body }, i) => (
              <div
                key={title}
                className="relative bg-surface border border-line rounded-2xl p-7 shadow-card"
              >
                <span className="absolute top-6 right-6 text-5xl font-display text-line select-none">
                  {i + 1}
                </span>
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-raised text-accent mb-5">
                  <Icon size={21} />
                </span>
                <h3 className="text-lg font-display mb-2 text-cream">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-24">
        <div className="relative isolate overflow-hidden rounded-3xl border border-line px-6 py-16 md:py-24 text-center shadow-lift">
          <img
            src="/events/karachi-night-live.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 -z-10 w-full h-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink/85" />

          <h2 className="text-2xl md:text-4xl font-display mb-4 text-cream">
            Found something you like?
          </h2>
          <p className="text-soft max-w-md mx-auto mb-9">
            Booking takes a name, an email and the number of tickets. That is
            the whole form.
          </p>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-accent text-ink text-sm font-semibold transition hover:opacity-90 hover:gap-3"
          >
            Book your tickets
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
