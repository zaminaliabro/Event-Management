import { Link, useOutletContext } from "react-router-dom";
import { Inbox, Ticket, Wallet, Users } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatTile from "../components/StatTile";
import { formatPrice, formatNumber, formatCompactPrice } from "../../lib/format";

export default function AdminBookings() {
  const { bookings } = useOutletContext();

  const totalTickets = bookings.reduce((sum, b) => sum + b.tickets, 0);
  const totalValue = bookings.reduce((sum, b) => sum + b.total, 0);
  const uniqueGuests = new Set(bookings.map((b) => b.email.toLowerCase())).size;

  return (
    <>
      <PageHeader title="Bookings">
        Bookings made from this browser, newest first. They live in
        localStorage — there is no server behind them yet.
      </PageHeader>

      {bookings.length === 0 ? (
        <div className="border border-dashed border-line rounded-2xl py-20 px-6 text-center">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-raised text-muted mb-4">
            <Inbox size={24} />
          </span>
          <h2 className="text-lg font-display text-cream mb-2">
            No bookings yet
          </h2>
          <p className="text-sm text-muted max-w-sm mx-auto mb-6">
            Book an event on the public site and it will show up here with its
            reference code.
          </p>
          <Link
            to="/book"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90"
          >
            Open booking form
          </Link>
        </div>
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <StatTile
              Icon={Ticket}
              label="Bookings"
              value={formatNumber(bookings.length)}
              sub={`${formatNumber(totalTickets)} tickets in total`}
            />
            <StatTile
              Icon={Wallet}
              label="Booking value"
              value={formatCompactPrice(totalValue)}
              sub="Across all bookings in this browser"
            />
            <StatTile
              Icon={Users}
              label="Guests"
              value={formatNumber(uniqueGuests)}
              sub="Unique email addresses"
            />
          </div>

          <section className="bg-surface border border-line rounded-2xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[680px]">
                <caption className="sr-only">
                  Bookings made in this browser
                </caption>
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th scope="col" className="py-3 pl-6 font-medium">
                      Reference
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Event
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Booked by
                    </th>
                    <th scope="col" className="py-3 pr-4 font-medium text-right">
                      Tickets
                    </th>
                    <th scope="col" className="py-3 pr-6 font-medium text-right">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking.ref}
                      className="border-b border-line last:border-none hover:bg-raised/60 transition-colors"
                    >
                      <td className="py-4 pl-6 pr-4">
                        <Link
                          to={`/confirmation/${booking.ref}`}
                          className="text-accent hover:underline tabular-nums whitespace-nowrap"
                        >
                          {booking.ref}
                        </Link>
                      </td>
                      <td className="py-4 pr-4 text-cream max-w-[14rem]">
                        <span className="line-clamp-1">
                          {booking.eventTitle}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-muted">
                        {booking.name}
                        <span className="block text-xs text-faint">
                          {booking.email}
                        </span>
                      </td>
                      <td className="py-4 pr-4 text-right text-cream tabular-nums">
                        {booking.tickets}
                      </td>
                      <td className="py-4 pr-6 text-right text-cream tabular-nums whitespace-nowrap">
                        {formatPrice(booking.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </>
  );
}
