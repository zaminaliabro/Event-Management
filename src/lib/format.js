const DATE_LOCALE = "en-GB";

export function formatDate(iso, opts = {}) {
  return new Date(iso).toLocaleDateString(DATE_LOCALE, {
    weekday: opts.weekday ?? undefined,
    day: "numeric",
    month: opts.month ?? "short",
    year: "numeric",
  });
}

export function formatTime(iso) {
  return new Date(iso).toLocaleTimeString(DATE_LOCALE, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Multi-day events ke liye "3 – 5 Oct 2026", warna single date.
export function formatDateRange(startIso, endIso) {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const sameDay = start.toDateString() === end.toDateString();

  if (sameDay) return formatDate(startIso, { weekday: "short" });

  const sameMonth =
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear();

  if (sameMonth) {
    return `${start.getDate()} – ${formatDate(endIso)}`;
  }
  return `${formatDate(startIso)} – ${formatDate(endIso)}`;
}

export function formatPrice(value) {
  if (value === 0) return "Free";
  return new Intl.NumberFormat(DATE_LOCALE, {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function isPast(iso) {
  return new Date(iso).getTime() < Date.now();
}

// Booking reference, e.g. "EVT-8F2K4Q".
export function makeBookingRef() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "";
  for (let i = 0; i < 6; i += 1) {
    ref += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `EVT-${ref}`;
}

// Bade totals ke liye compact form — "PKR 4.2M". Dashboard ke hero figure aur
// stat tiles par pura number bahut lamba ho jata hai.
export function formatCompactPrice(value) {
  if (value === 0) return "PKR 0";
  const compact = new Intl.NumberFormat(DATE_LOCALE, {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
  // en-GB chhota "m"/"k" deta hai — bade figure par uppercase saaf padhta hai.
  return `PKR ${compact.replace(/[a-z]+$/, (m) => m.toUpperCase())}`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat(DATE_LOCALE).format(value);
}

export function formatPercent(fraction) {
  return `${Math.round(fraction * 100)}%`;
}
