# DianaRent

Mobile-first Bun website prototype for renting wedding dresses and kebaya.

## Run

```bash
bun run dev
```

Open `http://localhost:3000`.

## Routes

- `#/` customer catalog and occasion filtering
- `#/product/:code` product detail with gallery and availability calendar
- `#/checkout/:code` checkout review and WhatsApp draft
- `#/admin-login` admin login
- `#/admin` admin dashboard, product, booking, availability, and policy views

Prototype admin login:

- Email: `admin@dianarent.id`
- Password: `admin123`

## Notes

This prototype uses static sample data in `public/app.js` and persists admin edits in browser `localStorage`. For production, move products, bookings, customers, pricing policies, and unavailable dates to a backend database with authenticated admin APIs.
