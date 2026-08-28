import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarX } from "lucide-react";
import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilters";
import filterEvents, { DEFAULT_FILTERS } from "../lib/filterEvents";
import { EVENTS, CATEGORIES } from "../data/events";

export default function Events() {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL se initial state — /events?category=concert&q=night shareable rahe.
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    query: searchParams.get("q") ?? "",
    category: CATEGORIES.some((c) => c.id === searchParams.get("category"))
      ? searchParams.get("category")
      : "all",
  }));

  // Filters badlein to URL bhi update ho (back button kaam karta rahe).
  useEffect(() => {
    const next = {};
    if (filters.query) next.q = filters.query;
    if (filters.category !== "all") next.category = filters.category;
    setSearchParams(next, { replace: true });
  }, [filters.query, filters.category, setSearchParams]);

  const results = useMemo(() => filterEvents(EVENTS, filters), [filters]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-display mb-3">All events</h1>
        <p className="text-muted max-w-lg">
          Search by name, or narrow things down by category and date.
        </p>
      </header>

      <EventFilters
        filters={filters}
        onChange={setFilters}
        resultCount={results.length}
      />

      {results.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-line rounded-2xl py-20 px-6 text-center">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-raised text-muted mb-4">
            <CalendarX size={24} />
          </span>
          <h2 className="text-lg font-display mb-2">No events match that</h2>
          <p className="text-sm text-muted max-w-sm mx-auto mb-6">
            Try a different search term, or widen the category and date filters.
          </p>
          <button
            onClick={() => setFilters(DEFAULT_FILTERS)}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
