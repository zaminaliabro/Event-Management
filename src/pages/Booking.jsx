import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { AlertCircle, Minus, Plus, Lock, ArrowRight } from "lucide-react";
import EventPoster from "../components/EventPoster";
import { EVENTS, getEventBySlug } from "../data/events";
import {
  formatDateRange,
  formatTime,
  formatPrice,
  makeBookingRef,
} from "../lib/format";
import { saveBooking } from "../lib/bookings";

const MAX_TICKETS = 10;

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  eventSlug: "",
  tickets: 1,
  payment: "card",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  notes: "",
};

function validate(form, event) {
  const errors = {};

  if (!form.name.trim()) errors.name = "Please enter your full name.";
  else if (form.name.trim().length < 3)
    errors.name = "Name must be at least 3 characters.";

  if (!form.email.trim()) errors.email = "An email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "That doesn't look like a valid email address.";

  const digits = form.phone.replace(/\D/g, "");
  if (!form.phone.trim()) errors.phone = "A contact number is required.";
  else if (digits.length < 10 || digits.length > 13)
    errors.phone = "Enter a valid phone number (10–13 digits).";

  if (!form.eventSlug) errors.eventSlug = "Please choose an event.";

  const tickets = Number(form.tickets);
  if (!Number.isInteger(tickets) || tickets < 1)
    errors.tickets = "Book at least one ticket.";
  else if (tickets > MAX_TICKETS)
    errors.tickets = `Maximum ${MAX_TICKETS} tickets per booking.`;
  else if (event && tickets > event.ticketsLeft)
    errors.tickets = `Only ${event.ticketsLeft} tickets left for this event.`;

  // Paid event + card = payment fields bhi chahiye.
  if (event && event.price > 0 && form.payment === "card") {
    const card = form.cardNumber.replace(/\s/g, "");
    if (!card) errors.cardNumber = "Card number is required.";
    else if (!/^\d{16}$/.test(card))
      errors.cardNumber = "Enter the 16 digits on your card.";

    if (!form.cardExpiry.trim()) errors.cardExpiry = "Expiry is required.";
    else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExpiry.trim()))
      errors.cardExpiry = "Use MM/YY format.";

    if (!form.cardCvc.trim()) errors.cardCvc = "CVC is required.";
    else if (!/^\d{3,4}$/.test(form.cardCvc.trim()))
      errors.cardCvc = "CVC is 3 or 4 digits.";
  }

  return errors;
}

const FIELD =
  "w-full bg-surface border rounded-xl px-3.5 py-2.5 text-sm text-cream placeholder-faint focus:outline-none transition-colors";

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs uppercase tracking-[0.12em] text-muted mb-2"
      >
        {label}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-faint mt-1.5">{hint}</p>}
      {error && (
        <p
          id={`${id}-error`}
          className="flex items-center gap-1.5 text-xs text-red-400 mt-1.5"
        >
          <AlertCircle size={13} className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const preselected = searchParams.get("event") ?? "";
  const [form, setForm] = useState(() => ({
    ...EMPTY,
    eventSlug: getEventBySlug(preselected) ? preselected : "",
  }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const event = getEventBySlug(form.eventSlug);
  const tickets = Number(form.tickets) || 0;
  const total = event ? event.price * tickets : 0;
  const isFree = event?.price === 0;

  const update = (patch) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrors((prev) => {
      const next = { ...prev };
      Object.keys(patch).forEach((key) => delete next[key]);
      return next;
    });
  };

  const handleChange = (e) => update({ [e.target.name]: e.target.value });

  const setTickets = (value) =>
    update({ tickets: Math.min(MAX_TICKETS, Math.max(1, value)) });

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = validate(form, event);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      // Pehle galat field par focus le jayein.
      const first = document.getElementById(Object.keys(nextErrors)[0]);
      first?.focus();
      first?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }

    setSubmitting(true);

    const booking = saveBooking({
      ref: makeBookingRef(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      eventSlug: event.slug,
      eventTitle: event.title,
      eventDate: event.date,
      tickets,
      total,
      payment: isFree ? "free" : form.payment,
      notes: form.notes.trim(),
    });

    navigate(`/confirmation/${booking.ref}`);
  };

  const border = (field) =>
    errors[field] ? "border-red-400/70 focus:border-red-400" : "border-line focus:border-accent";

  return (
    <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-display mb-3">
          Book your tickets
        </h1>
        <p className="text-muted max-w-lg">
          Fill in your details and pick how many tickets you need. You will get
          a booking reference straight away.
        </p>
      </header>

      <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-start">
        <form onSubmit={handleSubmit} noValidate className="space-y-10 min-w-0">
          {/* ----- Event ----- */}
          <section className="bg-surface border border-line rounded-2xl p-6">
            <h2 className="text-lg font-display mb-5">1. Choose your event</h2>

            <div className="space-y-5">
              <Field id="eventSlug" label="Event" error={errors.eventSlug}>
                <select
                  id="eventSlug"
                  name="eventSlug"
                  value={form.eventSlug}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.eventSlug)}
                  aria-describedby={errors.eventSlug ? "eventSlug-error" : undefined}
                  className={`${FIELD} ${border("eventSlug")}`}
                >
                  <option value="">Select an event…</option>
                  {EVENTS.map((e) => (
                    <option key={e.id} value={e.slug}>
                      {e.title} — {formatDateRange(e.date, e.endsAt)} (
                      {formatPrice(e.price)})
                    </option>
                  ))}
                </select>
              </Field>

              <Field
                id="tickets"
                label="Number of tickets"
                error={errors.tickets}
                hint={
                  event ? `${event.ticketsLeft.toLocaleString()} tickets remaining` : undefined
                }
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTickets(tickets - 1)}
                    disabled={tickets <= 1}
                    aria-label="Decrease ticket count"
                    className="w-10 h-10 rounded-xl border border-line text-cream flex items-center justify-center transition hover:border-accent disabled:opacity-40 disabled:hover:border-line"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    id="tickets"
                    name="tickets"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={MAX_TICKETS}
                    value={form.tickets}
                    onChange={(e) => update({ tickets: e.target.value })}
                    aria-invalid={Boolean(errors.tickets)}
                    aria-describedby={errors.tickets ? "tickets-error" : undefined}
                    className={`${FIELD} ${border("tickets")} w-20 text-center`}
                  />
                  <button
                    type="button"
                    onClick={() => setTickets(tickets + 1)}
                    disabled={tickets >= MAX_TICKETS}
                    aria-label="Increase ticket count"
                    className="w-10 h-10 rounded-xl border border-line text-cream flex items-center justify-center transition hover:border-accent disabled:opacity-40 disabled:hover:border-line"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </Field>
            </div>
          </section>

          {/* ----- Details ----- */}
          <section className="bg-surface border border-line rounded-2xl p-6">
            <h2 className="text-lg font-display mb-5">2. Your details</h2>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <Field id="name" label="Full name" error={errors.name}>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Zamin Ali"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`${FIELD} ${border("name")}`}
                  />
                </Field>
              </div>

              <Field id="email" label="Email" error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`${FIELD} ${border("email")}`}
                />
              </Field>

              <Field id="phone" label="Phone" error={errors.phone}>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+92 300 1234567"
                  autoComplete="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={`${FIELD} ${border("phone")}`}
                />
              </Field>

              <div className="sm:col-span-2">
                <Field
                  id="notes"
                  label="Anything we should know? (optional)"
                  error={errors.notes}
                >
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Accessibility needs, dietary requirements…"
                    className={`${FIELD} ${border("notes")} resize-none`}
                  />
                </Field>
              </div>
            </div>
          </section>

          {/* ----- Payment ----- */}
          {event && !isFree && (
            <section className="bg-surface border border-line rounded-2xl p-6">
              <div className="flex items-center justify-between gap-4 mb-2">
                <h2 className="text-lg font-display">3. Payment</h2>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Lock size={12} />
                  Demo only
                </span>
              </div>
              <p className="text-xs text-faint mb-5">
                This is a UI demo — no card is charged and nothing is sent
                anywhere. Please do not enter a real card number.
              </p>

              <fieldset className="mb-5">
                <legend className="text-xs uppercase tracking-[0.12em] text-muted mb-2">
                  Payment method
                </legend>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { id: "card", label: "Card", note: "Visa / Mastercard" },
                    { id: "cash", label: "Cash at venue", note: "Pay on arrival" },
                  ].map((option) => (
                    <label
                      key={option.id}
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                        form.payment === option.id
                          ? "border-accent bg-raised"
                          : "border-line hover:border-muted"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={option.id}
                        checked={form.payment === option.id}
                        onChange={handleChange}
                        className="mt-1 accent-[var(--color-accent)]"
                      />
                      <span>
                        <span className="block text-sm text-cream">
                          {option.label}
                        </span>
                        <span className="block text-xs text-muted mt-0.5">
                          {option.note}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {form.payment === "card" && (
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <Field
                      id="cardNumber"
                      label="Card number"
                      error={errors.cardNumber}
                    >
                      <input
                        id="cardNumber"
                        name="cardNumber"
                        type="text"
                        inputMode="numeric"
                        value={form.cardNumber}
                        onChange={handleChange}
                        placeholder="4242 4242 4242 4242"
                        aria-invalid={Boolean(errors.cardNumber)}
                        aria-describedby={
                          errors.cardNumber ? "cardNumber-error" : undefined
                        }
                        className={`${FIELD} ${border("cardNumber")}`}
                      />
                    </Field>
                  </div>

                  <Field id="cardExpiry" label="Expiry" error={errors.cardExpiry}>
                    <input
                      id="cardExpiry"
                      name="cardExpiry"
                      type="text"
                      inputMode="numeric"
                      value={form.cardExpiry}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      aria-invalid={Boolean(errors.cardExpiry)}
                      aria-describedby={
                        errors.cardExpiry ? "cardExpiry-error" : undefined
                      }
                      className={`${FIELD} ${border("cardExpiry")}`}
                    />
                  </Field>

                  <Field id="cardCvc" label="CVC" error={errors.cardCvc}>
                    <input
                      id="cardCvc"
                      name="cardCvc"
                      type="text"
                      inputMode="numeric"
                      value={form.cardCvc}
                      onChange={handleChange}
                      placeholder="123"
                      aria-invalid={Boolean(errors.cardCvc)}
                      aria-describedby={errors.cardCvc ? "cardCvc-error" : undefined}
                      className={`${FIELD} ${border("cardCvc")}`}
                    />
                  </Field>
                </div>
              )}
            </section>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-accent text-ink text-sm font-medium transition hover:opacity-90 disabled:opacity-60"
          >
            {submitting
              ? "Confirming…"
              : isFree
                ? "Complete registration"
                : `Confirm booking${total ? ` · ${formatPrice(total)}` : ""}`}
            <ArrowRight size={16} />
          </button>
        </form>

        {/* ----- Order summary ----- */}
        <aside className="lg:sticky lg:top-24 h-fit">
          <div className="bg-surface border border-line rounded-2xl overflow-hidden">
            {event ? (
              <>
                <EventPoster event={event} ratio="16/9" />
                <div className="p-6">
                  <h2 className="text-lg font-display mb-1">{event.title}</h2>
                  <p className="text-sm text-muted mb-5">
                    {formatDateRange(event.date, event.endsAt)} ·{" "}
                    {formatTime(event.date)}
                    <br />
                    {event.venue.name}, {event.venue.city}
                  </p>

                  <dl className="space-y-2.5 text-sm pb-5 border-b border-line">
                    <div className="flex justify-between">
                      <dt className="text-muted">Ticket price</dt>
                      <dd className="text-cream">{formatPrice(event.price)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-muted">Tickets</dt>
                      <dd className="text-cream">× {tickets || 0}</dd>
                    </div>
                  </dl>

                  <div className="flex justify-between items-baseline pt-4">
                    <span className="text-muted text-sm">Total</span>
                    <span className="text-2xl font-display text-accent">
                      {formatPrice(total)}
                    </span>
                  </div>

                  <Link
                    to={`/events/${event.slug}`}
                    className="inline-block text-xs text-muted hover:text-accent transition-colors mt-4"
                  >
                    View full event details →
                  </Link>
                </div>
              </>
            ) : (
              <div className="p-6 text-center">
                <p className="text-sm text-muted">
                  Choose an event above and your order summary will appear here.
                </p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
