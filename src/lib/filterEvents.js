export const TIMEFRAMES = [
  { id: "all", label: "Any date" },
  { id: "month", label: "This month" },
  { id: "quarter", label: "Next 3 months" },
];

export const SORTS = [
  { id: "date", label: "Soonest first" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name", label: "Name: A–Z" },
];

export const DEFAULT_FILTERS = {
  query: "",
  category: "all",
  timeframe: "all",
  sort: "date",
};

function withinTimeframe(event, timeframe) {
  if (timeframe === "all") return true;

  const start = new Date(event.date);
  const now = new Date();

  if (timeframe === "month") {
    return (
      start.getMonth() === now.getMonth() &&
      start.getFullYear() === now.getFullYear()
    );
  }

  if (timeframe === "quarter") {
    const limit = new Date(now);
    limit.setMonth(limit.getMonth() + 3);
    return start <= limit;
  }

  return true;
}

const SORTERS = {
  date: (a, b) => new Date(a.date) - new Date(b.date),
  "price-asc": (a, b) => a.price - b.price || new Date(a.date) - new Date(b.date),
  "price-desc": (a, b) => b.price - a.price || new Date(a.date) - new Date(b.date),
  name: (a, b) => a.title.localeCompare(b.title),
};

export default function filterEvents(events, filters) {
  const query = filters.query.trim().toLowerCase();

  const matched = events.filter((event) => {
    if (filters.category !== "all" && event.category !== filters.category) {
      return false;
    }
    if (!withinTimeframe(event, filters.timeframe)) return false;
    if (!query) return true;

    // Naam ke saath venue aur tags bhi search me shaamil.
    const haystack = [
      event.title,
      event.summary,
      event.venue.name,
      event.venue.city,
      ...event.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  return matched.sort(SORTERS[filters.sort] ?? SORTERS.date);
}
