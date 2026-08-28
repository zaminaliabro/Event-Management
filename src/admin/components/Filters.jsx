import { Search } from "lucide-react";
import { CATEGORIES } from "../../data/events";

const FIELD =
  "bg-surface border border-line rounded-xl px-3 py-2.5 text-sm text-cream focus:outline-none focus:border-accent transition-colors";

// Filter row hamesha charts/table ke upar, ek hi line me.
export default function Filters({ filters, setFilters, isFiltered, onReset }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-8">
      <div className="relative flex-1">
        <label htmlFor="admin-search" className="sr-only">
          Search events
        </label>
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
        />
        <input
          id="admin-search"
          type="search"
          value={filters.query}
          onChange={(e) => setFilters({ ...filters, query: e.target.value })}
          placeholder="Search events or venues…"
          className={`${FIELD} w-full pl-9 placeholder-faint`}
        />
      </div>

      <div>
        <label htmlFor="admin-category" className="sr-only">
          Filter by category
        </label>
        <select
          id="admin-category"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className={`${FIELD} w-full sm:w-auto`}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </div>

      {isFiltered && (
        <button
          onClick={onReset}
          className="px-4 py-2.5 rounded-xl border border-line text-sm text-muted hover:text-accent hover:border-accent transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}
