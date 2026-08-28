# Evently — Event Booking Platform

Task 3 submission. A responsive event booking platform where users browse
upcoming events, read full event details, and book tickets online.

Built with **React 19 + Vite + Tailwind CSS v4 + React Router**.

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # built output locally serve karein
npm run lint     # oxlint
```

## Pages

| Route                | Page             |
| -------------------- | ---------------- |
| `/`                  | Homepage         |
| `/events`            | Event listing + search & filters |
| `/events/:slug`      | Event details    |
| `/categories`        | Categories page  |
| `/book`              | Booking form     |
| `/confirmation/:ref` | Ticket confirmation |
| `/bookings`          | My bookings      |
| `/admin/login`       | Admin login |
| `/admin`             | Dashboard — overview |
| `/admin/events`      | Dashboard — events table |
| `/admin/bookings`    | Dashboard — bookings |
| `*`                  | 404              |

## Required features

| # | Feature | Kahan hai |
|---|---------|-----------|
| 1 | **Homepage** — hero/banner, featured events, categories, CTA buttons | `src/pages/Home.jsx` |
| 2 | **Event listing** — poster, name, date/time, venue, price, short description | `src/pages/Events.jsx`, `src/components/EventCard.jsx` |
| 3 | **Event details** — full info, schedule, organizer, venue, ticket info | `src/pages/EventDetails.jsx` |
| 4 | **Booking form** — name, contact, ticket count, event select, validation | `src/pages/Booking.jsx` |
| 5 | **Search & filter** — by name, category, date, plus sorting | `src/components/EventFilters.jsx`, `src/lib/filterEvents.js` |
| 6 | **Responsive** — mobile, tablet, desktop | Tailwind breakpoints throughout |
| 7 | **Navbar & footer** — menu, social/contact links, smooth navigation | `src/components/Navbar.jsx`, `Footer.jsx` |

Event data is static JSON-shape data in `src/data/events.js` (12 events across
6 categories).

## Bonus features included

- **Countdown timer** on the homepage spotlight and every event page
- **Ticket confirmation page** with a printable reference stub (`EVT-XXXXXX`)
- **Payment UI** — method selector plus card fields with validation
  (clearly labelled as a demo; nothing is charged or transmitted)
- **Dark mode** — light/dark toggle in the navbar, remembered per browser
- **My bookings** page listing past bookings
- **Admin dashboard** (`/admin`) behind a **login UI** — see below
- **Animations** — hover states, reveal transitions, `prefers-reduced-motion` respected
- **404 page**
- Accessibility: skip link, focus rings, `aria-invalid` / `aria-describedby` on
  form errors, live regions for results and status

## Admin dashboard (`/admin`)

The dashboard lives entirely in **`src/admin/`** and has its **own shell** — a
left sidebar instead of the public navbar and footer. The two shells are
separate layout routes in `App.jsx`, so nothing bleeds between them.

### Login

There is **no dashboard link in the public navbar**. You reach it by going to
`/admin`, which redirects to `/admin/login`.

```
Username: admin
Password: admin123
```

- Visiting any `/admin/*` route while signed out redirects to the login page,
  and after signing in you land back on **the page you originally asked for**
- The session is kept in `sessionStorage`, so closing the tab signs you out
- The sidebar shows the signed-in user and has a **Log out** button

> **This is a login *UI*, not real authentication.** The check runs in the
> browser and the credentials are in the JS bundle, so anyone can read them —
> it protects nothing. A real admin area needs a server to issue the session
> and re-verify it on every request. `src/admin/auth.js` is the single file
> that would be swapped for a real API call.

A read-only analytics view. Every figure is derived from the static event data
(`sold = capacity - ticketsLeft`, `revenue = sold x price`) — there is no login
and nothing is editable, which the page states up front.

### Layout

- **Sidebar** — fixed rail on desktop (`lg:` and up); on smaller screens it
  becomes a slide-in drawer behind a hamburger in a mobile top bar
- Sidebar holds the nav (Overview / Events / Bookings), the light-dark toggle
  and a "Back to site" link
- **Filters live in `AdminLayout`** and reach the pages through the router's
  outlet context, so a search or category selection survives when you move
  between Overview and Events

### Pages

| Route | What it shows |
|---|---|
| `/admin` | Hero figure + stat tiles, revenue-by-category bar chart, six-month column chart, top five events |
| `/admin/events` | Full events table — sortable by date / sold / fill / revenue, with a capacity meter and status badge |
| `/admin/bookings` | Booking stat tiles + every booking stored in this browser |

### Chart conventions

The charts are plain HTML/CSS — no charting library — and follow a few rules
deliberately:

- **One series, one colour.** Colouring each bar differently would re-encode bar
  length as hue and waste the only free channel; the category names are already
  on the axis. A single series also needs no legend — the title names it.
- **Values are direct-labelled** at the bar tip / column cap, so the charts read
  without a tooltip. Hover adds secondary detail only.
- **Zero renders as no bar**, not a stub — a minimum-width bar would overstate
  the value. Free events genuinely contribute PKR 0.
- **Text never wears the data colour.** Labels and values use text tokens; the
  gold mark beside them carries identity.
- **Status badges always pair colour with an icon and a text label**, so they
  still read under colour-blindness. Status tokens (`--color-good`,
  `--color-critical`) are reserved and never used as chart series colours.
- Both status tokens clear 3:1 contrast against the light and dark surfaces.

## Form validation

The booking form validates on submit and focuses the first invalid field:

- Name — required, min 3 characters
- Email — required, valid format
- Phone — required, 10–13 digits
- Event — must be selected
- Tickets — 1 to 10, and never more than the event has left
- Card fields — required when paying by card; 16 digits, `MM/YY`, 3–4 digit CVC

## Structure

```
src/
  data/events.js         # 12 events + 6 categories
  lib/
    format.js            # date, time, price formatting + booking ref
    filterEvents.js      # search / filter / sort logic
    bookings.js          # localStorage booking store
    analytics.js         # dashboard ke derived metrics
  hooks/
    useCountdown.js      # live countdown
    useTheme.js          # dark/light mode
  components/
    Navbar.jsx  Footer.jsx  ScrollToTop.jsx
    EventCard.jsx  EventPoster.jsx  EventFilters.jsx  Countdown.jsx
  layouts/
    PublicLayout.jsx     # navbar + footer shell
  pages/                 # public site
    Home.jsx  Events.jsx  EventDetails.jsx  Categories.jsx
    Booking.jsx  Confirmation.jsx  MyBookings.jsx  NotFound.jsx
  admin/                 # dashboard — apna alag folder aur shell
    AdminLayout.jsx      # sidebar shell + filter state
    Sidebar.jsx
    auth.js              # DEMO login (asli auth nahi — README dekhein)
    RequireAuth.jsx      # protected-route wrapper
    analytics.js         # derived metrics (dashboard-only)
    components/
      PageHeader.jsx  Filters.jsx  StatTile.jsx
      StatusBadge.jsx  BarList.jsx  ColumnChart.jsx
    pages/
      AdminLogin.jsx  Overview.jsx
      AdminEvents.jsx  AdminBookings.jsx
```

## Design tokens

Colors and fonts are defined once in `src/index.css` under `@theme`. Light mode
just overrides those same variables — components never hardcode a hex value.

Utilities: `bg-ink` `bg-surface` `bg-raised` `text-cream` `text-soft`
`text-muted` `text-faint` `bg-accent` / `text-accent` `border-line`
`bg-track` `text-good` `text-critical` `font-display` `font-sans`
`shadow-card` `shadow-lift`

## Images

Every event has a real photograph in `public/events/<slug>.jpg` (1200x750), plus
a wide banner at `public/events/hero.jpg`. They are **self-hosted**, so the site
works offline and does not depend on any external CDN.

Photos are from [Unsplash](https://unsplash.com) under the Unsplash License
(free to use, no attribution required - credited here anyway). To swap one out,
drop a new file at the same path, or point `image` at a different path in
`src/data/events.js`.

If an image is missing or fails to load, `EventPoster.jsx` falls back to a
per-category gradient with the event's initials - cards never render empty.

## Typography

- **Fraunces** - display font for headings (`font-display`)
- **Inter** - body text

Both load from Google Fonts in `index.html`, with system fallbacks.

## Notes

- Bookings are saved to `localStorage` — there is no backend yet. The
  confirmation page therefore survives a refresh but is per-browser. Only
  `src/lib/bookings.js` would need to change to move this to a real API.
- Events, venues and organizers shown are fictional.

## Deployment

`vercel.json` and `public/_redirects` are included so client-side routes
(`/events/karachi-night-live`) do not 404 on refresh when deployed to Vercel or
Netlify.
