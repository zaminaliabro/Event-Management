import { useMemo, useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import Sidebar from "./Sidebar";
import { getEventMetrics } from "./analytics";
import { getBookings } from "../lib/bookings";

// Filters layout me rehte hain taake Overview aur Events ke beech jaate waqt
// selection zaya na ho.
const DEFAULT_FILTERS = { query: "", category: "all" };

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const allEvents = useMemo(() => getEventMetrics(), []);
  // Layout tab mount hota hai jab dashboard me aate hain, is liye yahi ek
  // baar padhna kaafi hai — andar navigate karne se bookings badalti nahi.
  const bookings = useMemo(() => getBookings(), []);

  const events = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return allEvents.filter((e) => {
      if (filters.category !== "all" && e.category !== filters.category)
        return false;
      if (!q) return true;
      return `${e.title} ${e.venue.name} ${e.venue.city}`
        .toLowerCase()
        .includes(q);
    });
  }, [allEvents, filters]);

  const context = {
    events,
    allEvents,
    bookings,
    filters,
    setFilters,
    resetFilters: () => setFilters(DEFAULT_FILTERS),
    isFiltered: filters.query !== "" || filters.category !== "all",
  };

  return (
    <div className="min-h-screen bg-ink text-cream lg:flex">
      {/* Desktop sidebar — fixed rail */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        <Sidebar />
      </aside>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 left-0 w-72 max-w-[85vw] transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <Sidebar showClose onNavigate={() => setOpen(false)} />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        {/* Mobile topbar */}
        <div className="lg:hidden sticky top-0 z-40 flex items-center gap-3 h-16 px-5 bg-ink/85 backdrop-blur-md border-b border-line">
          <button
            onClick={() => setOpen(true)}
            aria-label="Open dashboard menu"
            aria-expanded={open}
            className="p-2 -ml-2 text-cream"
          >
            <Menu size={22} />
          </button>
          <span className="font-display text-lg tracking-tight">
            Event<span className="text-accent">ly</span>
          </span>
          <span className="px-1.5 py-0.5 rounded text-[0.6rem] uppercase tracking-wider bg-raised text-muted">
            Admin
          </span>
        </div>

        <main className="px-5 py-8 md:px-8 md:py-10 max-w-6xl">
          <Outlet context={context} />
        </main>
      </div>
    </div>
  );
}
