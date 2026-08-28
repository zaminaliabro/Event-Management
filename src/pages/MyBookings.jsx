import { Link } from "react-router-dom";
import { TicketCheck, ArrowRight } from "lucide-react";
import { getBookings } from "../lib/bookings";
import { getEventBySlug } from "../data/events";
import { formatDateRange, formatTime, formatPrice } from "../lib/format";

export default function MyBookings() {
  const bookings = getBookings();

  return (
    <div className="max-w-4xl mx-auto px-5 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-display mb-3">My bookings</h1>
        <p className="text-muted max-w-lg">
          Everything you have booked from this browser, newest first.
        </p>
      </header>

      {bookings.length === 0 ? (
        <div className="border border-dashed border-line rounded-2xl py-20 px-6 text-center">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-raised text-muted mb-4">
            <TicketCheck size={24} />
          </span>
          <h2 className="text-lg font-display mb-2">No bookings yet</h2>
          <p className="text-sm text-muted max-w-sm mx-auto mb-6">
            Once you book an event it will show up here, along with its
            reference code.
          </p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90"
          >
            Browse events
            <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {bookings.map((booking) => {
            const event = getEventBySlug(booking.eventSlug);
            return (
              <li key={booking.ref}>
                <Link
                  to={`/confirmation/${booking.ref}`}
                  className="block bg-surface border border-line rounded-2xl p-5 transition hover:border-accent"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-[0.15em] text-accent mb-1.5">
                        {booking.ref}
                      </p>
                      <h2 className="text-lg font-display mb-1.5 truncate">
                        {booking.eventTitle}
                      </h2>
                      <p className="text-sm text-muted">
                        {event
                          ? `${formatDateRange(event.date, event.endsAt)} · ${formatTime(event.date)}`
                          : formatDateRange(booking.eventDate, booking.eventDate)}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="text-sm text-cream">
                        {booking.tickets}{" "}
                        {booking.tickets === 1 ? "ticket" : "tickets"}
                      </p>
                      <p className="text-accent font-medium mt-0.5">
                        {formatPrice(booking.total)}
                      </p>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
