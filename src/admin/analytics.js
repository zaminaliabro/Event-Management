import { EVENTS, CATEGORIES, getCategory } from "../data/events";

// Har event ke derived numbers ek jagah, taake dashboard me hisaab
// baar baar na dohraya jaye.
export function withMetrics(event) {
  const sold = event.capacity - event.ticketsLeft;
  return {
    ...event,
    sold,
    revenue: sold * event.price,
    fillRate: event.capacity > 0 ? sold / event.capacity : 0,
    categoryLabel: getCategory(event.category)?.label ?? event.category,
  };
}

// Sirf 3 tiers — green vs red saaf alag hain, aur har badge icon + text ke
// saath aata hai, is liye rang akela kabhi matlab nahi uthata.
export function statusOf(event) {
  if (event.ticketsLeft === 0) return "sold-out";
  if (event.fillRate >= 0.75) return "almost-gone";
  return "on-sale";
}

export const STATUS_LABEL = {
  "on-sale": "On sale",
  "almost-gone": "Almost gone",
  "sold-out": "Sold out",
};

export function getEventMetrics() {
  return EVENTS.map(withMetrics);
}

export function getTotals(events) {
  const capacity = events.reduce((sum, e) => sum + e.capacity, 0);
  const sold = events.reduce((sum, e) => sum + e.sold, 0);
  return {
    events: events.length,
    capacity,
    sold,
    revenue: events.reduce((sum, e) => sum + e.revenue, 0),
    fillRate: capacity > 0 ? sold / capacity : 0,
    freeEvents: events.filter((e) => e.price === 0).length,
  };
}

export function revenueByCategory(events) {
  return CATEGORIES.map((category) => {
    const rows = events.filter((e) => e.category === category.id);
    return {
      id: category.id,
      label: category.label,
      value: rows.reduce((sum, e) => sum + e.revenue, 0),
      count: rows.length,
      sold: rows.reduce((sum, e) => sum + e.sold, 0),
    };
  })
    .filter((row) => row.count > 0)
    .sort((a, b) => b.value - a.value);
}

// Agle 6 mahine ka schedule — har mahine kitne events.
export function eventsByMonth(events, months = 6) {
  const now = new Date();
  const buckets = [];

  for (let i = 0; i < months; i += 1) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    buckets.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleDateString("en-GB", { month: "short" }),
      year: d.getFullYear(),
      value: 0,
      revenue: 0,
    });
  }

  const index = new Map(buckets.map((b) => [b.key, b]));

  events.forEach((event) => {
    const d = new Date(event.date);
    const bucket = index.get(`${d.getFullYear()}-${d.getMonth()}`);
    if (bucket) {
      bucket.value += 1;
      bucket.revenue += event.revenue;
    }
  });

  return buckets;
}

export function topEvents(events, limit = 5) {
  return [...events].sort((a, b) => b.revenue - a.revenue).slice(0, limit);
}
