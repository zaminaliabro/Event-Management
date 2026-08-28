import { Search, X } from "lucide-react";
import { CATEGORIES } from "../data/events";
import { TIMEFRAMES, SORTS } from "../lib/filterEvents";

const SELECT_CLASS =
  "w-full bg-surface border border-line rounded-xl px-3 py-2.5 text-sm text-cream focus:outline-none focus:border-accent transition-colors";

export default function EventFilters({ filters, onChange, resultCount }) {
  const set = (patch) => onChange({ ...filters, ...patch });

  const isFiltered =
    filters.query !== "" ||
    filters.category !== "all" ||
    filters.timeframe !== "all";

  return (
    <div className="bg-surface/60 border border-line rounded-2xl p-4 sm:p-5 mb-8">
      <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="relative">
          <label htmlFor="search" className="sr-only">
            Search events by name
          </label>
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
          />
          <input
            id="search"
            type="search"
            value={filters.query}
            onChange={(e) => set({ query: e.target.value })}
            placeholder="Search events by name…"
            className={`${SELECT_CLASS} pl-9 placeholder-faint`}
          />
        </div>

        <div>
          <label htmlFor="category" className="sr-only">
            Filter by category
          </label>
          <select
            id="category"
            value={filters.category}
            onChange={(e) => set({ category: e.target.value })}
            className={SELECT_CLASS}
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeframe" className="sr-only">
            Filter by date
          </label>
          <select
            id="timeframe"
            value={filters.timeframe}
            onChange={(e) => set({ timeframe: e.target.value })}
            className={SELECT_CLASS}
          >
            {TIMEFRAMES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort" className="sr-only">
            Sort events
          </label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => set({ sort: e.target.value })}
            className={SELECT_CLASS}
          >
            {SORTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-line">
        <p className="text-sm text-muted" role="status" aria-live="polite">
          {resultCount} {resultCount === 1 ? "event" : "events"} found
        </p>
        {isFiltered && (
          <button
            onClick={() =>
              set({ query: "", category: "all", timeframe: "all" })
            }
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
