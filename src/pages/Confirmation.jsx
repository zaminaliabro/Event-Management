import { useParams, Link, Navigate } from "react-router-dom";
import { CheckCircle2, CalendarDays, MapPin, Ticket, Printer } from "lucide-react";
import { getBooking } from "../lib/bookings";
import { getEventBySlug } from "../data/events";
import { formatDateRange, formatTime, formatPrice } from "../lib/format";

export default function Confirmation() {
  const { ref } = useParams();
  const booking = getBooking(ref);

  if (!booking) return <Navigate to="/bookings" replace />;

  const event = getEventBySlug(booking.eventSlug);

  return (
    <div className="max-w-3xl mx-auto px-5 py-12 md:py-20">
      <div className="text-center mb-10">
        <span className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/15 text-accent mb-5">
          <CheckCircle2 size={30} />
        </span>
        <h1 className="text-3xl md:text-4xl font-display mb-3">
          You&apos;re booked in
        </h1>
        <p className="text-muted max-w-md mx-auto">
          A confirmation has been sent to{" "}
          <span className="text-cream">{booking.email}</span>. Bring your
          reference to the door.
        </p>
      </div>

      {/* Ticket stub */}
      <div className="bg-surface border border-line rounded-2xl overflow-hidden">
        <div className="bg-raised px-6 py-5 flex flex-wrap items-center justify-between gap-3 border-b border-line border-dashed">
          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-muted mb-1">
              Booking reference
            </p>
            <p className="text-2xl font-display text-accent tracking-wider">
              {booking.ref}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent text-ink">
            Confirmed
          </span>
        </div>

        <div className="p-6">
          <h2 className="text-xl font-display mb-4">{booking.eventTitle}</h2>

          <dl className="space-y-3 text-sm mb-6">
            {event && (
              <>
                <div className="flex items-start gap-3">
                  <CalendarDays size={16} className="text-accent mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Date and time</dt>
                    <dd className="text-cream">
                      {formatDateRange(event.date, event.endsAt)} ·{" "}
                      {formatTime(event.date)}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Venue</dt>
                    <dd className="text-cream">
                      {event.venue.name}
                      <span className="block text-muted text-xs mt-0.5">
                        {event.venue.address}, {event.venue.city}
                      </span>
                    </dd>
                  </div>
                </div>
              </>
            )}
            <div className="flex items-start gap-3">
              <Ticket size={16} className="text-accent mt-0.5 shrink-0" />
              <div>
                <dt className="sr-only">Tickets</dt>
                <dd className="text-cream">
                  {booking.tickets}{" "}
                  {booking.tickets === 1 ? "ticket" : "tickets"}
                </dd>
              </div>
            </div>
          </dl>

          <div className="border-t border-line pt-5 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Booked by</span>
              <span className="text-cream">{booking.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Contact</span>
              <span className="text-cream">{booking.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Payment</span>
              <span className="text-cream capitalize">
                {booking.payment === "free"
                  ? "Free entry"
                  : booking.payment === "cash"
                    ? "Cash at venue"
                    : "Card"}
              </span>
            </div>
            <div className="flex justify-between items-baseline pt-3 border-t border-line">
              <span className="text-muted">Total paid</span>
              <span className="text-xl font-display text-accent">
                {formatPrice(booking.total)}
              </span>
            </div>
          </div>

          {booking.notes && (
            <div className="mt-5 pt-5 border-t border-line">
              <p className="text-xs uppercase tracking-[0.12em] text-muted mb-1.5">
                Your note
              </p>
              <p className="text-sm text-soft">{booking.notes}</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mt-8">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-line text-sm text-cream transition hover:border-accent hover:text-accent"
        >
          <Printer size={15} />
          Print ticket
        </button>
        <Link
          to="/bookings"
          className="inline-flex items-center px-5 py-2.5 rounded-full border border-line text-sm text-cream transition hover:border-accent hover:text-accent"
        >
          My bookings
        </Link>
        <Link
          to="/events"
          className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90"
        >
          Browse more events
        </Link>
      </div>

      <p className="text-xs text-faint text-center mt-8">
        This is a student demo — bookings are stored in your browser only, and
        no confirmation email is actually sent.
      </p>
    </div>
  );
}
