import { Link, useOutletContext } from "react-router-dom";
import { Wallet, Ticket, Gauge, ArrowRight, ShieldAlert } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Filters from "../components/Filters";
import StatTile from "../components/StatTile";
import StatusBadge from "../components/StatusBadge";
import BarList from "../components/BarList";
import ColumnChart from "../components/ColumnChart";
import {
  getTotals,
  revenueByCategory,
  eventsByMonth,
  topEvents,
  statusOf,
} from "../analytics";
import {
  formatCompactPrice,
  formatNumber,
  formatPercent,
  formatPrice,
} from "../../lib/format";

export default function Overview() {
  const { events, filters, setFilters, isFiltered, resetFilters } =
    useOutletContext();

  const totals = getTotals(events);
  const byCategory = revenueByCategory(events);
  const byMonth = eventsByMonth(events);
  const top = topEvents(events, 5);

  return (
    <>
      <PageHeader title="Overview">
        Ticket sales, revenue and capacity across every listed event.
      </PageHeader>

      <div className="flex items-start gap-3 p-4 rounded-xl border border-line bg-raised mb-8">
        <ShieldAlert size={17} className="text-accent shrink-0 mt-0.5" />
        <p className="text-sm text-soft">
          <span className="text-cream font-medium">UI demo — no login.</span>{" "}
          Figures are derived from the static event data in{" "}
          <code className="text-accent">src/data/events.js</code>; nothing here
          is editable or connected to a server.
        </p>
      </div>

      <Filters
        filters={filters}
        setFilters={setFilters}
        isFiltered={isFiltered}
        onReset={resetFilters}
      />

      {events.length === 0 ? (
        <div className="border border-dashed border-line rounded-2xl py-20 text-center">
          <p className="text-muted">
            No events match those filters — nothing to report on.
          </p>
        </div>
      ) : (
        <>
          <div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
            role="status"
            aria-live="polite"
          >
            <StatTile
              hero
              Icon={Wallet}
              label="Revenue booked"
              value={formatCompactPrice(totals.revenue)}
              sub={`Across ${totals.events} ${
                totals.events === 1 ? "event" : "events"
              } · ${totals.freeEvents} free to attend`}
            />
            <StatTile
              Icon={Ticket}
              label="Tickets sold"
              value={formatNumber(totals.sold)}
              sub={`of ${formatNumber(totals.capacity)} capacity`}
            />
            <StatTile
              Icon={Gauge}
              label="Average fill"
              value={formatPercent(totals.fillRate)}
              sub={`${formatNumber(totals.capacity - totals.sold)} seats left`}
            />
          </div>

          <div className="grid xl:grid-cols-2 gap-5 mb-8 items-start">
            <section className="bg-surface border border-line rounded-2xl p-6 shadow-card">
              <h2 className="text-lg font-display text-cream mb-1">
                Revenue by category
              </h2>
              <p className="text-sm text-muted mb-6">
                Tickets sold × ticket price, per category.
              </p>
              <BarList
                rows={byCategory.map((row) => ({
                  id: row.id,
                  label: row.label,
                  value: row.value,
                  hint: `${row.count} ${
                    row.count === 1 ? "event" : "events"
                  } · ${formatNumber(row.sold)} tickets`,
                }))}
                formatValue={formatCompactPrice}
                caption="Hover a bar for event count and tickets sold. Free events contribute no revenue."
              />
            </section>

            <section className="bg-surface border border-line rounded-2xl p-6 shadow-card">
              <h2 className="text-lg font-display text-cream mb-1">
                Events scheduled
              </h2>
              <p className="text-sm text-muted mb-6">
                How the next six months are loaded.
              </p>
              <ColumnChart
                rows={byMonth.map((row) => ({
                  ...row,
                  hint: `${row.label} ${row.year} · ${
                    row.value === 0
                      ? "no events"
                      : formatCompactPrice(row.revenue)
                  }`,
                }))}
                caption="Hover a column for that month's booked revenue."
              />
            </section>
          </div>

          {/* Top events — poori table apne page par */}
          <section className="bg-surface border border-line rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center justify-between gap-4 p-6 pb-4">
              <div>
                <h2 className="text-lg font-display text-cream mb-1">
                  Top events by revenue
                </h2>
                <p className="text-sm text-muted">
                  The five biggest earners in the current selection.
                </p>
              </div>
              <Link
                to="/admin/events"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors shrink-0"
              >
                All events
                <ArrowRight size={15} />
              </Link>
            </div>

            <ul className="border-t border-line">
              {top.map((event) => (
                <li
                  key={event.id}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 px-6 py-4 border-b border-line last:border-none hover:bg-raised/60 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/events/${event.slug}`}
                      className="text-cream hover:text-accent transition-colors line-clamp-1"
                    >
                      {event.title}
                    </Link>
                    <p className="text-xs text-muted mt-0.5">
                      {event.categoryLabel} · {formatNumber(event.sold)} of{" "}
                      {formatNumber(event.capacity)} sold
                    </p>
                  </div>

                  <StatusBadge status={statusOf(event)} />

                  <span className="text-cream tabular-nums text-sm w-28 text-right shrink-0">
                    {event.revenue === 0 ? (
                      <span className="text-muted">Free</span>
                    ) : (
                      formatPrice(event.revenue)
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="sm:hidden p-4">
              <Link
                to="/admin/events"
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-line text-sm text-cream"
              >
                All events
                <ArrowRight size={15} />
              </Link>
            </div>
          </section>
        </>
      )}
    </>
  );
}
