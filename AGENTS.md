# AGENTS.md

DianaRent is a mobile-first prototype for renting wedding dresses and kebaya: a customer catalog with WhatsApp checkout, plus an admin area. There is no backend or database; all app data lives in the browser.

## Layout

- `public/app.js`: the whole app (seed data, state, hash routing, HTML rendering, event handlers). Plain JavaScript in a classic `<script defer>`, so `import`/`export` will not work without changing `public/index.html`.
- `public/styles.css`: all styles. Design tokens are in `:root` at the top; the 960px, 680px and 430px breakpoints are at the bottom.
- `src/server.ts`: Bun static file server for `public/`. Unknown paths return `index.html` with status 200, so a mistyped asset URL does not 404.
- `docs/product-requirements.md`: target requirements and production notes, not a description of what is built.

## Commands

Runtime is Bun >= 1.3.0. The project has no dependencies and no lockfile, so there is no install step.

- Run: `bun run dev` (`bun run start` is identical; neither watches files). Serves http://localhost:3000.
- Build check: `bun run check` bundles the server and `app.js` into `/tmp/dianarent-check`. It catches syntax errors, not type errors. The app is served straight from `public/`, never from this output.
- There are no tests, linter or typecheck script. `tsconfig.json` covers only `src/`, and the `typescript` and `bun-types` packages it needs are not declared in `package.json`.

After editing `src/server.ts`, restart the server. For files in `public/`, a browser reload is enough (responses are `no-store`).

## Environment variables

- `PORT` (optional): server port, default 3000.

## How `app.js` works

- `render()` replaces all of `#app` and then `bindEvents()` attaches listeners again. A new control needs a `data-*` attribute in its template and a matching handler in `bindEvents()`. Any re-render discards unsaved form input.
- Navigation uses `data-route="#/..."`; routes are matched in `render()`.
- After changing `products` or `bookings`, call `saveProducts()` or `saveBookings()`, then `render()`.
- Templates are raw HTML strings. Wrap user-entered values in `escapeHtml()`; some existing templates do not.
- Dates are local-time `YYYY-MM-DD` strings. Use `toIso`, `parseIso` and `addDays`; `toISOString()` or `new Date("YYYY-MM-DD")` can shift the day across time zones.
- `price` is a flat package for 1-3 days; `extraDay` applies from day 4. Customers can pick 1-3 days, admins 1-7.
- Products are soft-deleted through `deletedAt`. Use `activeProducts()` for customer views and `productByCode(code, true)` when showing old bookings.
- The interface is in English; the WhatsApp message, dates and currency use Indonesian (`id-ID`).

## Traps

- Edits to `defaultProducts` or `defaultBookings` do not appear in a browser that has saved data. Clear the localStorage keys `dianarent.products` and `dianarent.bookings`.
- Submitting checkout saves a booking and opens a `wa.me` draft to `whatsappNumber`, a live business number. Do not send that draft when testing.
- Admin login is a client-side check with credentials in `app.js`; it protects nothing.
- The admin Policy tab is a static mockup: "Save Draft" has no handler.
- There is no `.gitignore`; stage files by name.
- GitHub (`origin`) is the primary remote. The `gitlab` remote is left over from an ongoing migration to GitHub.
