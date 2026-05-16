# DianaRent Product Requirements

## Product Vision

DianaRent is a mobile-first rental website for wedding dresses and kebaya. Customers should be able to choose an occasion, find suitable outfits quickly, confirm date availability, review rental terms, and start a WhatsApp Business order with a complete message draft. Admin users need a practical operating view for products, bookings, availability, pricing, and rental policies.

## Primary Customer Journey

1. Customer selects an event or occasion.
2. The catalog filters products based on the chosen occasion.
3. Customer reviews product image, name, size fit, rental date, and 1-3 day price.
4. Customer opens a product detail page from the image or product card.
5. Product detail displays gallery, product attributes, deposit, extra-day charge, and a one-month availability calendar.
6. Customer selects rental start date and rental duration.
7. Customer opens checkout review.
8. Checkout page pre-fills the selected product, date, duration, rental price, deposit, and total estimate.
9. Customer enters contact details and taps Rent Now.
10. The website opens WhatsApp Business or WhatsApp Web with a structured rental request draft.

## Customer-Facing Requirements

- Occasion selector: Wedding Ceremony, Wedding Guest, Graduation, Engagement, Formal Event.
- Catalog cards: image, product name, product code, type, size fit, price for 1-3 days, date picker, duration picker, availability status.
- Product details: name, code, HD gallery, description, type, breast size, occasion tags, color, size fit, deposit, extra-day charge, one-month availability calendar, checkout button.
- Checkout review: product summary, selected dates, rental price, deposit, estimated total, renter name, phone, event venue, notes, WhatsApp handoff.
- Mobile-first behavior: thumb-friendly controls, sticky call-to-action on detail and checkout, readable product cards, compact filters.

## Admin Requirements

- Dashboard: revenue estimate, pending bookings, active rentals, unavailable dates.
- Product management: product list, code, type, occasions, size fit, price, deposit, availability state.
- Booking management: create booking, edit customer/product/date/status details, cancel or reopen booking, and track phone, venue, notes, payment/deposit state, and WhatsApp follow-up action.
- Availability management: calendar-oriented view for blocked dates and rental periods.
- Pricing and policy management: base 1-3 day price, extra day charge, deposit, cancellation policy, pickup/return instructions.
- Product management: create product, edit all catalog fields, soft-delete or restore products without destroying booking history.

## Production Architecture Notes

- Customer and admin views should be separate routes with separate authorization in production.
- Product images should be stored in object storage or a CMS with multiple sizes for mobile performance.
- Booking availability should be transactional on the backend to prevent double booking.
- WhatsApp handoff is useful for early operations, but confirmed bookings should still be stored before or immediately after the handoff.
- Admin mutations should require authentication, audit logs, and role-based permissions.
