const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const whatsappNumber = "6281311040040";
const dayMs = 24 * 60 * 60 * 1000;
const today = stripTime(new Date());

const occasions = [
  { id: "all", label: "All" },
  { id: "wedding-ceremony", label: "Wedding Ceremony" },
  { id: "wedding-guest", label: "Wedding Guest" },
  { id: "graduation", label: "Graduation" },
  { id: "engagement", label: "Engagement" },
  { id: "formal-event", label: "Formal Event" }
];

const storageKeys = {
  products: "dianarent.products",
  bookings: "dianarent.bookings",
  adminSession: "dianarent.adminSession"
};

const adminCredentials = {
  email: "admin@dianarent.id",
  password: "admin123"
};

const defaultProducts = [
  {
    code: "DR-WD-001",
    name: "Aurora Satin Bridal Gown",
    type: "Wedding Dress",
    fit: "S/M",
    breastSize: "82-88 cm",
    color: "Ivory White",
    price: 2500000,
    deposit: 1000000,
    extraDay: 450000,
    occasions: ["wedding-ceremony", "engagement"],
    blockOffsets: [5, 6, 7, 19, 20, 33],
    description:
      "Structured satin gown with a square neckline, light train, and removable veil. Designed for akad, pemberkatan, and intimate reception settings.",
    images: [
      "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    code: "DR-WD-014",
    name: "Celeste Lace Mermaid Dress",
    type: "Wedding Dress",
    fit: "M/L",
    breastSize: "88-96 cm",
    color: "Pearl",
    price: 2800000,
    deposit: 1200000,
    extraDay: 500000,
    occasions: ["wedding-ceremony"],
    blockOffsets: [2, 3, 15, 16, 17, 28],
    description:
      "Mermaid silhouette with lace applique, chapel train, and supportive bodice. Best for formal indoor ceremonies and evening receptions.",
    images: [
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1509927083803-4bd519298ac4?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    code: "DR-KB-021",
    name: "Ratih Sage Kebaya",
    type: "Kebaya",
    fit: "S/M/L",
    breastSize: "80-98 cm",
    color: "Sage Green",
    price: 650000,
    deposit: 350000,
    extraDay: 125000,
    occasions: ["wedding-guest", "graduation", "formal-event"],
    blockOffsets: [8, 9, 21, 24, 25],
    description:
      "Modern brocade kebaya with adjustable inner and matching kain. Balanced for wedding guest looks, graduation photos, and family formal events.",
    images: [
      "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    code: "DR-KB-033",
    name: "Adelia Navy Kebaya",
    type: "Kebaya",
    fit: "M/L",
    breastSize: "88-100 cm",
    color: "Navy and Silver",
    price: 700000,
    deposit: 400000,
    extraDay: 150000,
    occasions: ["wedding-guest", "formal-event"],
    blockOffsets: [4, 11, 12, 13, 30],
    description:
      "Elegant navy kebaya with silver beadwork and a formal straight-cut silhouette. Suitable for evening invitations and family portraits.",
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    code: "DR-KB-045",
    name: "Sekar Rose Gold Kebaya",
    type: "Kebaya",
    fit: "S/M",
    breastSize: "78-90 cm",
    color: "Rose Gold",
    price: 750000,
    deposit: 450000,
    extraDay: 150000,
    occasions: ["graduation", "engagement", "formal-event"],
    blockOffsets: [1, 14, 15, 27, 34],
    description:
      "Soft rose-gold kebaya with subtle shimmer, tailored for graduation ceremonies, engagement sessions, and semi-formal receptions.",
    images: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=1200&q=85"
    ]
  },
  {
    code: "DR-KB-052",
    name: "Kirana Emerald Kebaya",
    type: "Kebaya",
    fit: "L",
    breastSize: "96-106 cm",
    color: "Emerald",
    price: 680000,
    deposit: 350000,
    extraDay: 125000,
    occasions: ["wedding-guest", "graduation", "formal-event"],
    blockOffsets: [6, 18, 19, 20, 35],
    description:
      "Emerald kebaya with clean bead accents and comfortable inner lining. Built for longer events while keeping a polished formal look.",
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85"
    ]
  }
].map((product) => ({
  ...product,
  unavailableDates: product.blockOffsets.map((offset) => toIso(addDays(today, offset)))
}));

let products = loadProducts();

const defaultBookings = [
  { id: "BK-1042", productCode: "DR-KB-021", customer: "Anindya", startOffset: 8, days: 2, status: "Pending DP", channel: "WhatsApp" },
  { id: "BK-1043", productCode: "DR-WD-001", customer: "Meisya", startOffset: 19, days: 3, status: "Confirmed", channel: "Admin" },
  { id: "BK-1044", productCode: "DR-KB-033", customer: "Raisa", startOffset: 11, days: 3, status: "Fitting", channel: "WhatsApp" },
  { id: "BK-1045", productCode: "DR-KB-045", customer: "Nabila", startOffset: 27, days: 1, status: "Pending DP", channel: "WhatsApp" }
].map((booking) => ({
  ...booking,
  startDate: toIso(addDays(today, booking.startOffset)),
  endDate: toIso(addDays(today, booking.startOffset + booking.days - 1))
}));

let bookings = loadBookings();

const state = {
  occasion: "all",
  selectedDates: Object.fromEntries(activeProducts().map((product, index) => [product.code, toIso(addDays(today, index + 1))])),
  selectedDays: Object.fromEntries(activeProducts().map((product) => [product.code, 3])),
  galleryImage: null,
  adminTab: "overview",
  adminAuthenticated: sessionStorage.getItem(storageKeys.adminSession) === "true",
  productEditorCode: null,
  bookingEditorId: null
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeProduct(product) {
  return {
    ...product,
    price: Number(product.price) || 0,
    deposit: Number(product.deposit) || 0,
    extraDay: Number(product.extraDay) || 0,
    occasions: Array.isArray(product.occasions) ? product.occasions : [],
    images: Array.isArray(product.images) && product.images.length ? product.images : [defaultProducts[0].images[0]],
    unavailableDates: Array.isArray(product.unavailableDates) ? product.unavailableDates : []
  };
}

function normalizeBooking(booking) {
  const days = Number(booking.days) || 1;
  const startDate = booking.startDate ?? toIso(today);

  return {
    ...booking,
    days,
    startDate,
    endDate: booking.endDate ?? endDate(startDate, days),
    status: booking.status ?? "Pending DP",
    channel: booking.channel ?? "Admin",
    customer: booking.customer ?? "",
    phone: booking.phone ?? "",
    venue: booking.venue ?? "",
    notes: booking.notes ?? ""
  };
}

function loadProducts() {
  return readStorage(storageKeys.products, clone(defaultProducts)).map(normalizeProduct);
}

function saveProducts() {
  writeStorage(storageKeys.products, products);
}

function loadBookings() {
  return readStorage(storageKeys.bookings, clone(defaultBookings)).map(normalizeBooking);
}

function saveBookings() {
  writeStorage(storageKeys.bookings, bookings);
}

function activeProducts() {
  return products.filter((product) => !product.deletedAt);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function statusClass(status) {
  if (["Cancelled", "Returned"].includes(status)) return "blocked";
  if (["Pending DP", "Fitting"].includes(status)) return "warning";
  return "ready";
}

function ensureProductSelection(product) {
  if (!state.selectedDates[product.code]) {
    state.selectedDates[product.code] = toIso(addDays(today, 1));
  }

  if (!state.selectedDays[product.code]) {
    state.selectedDays[product.code] = 3;
  }
}

function stripTime(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function toIso(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIso(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function readableDate(value) {
  return parseIso(value).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function endDate(startDate, days) {
  return toIso(addDays(parseIso(startDate), Number(days) - 1));
}

function productByCode(code, includeDeleted = false) {
  return products.find((product) => product.code === code && (includeDeleted || !product.deletedAt));
}

function occasionLabel(id) {
  return occasions.find((occasion) => occasion.id === id)?.label ?? id;
}

function dateRange(startDate, days) {
  return Array.from({ length: Number(days) }, (_, index) => toIso(addDays(parseIso(startDate), index)));
}

function activeBookingDates(productCode, ignoreBookingId = null) {
  return bookings
    .filter((booking) => (
      booking.productCode === productCode
      && booking.id !== ignoreBookingId
      && !["Cancelled", "Returned"].includes(booking.status)
    ))
    .flatMap((booking) => dateRange(booking.startDate, booking.days));
}

function blockedDatesForProduct(product, ignoreBookingId = null) {
  return [...new Set([...product.unavailableDates, ...activeBookingDates(product.code, ignoreBookingId)])];
}

function isUnavailable(product, startDate, days = 1) {
  const dates = dateRange(startDate, days);
  const blockedDates = blockedDatesForProduct(product);
  return dates.some((date) => blockedDates.includes(date) || parseIso(date) < today);
}

function rentalEstimate(product, days) {
  const extraDays = Math.max(0, Number(days) - 3);
  const rental = product.price + extraDays * product.extraDay;
  return {
    rental,
    total: rental + product.deposit,
    extraDays
  };
}

function routeTo(hash) {
  window.location.hash = hash;
}

function currentRoute() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const [path, query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  return { parts: path ? path.split("/") : [], params };
}

function render() {
  const { parts, params } = currentRoute();
  const app = document.querySelector("#app");

  if (parts[0] === "admin") {
    app.innerHTML = shell(state.adminAuthenticated ? renderAdmin() : renderAdminLogin());
  } else if (parts[0] === "admin-login") {
    app.innerHTML = shell(renderAdminLogin());
  } else if (parts[0] === "product" && parts[1]) {
    app.innerHTML = shell(renderProductDetail(parts[1]));
  } else if (parts[0] === "checkout" && parts[1]) {
    app.innerHTML = shell(renderCheckout(parts[1], params));
  } else {
    app.innerHTML = shell(renderCatalog());
  }

  bindEvents();
}

function shell(content) {
  return `
    <header class="topbar">
      <button class="brand" data-route="#/">
        <span class="brand-mark">DR</span>
        <span>
          <strong>DianaRent</strong>
          <small>Wedding Dress & Kebaya</small>
        </span>
      </button>
    </header>
    <main>${content}</main>
  `;
}

function renderCatalog() {
  const catalogProducts = activeProducts();
  const filteredProducts = state.occasion === "all"
    ? catalogProducts
    : catalogProducts.filter((product) => product.occasions.includes(state.occasion));

  return `
    <section class="catalog-hero">
      <div>
        <p class="eyebrow">Rental wardrobe · Jakarta</p>
        <h1>Find the right dress<br><em>for the occasion.</em></h1>
      </div>
      <div class="hero-stat">
        <strong>${filteredProducts.length}</strong>
        <span>available styles</span>
      </div>
    </section>

    <section class="occasion-strip" aria-label="Occasion filter">
      ${occasions.map((occasion) => `
        <button class="chip ${state.occasion === occasion.id ? "active" : ""}" data-occasion="${occasion.id}">
          ${occasion.label}
        </button>
      `).join("")}
    </section>

    <section class="product-grid">
      ${filteredProducts.map(renderProductCard).join("")}
    </section>
  `;
}

function renderProductCard(product) {
  ensureProductSelection(product);
  const selectedDate = state.selectedDates[product.code];
  const selectedDays = state.selectedDays[product.code];
  const unavailable = isUnavailable(product, selectedDate, selectedDays);

  return `
    <article class="product-card">
      <button class="image-button" data-route="#/product/${product.code}" aria-label="Open ${product.name}">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
      </button>
      <div class="product-body">
        <div class="product-title-row">
          <div>
            <p class="product-type">${product.type}</p>
            <h2>${product.name}</h2>
          </div>
          <span class="fit-pill">Fit ${product.fit}</span>
        </div>

        <div class="meta-row">
          <span>${product.code}</span>
          <span>${product.color}</span>
        </div>

        <div class="price-line">
          <strong>${rupiah.format(product.price)}</strong>
          <span>/ 1-3 days</span>
        </div>

        <div class="rent-controls">
          <label>
            <span>Rent date</span>
            <input type="date" min="${toIso(today)}" value="${selectedDate}" data-date-for="${product.code}" />
          </label>
          <label>
            <span>Days</span>
            <select data-days-for="${product.code}">
              ${[1, 2, 3].map((day) => `<option value="${day}" ${Number(selectedDays) === day ? "selected" : ""}>${day}</option>`).join("")}
            </select>
          </label>
        </div>

        <div class="card-actions">
          <span class="status ${unavailable ? "blocked" : "ready"}">${unavailable ? "Unavailable" : "Available"}</span>
          <button class="primary small" ${unavailable ? "disabled" : ""} data-route="#/checkout/${product.code}?start=${selectedDate}&days=${selectedDays}">
            Review
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderProductDetail(code) {
  const product = productByCode(code);

  if (!product) {
    return renderNotFound();
  }

  const selectedDate = state.selectedDates[product.code] ?? toIso(today);
  const selectedDays = state.selectedDays[product.code] ?? 3;
  const mainImage = state.galleryImage ?? product.images[0];
  const unavailable = isUnavailable(product, selectedDate, selectedDays);
  const estimate = rentalEstimate(product, selectedDays);

  return `
    <section class="detail-layout">
      <div class="gallery">
        <img class="gallery-main" src="${mainImage}" alt="${product.name}" />
        <div class="thumb-row">
          ${product.images.map((image) => `
            <button class="${image === mainImage ? "active" : ""}" data-gallery="${image}">
              <img src="${image}" alt="${product.name}" />
            </button>
          `).join("")}
        </div>
      </div>

      <article class="detail-panel">
        <button class="text-link" data-route="#/">Back to catalog</button>
        <p class="product-type">${product.type}</p>
        <h1>${product.name}</h1>
        <p class="detail-code">${product.code}</p>
        <p class="description">${product.description}</p>

        <dl class="spec-grid">
          <div><dt>Size fit</dt><dd>${product.fit}</dd></div>
          <div><dt>Breast size</dt><dd>${product.breastSize}</dd></div>
          <div><dt>Color</dt><dd>${product.color}</dd></div>
          <div><dt>Type</dt><dd>${product.type}</dd></div>
        </dl>

        <div class="tag-list">
          ${product.occasions.map((occasion) => `<span>${occasionLabel(occasion)}</span>`).join("")}
        </div>

        <div class="pricing-box">
          <div>
            <span>Package</span>
            <strong>${rupiah.format(product.price)}</strong>
            <small>1-3 days</small>
          </div>
          <div>
            <span>Deposit</span>
            <strong>${rupiah.format(product.deposit)}</strong>
            <small>returned after check</small>
          </div>
          <div>
            <span>Extra day</span>
            <strong>${rupiah.format(product.extraDay)}</strong>
            <small>after day 3</small>
          </div>
        </div>

        <div class="detail-rent-panel">
          <label>
            <span>Rent date</span>
            <input type="date" min="${toIso(today)}" value="${selectedDate}" data-date-for="${product.code}" />
          </label>
          <label>
            <span>Days</span>
            <select data-days-for="${product.code}">
              ${[1, 2, 3].map((day) => `<option value="${day}" ${Number(selectedDays) === day ? "selected" : ""}>${day}</option>`).join("")}
            </select>
          </label>
        </div>

        ${renderCalendar(product, selectedDate, selectedDays)}

        <div class="sticky-cta">
          <div>
            <span>${readableDate(selectedDate)} - ${readableDate(endDate(selectedDate, selectedDays))}</span>
            <strong>${rupiah.format(estimate.total)}</strong>
          </div>
          <button class="primary" ${unavailable ? "disabled" : ""} data-route="#/checkout/${product.code}?start=${selectedDate}&days=${selectedDays}">
            Checkout
          </button>
        </div>
      </article>
    </section>
  `;
}

function renderCalendar(product, selectedDate, selectedDays) {
  const anchor = parseIso(selectedDate);
  const blockedDates = blockedDatesForProduct(product);
  const first = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
  const last = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0);
  const monthLabel = anchor.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  const selectedRange = dateRange(selectedDate, selectedDays);
  const blanks = Array.from({ length: first.getDay() }, () => `<span class="calendar-blank"></span>`).join("");
  const days = Array.from({ length: last.getDate() }, (_, index) => {
    const date = new Date(anchor.getFullYear(), anchor.getMonth(), index + 1);
    const iso = toIso(date);
    const blocked = blockedDates.includes(iso) || date < today;
    const selected = selectedRange.includes(iso);
    return `
      <button
        class="calendar-day ${blocked ? "blocked" : ""} ${selected ? "selected" : ""}"
        ${blocked ? "disabled" : ""}
        data-calendar-date="${product.code}:${iso}"
      >
        ${index + 1}
      </button>
    `;
  }).join("");

  return `
    <section class="calendar-panel">
      <div class="section-heading">
        <h2>Availability</h2>
        <span>${monthLabel}</span>
      </div>
      <div class="calendar-weekdays">
        ${["S", "M", "T", "W", "T", "F", "S"].map((day) => `<span>${day}</span>`).join("")}
      </div>
      <div class="calendar-grid">${blanks}${days}</div>
    </section>
  `;
}

function renderCheckout(code, params) {
  const product = productByCode(code);

  if (!product) {
    return renderNotFound();
  }

  const selectedDate = params.get("start") ?? state.selectedDates[product.code] ?? toIso(today);
  const selectedDays = Number(params.get("days") ?? state.selectedDays[product.code] ?? 3);
  state.selectedDates[product.code] = selectedDate;
  state.selectedDays[product.code] = selectedDays;

  const estimate = rentalEstimate(product, selectedDays);
  const unavailable = isUnavailable(product, selectedDate, selectedDays);

  return `
    <section class="checkout-layout">
      <article class="checkout-summary">
        <button class="text-link" data-route="#/product/${product.code}">Back to detail</button>
        <h1>Rental Review</h1>
        <div class="summary-product">
          <img src="${product.images[0]}" alt="${product.name}" />
          <div>
            <p class="product-type">${product.type}</p>
            <h2>${product.name}</h2>
            <span>${product.code}</span>
          </div>
        </div>

        <dl class="review-list">
          <div><dt>Rent date</dt><dd>${readableDate(selectedDate)}</dd></div>
          <div><dt>Return date</dt><dd>${readableDate(endDate(selectedDate, selectedDays))}</dd></div>
          <div><dt>Duration</dt><dd>${selectedDays} day${selectedDays > 1 ? "s" : ""}</dd></div>
          <div><dt>Rental package</dt><dd>${rupiah.format(product.price)}</dd></div>
          <div><dt>Deposit</dt><dd>${rupiah.format(product.deposit)}</dd></div>
          <div><dt>Estimated total</dt><dd>${rupiah.format(estimate.total)}</dd></div>
        </dl>

        <span class="status ${unavailable ? "blocked" : "ready"}">${unavailable ? "Selected date unavailable" : "Ready to rent"}</span>
      </article>

      <form class="checkout-form" data-checkout-form="${product.code}">
        <h2>Customer Details</h2>
        <label>
          <span>Name</span>
          <input name="name" autocomplete="name" required placeholder="Full name" />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" autocomplete="tel" required placeholder="08xxxxxxxxxx" />
        </label>
        <label>
          <span>Event venue</span>
          <input name="venue" required placeholder="Venue or city" />
        </label>
        <label>
          <span>Notes</span>
          <textarea name="notes" rows="4" placeholder="Pickup time, fitting request, or special notes"></textarea>
        </label>
        <input type="hidden" name="startDate" value="${selectedDate}" />
        <input type="hidden" name="days" value="${selectedDays}" />
        <button class="primary full" ${unavailable ? "disabled" : ""} type="submit">Rent Now</button>
      </form>
    </section>
  `;
}

function renderAdminLogin() {
  return `
    <section class="login-layout">
      <form class="login-card" data-admin-login>
        <div>
          <p class="eyebrow">Admin access</p>
          <h1>Sign in to manage rentals.</h1>
          <p class="description">Prototype account: ${adminCredentials.email} / ${adminCredentials.password}</p>
        </div>
        <label>
          <span>Email</span>
          <input name="email" type="email" autocomplete="username" required value="${adminCredentials.email}" />
        </label>
        <label>
          <span>Password</span>
          <input name="password" type="password" autocomplete="current-password" required value="${adminCredentials.password}" />
        </label>
        <p class="form-error" data-login-error hidden>Invalid email or password.</p>
        <button class="primary full" type="submit">Login</button>
      </form>
    </section>
  `;
}

function renderAdmin() {
  const tabs = [
    ["overview", "Overview"],
    ["products", "Products"],
    ["bookings", "Bookings"],
    ["calendar", "Calendar"],
    ["policy", "Policy"]
  ];

  return `
    <section class="admin-shell">
      <div class="admin-heading">
        <div>
          <p class="eyebrow">Admin workspace</p>
          <h1>Rental operations</h1>
        </div>
        <div class="admin-actions">
          <button class="secondary" data-route="#/">Open Storefront</button>
          <button class="secondary" data-admin-logout>Logout</button>
        </div>
      </div>

      <div class="admin-tabs">
        ${tabs.map(([id, label]) => `<button class="${state.adminTab === id ? "active" : ""}" data-admin-tab="${id}">${label}</button>`).join("")}
      </div>

      ${renderAdminTab()}
    </section>
  `;
}

function renderAdminTab() {
  if (state.adminTab === "products") return renderAdminProducts();
  if (state.adminTab === "bookings") return renderAdminBookings();
  if (state.adminTab === "calendar") return renderAdminCalendar();
  if (state.adminTab === "policy") return renderAdminPolicy();
  return renderAdminOverview();
}

function renderAdminOverview() {
  const activeInventory = activeProducts();
  const pending = bookings.filter((booking) => booking.status === "Pending DP").length;
  const confirmed = bookings.filter((booking) => ["Confirmed", "Fitting", "Picked Up"].includes(booking.status)).length;
  const estimatedRevenue = bookings.reduce((sum, booking) => {
    const product = productByCode(booking.productCode, true);
    return booking.status === "Cancelled" ? sum : sum + (product?.price ?? 0);
  }, 0);
  const unavailableCount = activeInventory.reduce((sum, product) => sum + product.unavailableDates.length, 0);

  return `
    <section class="metric-grid">
      ${renderMetric("Estimated revenue", rupiah.format(estimatedRevenue), "from visible bookings")}
      ${renderMetric("Pending DP", pending, "needs follow-up")}
      ${renderMetric("Active rentals", confirmed, "confirmed or fitting")}
      ${renderMetric("Blocked dates", unavailableCount, "across inventory")}
    </section>

    <section class="admin-two-column">
      <article class="admin-card">
        <div class="section-heading">
          <h2>Booking queue</h2>
          <span>${bookings.length} requests</span>
        </div>
        ${bookings.map(renderBookingRow).join("")}
      </article>
      <article class="admin-card">
        <div class="section-heading">
          <h2>Inventory attention</h2>
          <span>${activeInventory.length} active products</span>
        </div>
        ${activeInventory.slice(0, 4).map((product) => `
          <div class="inventory-row">
            <img src="${product.images[0]}" alt="${product.name}" />
            <div>
              <strong>${product.name}</strong>
              <span>${product.code} · ${product.fit} · ${rupiah.format(product.price)}</span>
            </div>
            <span class="status ready">${product.unavailableDates.length} dates</span>
          </div>
        `).join("")}
      </article>
    </section>
  `;
}

function renderMetric(label, value, note) {
  return `
    <article class="metric-card">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${note}</small>
    </article>
  `;
}

function renderAdminProducts() {
  const showEditor = state.productEditorCode !== null;

  return `
    <section class="admin-card">
      <div class="section-heading">
        <h2>Products</h2>
        <button class="secondary" data-product-new>Add Product</button>
      </div>
      ${showEditor ? renderProductForm() : ""}
      <div class="admin-table">
        <div class="table-head product-table">
          <span>Item</span><span>Occasion</span><span>Price</span><span>Deposit</span><span>Status</span><span>Actions</span>
        </div>
        ${products.map((product) => `
          <div class="table-row product-table">
            <span class="table-product"><img src="${product.images[0]}" alt="${escapeHtml(product.name)}" /><b>${escapeHtml(product.name)}</b><small>${product.code}</small></span>
            <span>${product.occasions.map(occasionLabel).join(", ")}</span>
            <span>${rupiah.format(product.price)}</span>
            <span>${rupiah.format(product.deposit)}</span>
            <span class="status ${product.deletedAt ? "blocked" : "ready"}">${product.deletedAt ? "Soft deleted" : "Published"}</span>
            <span class="row-actions">
              <button class="secondary compact" data-product-edit="${product.code}">Edit</button>
              <button class="secondary compact" data-product-delete="${product.code}">${product.deletedAt ? "Restore" : "Soft delete"}</button>
            </span>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderProductForm() {
  const editing = state.productEditorCode && state.productEditorCode !== "new";
  const product = editing
    ? productByCode(state.productEditorCode, true)
    : {
      code: "",
      name: "",
      type: "Kebaya",
      fit: "S/M/L",
      breastSize: "",
      color: "",
      price: 0,
      deposit: 0,
      extraDay: 0,
      occasions: ["wedding-guest"],
      description: "",
      images: [defaultProducts[2].images[0]],
      unavailableDates: []
    };

  if (!product) return "";

  return `
    <form class="editor-form" data-product-form="${editing ? product.code : "new"}">
      <div class="section-heading">
        <h3>${editing ? "Edit Product" : "Add Product"}</h3>
        <button class="text-link" type="button" data-product-cancel>Cancel</button>
      </div>
      <div class="form-grid">
        <label>
          <span>Product code</span>
          <input name="code" required value="${escapeHtml(product.code)}" placeholder="DR-KB-060" />
        </label>
        <label>
          <span>Name</span>
          <input name="name" required value="${escapeHtml(product.name)}" placeholder="Product name" />
        </label>
        <label>
          <span>Type</span>
          <select name="type">
            ${["Kebaya", "Wedding Dress"].map((type) => `<option value="${type}" ${product.type === type ? "selected" : ""}>${type}</option>`).join("")}
          </select>
        </label>
        <label>
          <span>Fit size</span>
          <input name="fit" required value="${escapeHtml(product.fit)}" placeholder="S/M/L" />
        </label>
        <label>
          <span>Breast size</span>
          <input name="breastSize" value="${escapeHtml(product.breastSize)}" placeholder="80-98 cm" />
        </label>
        <label>
          <span>Color</span>
          <input name="color" required value="${escapeHtml(product.color)}" placeholder="Ivory, Sage, Navy" />
        </label>
        <label>
          <span>Price / 1-3 days</span>
          <input name="price" type="number" min="0" step="50000" required value="${product.price}" />
        </label>
        <label>
          <span>Deposit</span>
          <input name="deposit" type="number" min="0" step="50000" required value="${product.deposit}" />
        </label>
        <label>
          <span>Extra day charge</span>
          <input name="extraDay" type="number" min="0" step="25000" required value="${product.extraDay}" />
        </label>
        <label>
          <span>Unavailable dates</span>
          <input name="unavailableDates" value="${escapeHtml(product.unavailableDates.join(", "))}" placeholder="2026-05-20, 2026-05-21" />
        </label>
      </div>
      <fieldset class="occasion-fieldset">
        <legend>Occasions</legend>
        ${occasions.filter((occasion) => occasion.id !== "all").map((occasion) => `
          <label class="check-label">
            <input type="checkbox" name="occasions" value="${occasion.id}" ${product.occasions.includes(occasion.id) ? "checked" : ""} />
            <span>${occasion.label}</span>
          </label>
        `).join("")}
      </fieldset>
      <label>
        <span>Description</span>
        <textarea name="description" rows="4" required>${escapeHtml(product.description)}</textarea>
      </label>
      <label>
        <span>Image URLs</span>
        <textarea name="images" rows="4" required>${escapeHtml(product.images.join("\n"))}</textarea>
      </label>
      <div class="form-actions">
        <button class="primary" type="submit">${editing ? "Save Product" : "Create Product"}</button>
        <button class="secondary" type="button" data-product-cancel>Cancel</button>
      </div>
    </form>
  `;
}

function renderAdminBookings() {
  const showEditor = state.bookingEditorId !== null;

  return `
    <section class="admin-card">
      <div class="section-heading">
        <h2>Bookings</h2>
        <button class="secondary" data-booking-new>Add Booking</button>
      </div>
      ${showEditor ? renderBookingForm() : ""}
      <div class="admin-table">
        <div class="table-head booking-table">
          <span>Booking</span><span>Customer</span><span>Product</span><span>Date</span><span>Status</span><span>Total</span><span>Actions</span>
        </div>
        ${bookings.map((booking) => {
          const product = productByCode(booking.productCode, true);
          const estimate = product ? rentalEstimate(product, booking.days) : null;
          return `
            <div class="table-row booking-table">
              <span><b>${booking.id}</b></span>
              <span>${escapeHtml(booking.customer)}<small>${escapeHtml(booking.phone || booking.channel)}</small></span>
              <span>${escapeHtml(product?.name ?? booking.productCode)}</span>
              <span>${readableDate(booking.startDate)} - ${readableDate(booking.endDate)}</span>
              <span>
                <select class="status-select" data-booking-status="${booking.id}">
                  ${["Pending DP", "Confirmed", "Fitting", "Picked Up", "Returned", "Cancelled"].map((status) => `
                    <option value="${status}" ${booking.status === status ? "selected" : ""}>${status}</option>
                  `).join("")}
                </select>
              </span>
              <span>${estimate ? rupiah.format(estimate.total) : "-"}</span>
              <span class="row-actions">
                <button class="secondary compact" data-booking-edit="${booking.id}">Edit</button>
                <button class="secondary compact" data-booking-cancel="${booking.id}">${booking.status === "Cancelled" ? "Reopen" : "Cancel"}</button>
              </span>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderBookingForm() {
  const editing = state.bookingEditorId && state.bookingEditorId !== "new";
  const booking = editing
    ? bookings.find((item) => item.id === state.bookingEditorId)
    : {
      id: nextBookingId(),
      productCode: activeProducts()[0]?.code ?? "",
      customer: "",
      phone: "",
      venue: "",
      startDate: toIso(addDays(today, 1)),
      days: 3,
      status: "Pending DP",
      channel: "Admin",
      notes: ""
    };

  if (!booking) return "";

  return `
    <form class="editor-form" data-booking-form="${editing ? booking.id : "new"}">
      <div class="section-heading">
        <h3>${editing ? "Edit Booking" : "Add Booking"}</h3>
        <button class="text-link" type="button" data-booking-close>Cancel</button>
      </div>
      <div class="form-grid">
        <label>
          <span>Booking ID</span>
          <input name="id" required value="${escapeHtml(booking.id)}" ${editing ? "readonly" : ""} />
        </label>
        <label>
          <span>Product</span>
          <select name="productCode" required>
            ${activeProducts().map((product) => `
              <option value="${product.code}" ${booking.productCode === product.code ? "selected" : ""}>${product.code} - ${escapeHtml(product.name)}</option>
            `).join("")}
          </select>
        </label>
        <label>
          <span>Customer</span>
          <input name="customer" required value="${escapeHtml(booking.customer)}" placeholder="Customer name" />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" value="${escapeHtml(booking.phone)}" placeholder="08xxxxxxxxxx" />
        </label>
        <label>
          <span>Venue</span>
          <input name="venue" value="${escapeHtml(booking.venue)}" placeholder="Event venue or city" />
        </label>
        <label>
          <span>Start date</span>
          <input name="startDate" type="date" min="${toIso(today)}" required value="${booking.startDate}" />
        </label>
        <label>
          <span>Days</span>
          <select name="days">
            ${[1, 2, 3, 4, 5, 6, 7].map((day) => `<option value="${day}" ${Number(booking.days) === day ? "selected" : ""}>${day}</option>`).join("")}
          </select>
        </label>
        <label>
          <span>Status</span>
          <select name="status">
            ${["Pending DP", "Confirmed", "Fitting", "Picked Up", "Returned", "Cancelled"].map((status) => `
              <option value="${status}" ${booking.status === status ? "selected" : ""}>${status}</option>
            `).join("")}
          </select>
        </label>
      </div>
      <label>
        <span>Notes</span>
        <textarea name="notes" rows="3">${escapeHtml(booking.notes)}</textarea>
      </label>
      <div class="form-actions">
        <button class="primary" type="submit">${editing ? "Save Booking" : "Create Booking"}</button>
        <button class="secondary" type="button" data-booking-close>Cancel</button>
      </div>
    </form>
  `;
}

function nextBookingId() {
  const max = bookings.reduce((highest, booking) => {
    const number = Number(String(booking.id).replace(/\D/g, ""));
    return Number.isFinite(number) ? Math.max(highest, number) : highest;
  }, 1045);

  return `BK-${max + 1}`;
}

function renderBookingRow(booking) {
  const product = productByCode(booking.productCode, true);
  return `
    <div class="booking-row">
      <div>
        <strong>${booking.customer}</strong>
        <span>${booking.id} · ${product?.name ?? booking.productCode}</span>
      </div>
      <div>
        <b>${readableDate(booking.startDate)}</b>
        <span>${booking.days} day${booking.days > 1 ? "s" : ""}</span>
      </div>
      <span class="status ${statusClass(booking.status)}">${booking.status}</span>
    </div>
  `;
}

function renderAdminCalendar() {
  const nextDates = Array.from({ length: 30 }, (_, index) => toIso(addDays(today, index)));

  return `
    <section class="admin-card">
      <div class="section-heading">
        <h2>Availability Calendar</h2>
        <span>Next 30 days</span>
      </div>
      <div class="availability-board">
        ${nextDates.map((date) => {
          const blockedProducts = activeProducts().filter((product) => blockedDatesForProduct(product).includes(date));
          return `
            <article class="${blockedProducts.length ? "has-booking" : ""}">
              <time>${parseIso(date).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</time>
              <strong>${blockedProducts.length || "Open"}</strong>
              <span>${blockedProducts.map((product) => product.code.replace("DR-", "")).join(", ") || "All items"}</span>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderAdminPolicy() {
  return `
    <section class="policy-grid">
      <form class="admin-card policy-form">
        <div class="section-heading">
          <h2>Rental Policy</h2>
          <button class="secondary" type="button">Save Draft</button>
        </div>
        <label>
          <span>Default rental window</span>
          <select>
            <option>1-3 days package</option>
            <option>1 day only</option>
            <option>Weekend package</option>
          </select>
        </label>
        <label>
          <span>Deposit handling</span>
          <select>
            <option>Return after product inspection</option>
            <option>Return at drop-off</option>
            <option>Manual review</option>
          </select>
        </label>
        <label>
          <span>Pickup and return</span>
          <textarea rows="4">Pickup H-1 after fitting confirmation. Return by 18:00 on the final rental date.</textarea>
        </label>
        <label>
          <span>Cancellation rule</span>
          <textarea rows="4">DP is non-refundable within 7 days before rental date. Reschedule is subject to product availability.</textarea>
        </label>
      </form>

      <article class="admin-card">
        <div class="section-heading">
          <h2>Store Settings</h2>
          <span>WhatsApp handoff</span>
        </div>
        <dl class="review-list">
          <div><dt>Business number</dt><dd>+${whatsappNumber}</dd></div>
          <div><dt>Currency</dt><dd>Indonesian Rupiah</dd></div>
          <div><dt>Customer flow</dt><dd>Catalog, detail, review, WhatsApp</dd></div>
          <div><dt>Admin route</dt><dd>#/admin</dd></div>
        </dl>
      </article>
    </section>
  `;
}

function renderNotFound() {
  return `
    <section class="empty-state">
      <h1>Product not found</h1>
      <button class="primary" data-route="#/">Back to catalog</button>
    </section>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-admin-login]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const email = String(formData.get("email") ?? "").trim();
      const password = String(formData.get("password") ?? "");

      if (email === adminCredentials.email && password === adminCredentials.password) {
        sessionStorage.setItem(storageKeys.adminSession, "true");
        state.adminAuthenticated = true;
        routeTo("#/admin");
        return;
      }

      form.querySelector("[data-login-error]").hidden = false;
    });
  });

  document.querySelectorAll("[data-admin-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      sessionStorage.removeItem(storageKeys.adminSession);
      state.adminAuthenticated = false;
      state.productEditorCode = null;
      state.bookingEditorId = null;
      routeTo("#/admin-login");
    });
  });

  document.querySelectorAll("[data-product-new]").forEach((button) => {
    button.addEventListener("click", () => {
      state.productEditorCode = "new";
      render();
    });
  });

  document.querySelectorAll("[data-product-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      state.productEditorCode = button.dataset.productEdit;
      render();
    });
  });

  document.querySelectorAll("[data-product-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      state.productEditorCode = null;
      render();
    });
  });

  document.querySelectorAll("[data-product-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = productByCode(button.dataset.productDelete, true);
      if (!product) return;
      product.deletedAt = product.deletedAt ? null : new Date().toISOString();
      saveProducts();
      render();
    });
  });

  document.querySelectorAll("[data-product-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const originalCode = form.dataset.productForm === "new" ? null : form.dataset.productForm;
      const formData = new FormData(form);
      const code = String(formData.get("code") ?? "").trim().toUpperCase();
      const occasionsValue = formData.getAll("occasions").map(String);

      if (!occasionsValue.length) {
        alert("Select at least one occasion.");
        return;
      }

      const duplicate = products.some((product) => product.code === code && product.code !== originalCode);
      if (duplicate) {
        alert("Product code already exists.");
        return;
      }

      const images = String(formData.get("images") ?? "")
        .split(/\n+/)
        .map((image) => image.trim())
        .filter(Boolean);
      const unavailableDates = String(formData.get("unavailableDates") ?? "")
        .split(/[,\s]+/)
        .map((date) => date.trim())
        .filter((date) => /^\d{4}-\d{2}-\d{2}$/.test(date));
      const existing = originalCode ? productByCode(originalCode, true) : null;
      const nextProduct = normalizeProduct({
        ...(existing ?? {}),
        code,
        name: String(formData.get("name") ?? "").trim(),
        type: String(formData.get("type") ?? "Kebaya"),
        fit: String(formData.get("fit") ?? "").trim(),
        breastSize: String(formData.get("breastSize") ?? "").trim(),
        color: String(formData.get("color") ?? "").trim(),
        price: Number(formData.get("price")),
        deposit: Number(formData.get("deposit")),
        extraDay: Number(formData.get("extraDay")),
        occasions: occasionsValue,
        description: String(formData.get("description") ?? "").trim(),
        images,
        unavailableDates
      });

      if (existing) {
        Object.assign(existing, nextProduct);
        if (originalCode !== code) {
          bookings = bookings.map((booking) => booking.productCode === originalCode ? { ...booking, productCode: code } : booking);
          saveBookings();
        }
      } else {
        products.push(nextProduct);
      }

      ensureProductSelection(nextProduct);
      saveProducts();
      state.productEditorCode = null;
      render();
    });
  });

  document.querySelectorAll("[data-booking-new]").forEach((button) => {
    button.addEventListener("click", () => {
      state.bookingEditorId = "new";
      render();
    });
  });

  document.querySelectorAll("[data-booking-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      state.bookingEditorId = button.dataset.bookingEdit;
      render();
    });
  });

  document.querySelectorAll("[data-booking-close]").forEach((button) => {
    button.addEventListener("click", () => {
      state.bookingEditorId = null;
      render();
    });
  });

  document.querySelectorAll("[data-booking-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const booking = bookings.find((item) => item.id === button.dataset.bookingCancel);
      if (!booking) return;
      booking.status = booking.status === "Cancelled" ? "Pending DP" : "Cancelled";
      saveBookings();
      render();
    });
  });

  document.querySelectorAll("[data-booking-status]").forEach((select) => {
    select.addEventListener("change", () => {
      const booking = bookings.find((item) => item.id === select.dataset.bookingStatus);
      if (!booking) return;
      booking.status = select.value;
      saveBookings();
      render();
    });
  });

  document.querySelectorAll("[data-booking-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const originalId = form.dataset.bookingForm === "new" ? null : form.dataset.bookingForm;
      const formData = new FormData(form);
      const id = String(formData.get("id") ?? "").trim().toUpperCase();
      const productCode = String(formData.get("productCode") ?? "");
      const product = productByCode(productCode);
      const startDate = String(formData.get("startDate") ?? "");
      const days = Number(formData.get("days")) || 1;
      const status = String(formData.get("status") ?? "Pending DP");

      if (!product) {
        alert("Select an active product.");
        return;
      }

      const duplicate = bookings.some((booking) => booking.id === id && booking.id !== originalId);
      if (duplicate) {
        alert("Booking ID already exists.");
        return;
      }

      const blockedDates = blockedDatesForProduct(product, originalId);
      const hasConflict = !["Cancelled", "Returned"].includes(status)
        && dateRange(startDate, days).some((date) => blockedDates.includes(date) || parseIso(date) < today);

      if (hasConflict) {
        alert("Selected booking date conflicts with product availability.");
        return;
      }

      const nextBooking = normalizeBooking({
        id,
        productCode,
        customer: String(formData.get("customer") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        venue: String(formData.get("venue") ?? "").trim(),
        startDate,
        endDate: endDate(startDate, days),
        days,
        status,
        channel: "Admin",
        notes: String(formData.get("notes") ?? "").trim()
      });

      if (originalId) {
        bookings = bookings.map((booking) => booking.id === originalId ? nextBooking : booking);
      } else {
        bookings.push(nextBooking);
      }

      saveBookings();
      state.bookingEditorId = null;
      render();
    });
  });

  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => {
      state.galleryImage = null;
      routeTo(button.dataset.route);
    });
  });

  document.querySelectorAll("[data-occasion]").forEach((button) => {
    button.addEventListener("click", () => {
      state.occasion = button.dataset.occasion;
      render();
    });
  });

  document.querySelectorAll("[data-date-for]").forEach((input) => {
    input.addEventListener("change", () => {
      state.selectedDates[input.dataset.dateFor] = input.value;
      render();
    });
  });

  document.querySelectorAll("[data-days-for]").forEach((select) => {
    select.addEventListener("change", () => {
      state.selectedDays[select.dataset.daysFor] = Number(select.value);
      render();
    });
  });

  document.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
      state.galleryImage = button.dataset.gallery;
      render();
    });
  });

  document.querySelectorAll("[data-calendar-date]").forEach((button) => {
    button.addEventListener("click", () => {
      const [code, date] = button.dataset.calendarDate.split(":");
      state.selectedDates[code] = date;
      render();
    });
  });

  document.querySelectorAll("[data-admin-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.adminTab = button.dataset.adminTab;
      render();
    });
  });

  document.querySelectorAll("[data-checkout-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const code = form.dataset.checkoutForm;
      const product = productByCode(code);
      const formData = new FormData(form);
      const startDate = formData.get("startDate");
      const days = Number(formData.get("days"));
      const estimate = rentalEstimate(product, days);
      bookings.push(normalizeBooking({
        id: nextBookingId(),
        productCode: product.code,
        customer: String(formData.get("name") ?? "").trim(),
        phone: String(formData.get("phone") ?? "").trim(),
        venue: String(formData.get("venue") ?? "").trim(),
        startDate,
        endDate: endDate(startDate, days),
        days,
        status: "Pending DP",
        channel: "WhatsApp",
        notes: String(formData.get("notes") ?? "").trim()
      }));
      saveBookings();

      const message = [
        "Halo DianaRent, saya ingin sewa outfit berikut:",
        "",
        `Produk: ${product.name}`,
        `Kode: ${product.code}`,
        `Tipe: ${product.type}`,
        `Ukuran: Fit ${product.fit}`,
        `Acara: ${product.occasions.map(occasionLabel).join(", ")}`,
        `Tanggal sewa: ${readableDate(startDate)} - ${readableDate(endDate(startDate, days))}`,
        `Durasi: ${days} hari`,
        `Harga paket: ${rupiah.format(product.price)}`,
        `Deposit: ${rupiah.format(product.deposit)}`,
        `Estimasi total: ${rupiah.format(estimate.total)}`,
        "",
        `Nama: ${formData.get("name")}`,
        `Telepon: ${formData.get("phone")}`,
        `Venue: ${formData.get("venue")}`,
        `Catatan: ${formData.get("notes") || "-"}`
      ].join("\n");

      window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    });
  });
}

window.addEventListener("hashchange", render);
render();
