import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { ArrowUpDown } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Filters from "../components/Filters";
import StatusBadge from "../components/StatusBadge";
import { statusOf } from "../analytics";
import {
  formatNumber,
  formatPercent,
  formatPrice,
  formatDateRange,
} from "../../lib/format";

const SORTS = {
  date: { label: "Date", get: (e) => new Date(e.date).getTime() },
  sold: { label: "Sold", get: (e) => e.sold },
  fill: { label: "Fill", get: (e) => e.fillRate },
  revenue: { label: "Revenue", get: (e) => e.revenue },
};

function SortHeader({ column, sort, dir, onSort, className = "" }) {
  const active = sort === column;
  return (
    <th scope="col" className={`py-3 pr-4 font-medium ${className}`}>
      <button
        onClick={() => onSort(column)}
        aria-sort={
          active ? (dir === "asc" ? "ascending" : "descending") : "none"
        }
        className={`inline-flex items-center gap-1.5 transition-colors ${
          active ? "text-cream" : "text-muted hover:text-cream"
        }`}
      >
        {SORTS[column].label}
        <ArrowUpDown size={12} className={active ? "text-accent" : ""} />
      </button>
    </th>
  );
}

export default function AdminEvents() {
  const { events, filters, setFilters, isFiltered, resetFilters } =
    useOutletContext();
  const [sort, setSort] = useState("revenue");
  const [dir, setDir] = useState("desc");

  const sorted = useMemo(() => {
    const get = SORTS[sort].get;
    return [...events].sort((a, b) =>
      dir === "asc" ? get(a) - get(b) : get(b) - get(a),
    );
  }, [events, sort, dir]);

  const handleSort = (column) => {
    if (sort === column) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSort(column);
      setDir("desc");
    }
  };

  return (
    <>
      <PageHeader title="Events">
        Every listed event with its capacity fill and booked revenue. Click a
        column heading to sort.
      </PageHeader>

      <Filters
        filters={filters}
        setFilters={setFilters}
        isFiltered={isFiltered}
        onReset={resetFilters}
      />

      {events.length === 0 ? (
        <div className="border border-dashed border-line rounded-2xl py-20 text-center">
          <p className="text-muted">No events match those filters.</p>
        </div>
      ) : (
        <section className="bg-surface border border-line rounded-2xl shadow-card overflow-hidden">
          <p className="px-6 py-4 text-sm text-muted">
            {events.length} {events.length === 1 ? "event" : "events"}
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[720px]">
              <caption className="sr-only">
                Events with tickets sold, capacity fill and revenue
              </caption>
              <thead>
                <tr className="border-y border-line text-left">
                  <th scope="col" className="py-3 pl-6 font-medium text-muted">
                    Event
                  </th>
                  <SortHeader
                    column="date"
                    sort={sort}
                    dir={dir}
                    onSort={handleSort}
                  />
                  <SortHeader
                    column="sold"
                    sort={sort}
                    dir={dir}
                    onSort={handleSort}
                    className="text-right"
                  />
                  <SortHeader
                    column="fill"
                    sort={sort}
                    dir={dir}
                    onSort={handleSort}
                  />
                  <SortHeader
                    column="revenue"
                    sort={sort}
                    dir={dir}
                    onSort={handleSort}
                    className="text-right"
                  />
                  <th scope="col" className="py-3 pr-6 font-medium text-muted">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((event) => (
                  <tr
                    key={event.id}
                    className="border-b border-line last:border-none hover:bg-raised/60 transition-colors"
                  >
                    <td className="py-4 pl-6 pr-4 max-w-xs">
                      <Link
                        to={`/events/${event.slug}`}
                        className="text-cream hover:text-accent transition-colors line-clamp-1"
                      >
                        {event.title}
                      </Link>
                      <p className="text-xs text-muted mt-0.5">
                        {event.categoryLabel} · {event.venue.city}
                      </p>
                    </td>

                    <td className="py-4 pr-4 text-muted whitespace-nowrap">
                      {formatDateRange(event.date, event.endsAt)}
                    </td>

                    <td className="py-4 pr-4 text-right text-cream tabular-nums whitespace-nowrap">
                      {formatNumber(event.sold)}
                      <span className="text-muted">
                        {" "}
                        / {formatNumber(event.capacity)}
                      </span>
                    </td>

                    {/* Meter — fill accent, track ek step off-surface */}
                    <td className="py-4 pr-4 w-36">
                      <div className="flex items-center gap-2.5">
                        <div className="h-1.5 flex-1 rounded-full bg-track overflow-hidden">
                          <div
                            className="h-full rounded-full bg-accent"
                            style={{ width: `${event.fillRate * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted tabular-nums w-9 text-right">
                          {formatPercent(event.fillRate)}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 pr-4 text-right text-cream tabular-nums whitespace-nowrap">
                      {event.revenue === 0 ? (
                        <span className="text-muted">Free</span>
                      ) : (
                        formatPrice(event.revenue)
                      )}
                    </td>

                    <td className="py-4 pr-6">
                      <StatusBadge status={statusOf(event)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </>
  );
}
