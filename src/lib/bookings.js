// Bookings ko localStorage me rakhte hain — abhi koi backend nahi hai, is liye
// confirmation page refresh ke baad bhi kaam karta hai.
const KEY = "eventms.bookings";

function readAll() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Private mode / disabled storage — chup-chaap khali list.
    return [];
  }
}

export function getBookings() {
  return readAll().sort((a, b) => b.createdAt - a.createdAt);
}

export function getBooking(ref) {
  return readAll().find((booking) => booking.ref === ref) ?? null;
}

export function saveBooking(booking) {
  const record = { ...booking, createdAt: Date.now() };
  try {
    localStorage.setItem(KEY, JSON.stringify([...readAll(), record]));
  } catch {
    // Storage bhara ya band hai — booking phir bhi return karte hain taake
    // user ko confirmation dikh sake.
  }
  return record;
}
