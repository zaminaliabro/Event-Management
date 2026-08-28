import { useState } from "react";
import { getCategory } from "../data/events";

// Har category ka apna gradient — image load na ho paye (ya set hi na ho) to
// card khali nahi lagta.
const GRADIENTS = {
  concert: ["#7c3aed", "#db2777"],
  workshop: ["#0891b2", "#0d9488"],
  seminar: ["#2563eb", "#4f46e5"],
  conference: ["#c2410c", "#b45309"],
  festival: ["#db2777", "#ea580c"],
  sports: ["#15803d", "#0f766e"],
};

export default function EventPoster({
  event,
  className = "",
  ratio = "16/10",
  sizes,
  priority = false,
  overlay = true,
}) {
  const [failed, setFailed] = useState(false);
  const category = getCategory(event.category);
  const [from, to] = GRADIENTS[event.category] ?? ["#3f3f46", "#18181b"];

  const initials = event.title
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  if (event.image && !failed) {
    return (
      <div
        style={{ aspectRatio: ratio, backgroundColor: from }}
        className={`relative overflow-hidden ${className}`}
      >
        <img
          src={event.image}
          alt={`${event.title} — ${category?.label ?? "event"}`}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Neeche halka gradient — upar rakhe gaye badges/text hamesha padhe jayen */}
        {overlay && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/20 pointer-events-none" />
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${event.title} — ${category?.label ?? "event"}`}
      style={{
        aspectRatio: ratio,
        backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
      }}
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
    >
      <span className="absolute -left-8 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
      <span className="absolute -right-6 -bottom-12 w-44 h-44 rounded-full bg-black/20 blur-2xl" />
      <span className="relative text-4xl font-display text-white/85 tracking-tight">
        {initials}
      </span>
    </div>
  );
}
