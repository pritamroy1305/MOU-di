/**
 * MOU — Women's Beauty & Nail Atelier
 * Interactive UI, Service Menu Filter, Treatment Bag, Multi-Step Booking Modal & Lightbox
 */
(function () {
  "use strict";

  const DATA = window.SALON_DATA;
  if (!DATA) return;

  const CURRENCY = DATA.brand.currency || "₹";

  // Application State
  const state = {
    activeCategory: "all",
    searchQuery: "",
    selectedServiceIds: new Set(),
    bookingStep: 1,
    bookingModalCategory: "all",
    selectedArtistId: "any",
    selectedDateIso: "",
    selectedTime: "11:30 AM",
    guestName: "",
    guestPhone: "",
    guestEmail: "",
    guestNotes: "",
    confirmedRef: "",
    lightboxIndex: 0
  };

  // Helpers
  function formatPrice(amount) {
    return `${CURRENCY}${Number(amount).toLocaleString("en-IN")}`;
  }

  function formatDuration(mins) {
    if (!mins) return "0 min";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h && m) return `${h} hr ${m} min`;
    if (h) return `${h} hr`;
    return `${m} min`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getSelectedServices() {
    return DATA.services.filter((s) => state.selectedServiceIds.has(s.id));
  }

  function getBagTotals() {
    const items = getSelectedServices();
    return items.reduce(
      (acc, item) => {
        acc.count += 1;
        acc.price += item.price;
        acc.duration += item.duration;
        return acc;
      },
      { count: 0, price: 0, duration: 0 }
    );
  }

  function getUpcomingDates(count) {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const out = [];
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);

    while (out.length < count) {
      // Skip Mondays (regular salon closed day)
      if (cursor.getDay() !== 1) {
        const iso = cursor.toISOString().slice(0, 10);
        out.push({
          iso,
          dayName: days[cursor.getDay()],
          dayNum: cursor.getDate(),
          month: months[cursor.getMonth()],
          label: `${days[cursor.getDay()]}, ${cursor.getDate()} ${months[cursor.getMonth()]}`
        });
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return out;
  }

  const UPCOMING_DATES = getUpcomingDates(7);
  state.selectedDateIso = UPCOMING_DATES[0].iso;

  const TIME_SLOTS = [
    "10:00 AM", "10:45 AM", "11:30 AM", "12:15 PM",
    "1:30 PM", "2:30 PM", "3:30 PM", "4:30 PM",
    "5:30 PM", "6:15 PM", "7:00 PM"
  ];

  // =========================================================================
  // 1. Hydrate Static Brand Details
  // =========================================================================
  function hydrateBrand() {
    const b = DATA.brand;
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    set("announcementText", b.announcement);
    set("headerBrandName", b.name);
    set("headerBrandSub", b.subtitle);
    set("giftMinPrice", formatPrice(1500));
    set("instagramFollowLink", `Follow ${b.instagramHandle}`);
    set("contactLandmark", b.landmark);
    set("contactPhone", b.phoneDisplay);
    set("contactEmail", b.email);
    set("footerYear", String(new Date().getFullYear()));

    const addrEl = document.getElementById("contactAddress");
    if (addrEl) {
      addrEl.innerHTML = `${escapeHtml(b.addressLine1)}<br>${escapeHtml(b.addressLine2)}`;
    }

    const hoursEl = document.getElementById("contactHours");
    if (hoursEl) {
      hoursEl.innerHTML = b.hours
        .map(
          (row) => `
          <div class="hours-row">
            <span>${escapeHtml(row.days)}</span>
            <span>${escapeHtml(row.time)}</span>
          </div>`
        )
        .join("");
    }

    const waHref = `https://wa.me/${b.whatsappNumber}?text=${encodeURIComponent(
      `Hello ${b.fullName}, I would like to inquire about an appointment.`
    )}`;
    const waBtn = document.getElementById("contactWhatsAppBtn");
    const waFooter = document.getElementById("footerWhatsAppIcon");
    const phoneFooter = document.getElementById("footerPhoneIcon");
    if (waBtn) waBtn.href = waHref;
    if (waFooter) waFooter.href = waHref;
    if (phoneFooter) phoneFooter.href = `tel:${b.phoneHref}`;
  }

  // =========================================================================
  // 2. Render Signature Worlds Grid
  // =========================================================================
  function renderWorlds() {
    const grid = document.getElementById("worldsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.categories
      .map(
        (cat) => `
        <button type="button" class="world-card reveal" data-jump-category="${escapeHtml(cat.id)}">
          <div class="world-card__media">
            <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" />
          </div>
          <div class="world-card__body">
            <span class="world-card__eyebrow">${escapeHtml(cat.eyebrow)}</span>
            <h3 class="world-card__title">${escapeHtml(cat.name)}</h3>
            <p class="world-card__blurb">${escapeHtml(cat.blurb)}</p>
            <span class="world-card__link">Explore Menu <span aria-hidden="true">→</span></span>
          </div>
        </button>`
      )
      .join("");
  }

  // =========================================================================
  // 3. Render Tabbed Interactive Service Menu
  // =========================================================================
  function renderMenuTabs() {
    const tabsEl = document.getElementById("menuTabs");
    if (!tabsEl) return;

    const tabs = [
      { id: "all", label: "All Treatments" },
      ...DATA.categories.map((c) => ({ id: c.id, label: c.shortName }))
    ];

    tabsEl.innerHTML = tabs
      .map(
        (tab) => `
        <button
          type="button"
          class="menu-tab ${state.activeCategory === tab.id ? "is-active" : ""}"
          role="tab"
          aria-selected="${state.activeCategory === tab.id}"
          data-menu-tab="${escapeHtml(tab.id)}"
        >
          ${escapeHtml(tab.label)}
        </button>`
      )
      .join("");
  }

  function renderMenuContent() {
    const container = document.getElementById("menuContent");
    if (!container) return;

    const q = state.searchQuery.trim().toLowerCase();
    const visibleCategories =
      state.activeCategory === "all"
        ? DATA.categories
        : DATA.categories.filter((c) => c.id === state.activeCategory);

    let html = "";
    let totalMatches = 0;

    for (const cat of visibleCategories) {
      const items = DATA.services.filter((svc) => {
        if (svc.category !== cat.id) return false;
        if (!q) return true;
        return (
          svc.name.toLowerCase().includes(q) ||
          svc.description.toLowerCase().includes(q) ||
          cat.name.toLowerCase().includes(q)
        );
      });

      if (!items.length) continue;
      totalMatches += items.length;

      html += `
        <div class="menu-category-block">
          <div class="menu-category-heading">
            <h3>${escapeHtml(cat.name)}</h3>
            <span>${items.length} ${items.length === 1 ? "Treatment" : "Treatments"}</span>
          </div>
          <div class="menu-grid">
            ${items
              .map((svc) => {
                const isSelected = state.selectedServiceIds.has(svc.id);
                return `
                  <article class="service-item">
                    <div class="service-item__top">
                      <div class="service-item__title-wrap">
                        <h4 class="service-item__name">${escapeHtml(svc.name)}</h4>
                        ${svc.badge ? `<span class="service-badge">${escapeHtml(svc.badge)}</span>` : ""}
                      </div>
                      <span class="service-item__dots" aria-hidden="true"></span>
                      <span class="service-item__price">${formatPrice(svc.price)}</span>
                    </div>
                    <p class="service-item__desc">${escapeHtml(svc.description)}</p>
                    <div class="service-item__footer">
                      <span class="service-item__duration">${formatDuration(svc.duration)}</span>
                      <div class="service-item__actions">
                        <button
                          type="button"
                          class="service-add-btn ${isSelected ? "is-selected" : ""}"
                          data-toggle-service="${escapeHtml(svc.id)}"
                        >
                          ${isSelected ? "✓ Added" : "+ Add"}
                        </button>
                        <button
                          type="button"
                          class="service-book-link"
                          data-book-service="${escapeHtml(svc.id)}"
                        >
                          Book →
                        </button>
                      </div>
                    </div>
                  </article>`;
              })
              .join("")}
          </div>
        </div>`;
    }

    if (totalMatches === 0) {
      html = `
        <div class="menu-empty">
          <p>No treatments matched "<strong>${escapeHtml(state.searchQuery)}</strong>". Try searching for <em>manicure</em>, <em>pedicure</em>, <em>facial</em>, <em>hair</em>, or <em>wax</em>.</p>
        </div>`;
    }

    container.innerHTML = html;
  }

  function updateBagUI() {
    const totals = getBagTotals();
    const headerCount = document.getElementById("headerBagCount");
    const floatingBag = document.getElementById("floatingBag");
    const floatingCount = document.getElementById("floatingBagCount");
    const floatingTotal = document.getElementById("floatingBagTotal");

    if (headerCount) {
      headerCount.textContent = String(totals.count);
      headerCount.hidden = totals.count === 0;
    }

    if (floatingBag && floatingCount && floatingTotal) {
      floatingCount.textContent = `${totals.count} ${totals.count === 1 ? "Treatment" : "Treatments"} Selected`;
      floatingTotal.textContent = `${formatPrice(totals.price)} · ${formatDuration(totals.duration)}`;
      floatingBag.classList.toggle("is-visible", totals.count > 0);
    }
  }

  // =========================================================================
  // 4. Render Packages, Stylists, Lookbook, Testimonials, FAQs
  // =========================================================================
  function renderPackages() {
    const grid = document.getElementById("packagesGrid");
    if (!grid) return;

    grid.innerHTML = DATA.packages
      .map(
        (pkg, idx) => `
        <article class="package-card ${idx === 0 ? "package-card--featured" : ""} reveal">
          <span class="package-card__tag">${escapeHtml(pkg.tag)}</span>
          <h3 class="package-card__name">${escapeHtml(pkg.name)}</h3>
          <div class="package-card__pricing">
            <span class="package-card__price">${formatPrice(pkg.price)}</span>
            <span class="package-card__old">${formatPrice(pkg.originalPrice)}</span>
            <span class="package-card__duration">${formatDuration(pkg.duration)}</span>
          </div>
          <ul class="package-card__list">
            ${pkg.includes.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
          <button
            type="button"
            class="btn ${idx === 0 ? "btn--gold" : "btn--outline-light"}"
            data-book-package="${escapeHtml(pkg.id)}"
          >
            Reserve Package
          </button>
        </article>`
      )
      .join("");
  }

  function renderStylists() {
    const grid = document.getElementById("stylistsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.stylists
      .map(
        (st) => `
        <article class="stylist-card reveal">
          <div class="stylist-card__media">
            <img src="${escapeHtml(st.image)}" alt="${escapeHtml(st.name)}, ${escapeHtml(st.role)}" loading="lazy" />
            <span class="stylist-card__exp">${escapeHtml(st.experience)}</span>
          </div>
          <h3 class="stylist-card__name">${escapeHtml(st.name)}</h3>
          <div class="stylist-card__role">${escapeHtml(st.role)}</div>
          <p class="stylist-card__specialty">${escapeHtml(st.specialty)}</p>
          <button type="button" class="stylist-card__btn" data-book-artist="${escapeHtml(st.id)}">
            Book with ${escapeHtml(st.name.split(" ")[0])} →
          </button>
        </article>`
      )
      .join("");
  }

  function renderLookbook() {
    const grid = document.getElementById("lookbookGrid");
    if (!grid) return;

    grid.innerHTML = DATA.lookbook
      .map(
        (item, index) => `
        <button type="button" class="lookbook-item reveal" data-open-lightbox="${index}" aria-label="View ${escapeHtml(item.title)}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <div class="lookbook-item__overlay">
            <span class="lookbook-item__cat">${escapeHtml(item.category)}</span>
            <strong class="lookbook-item__title">${escapeHtml(item.title)}</strong>
          </div>
        </button>`
      )
      .join("");
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <article class="testimonial-card reveal">
          <div>
            <div class="testimonial-card__stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</div>
            <p class="testimonial-card__quote" style="margin-top: 16px;">“${escapeHtml(t.quote)}”</p>
          </div>
          <div class="testimonial-card__author">
            <div class="testimonial-card__name">${escapeHtml(t.author)}</div>
            <div class="testimonial-card__service">${escapeHtml(t.service)}</div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderFaqs() {
    const list = document.getElementById("faqList");
    if (!list) return;

    list.innerHTML = DATA.faqs
      .map(
        (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="${idx === 0}"
            data-faq-toggle
          >
            <span>${escapeHtml(faq.question)}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
          <div class="faq-panel">
            <div class="faq-panel__inner">
              <p>${escapeHtml(faq.answer)}</p>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  // =========================================================================
  // 5. Interactive Multi-Step Booking Modal
  // =========================================================================
  const bookingModal = document.getElementById("bookingModal");
  const bookingBody = document.getElementById("bookingModalBody");
  const bookingFooter = document.getElementById("bookingModalFooter");
  const bookingBackBtn = document.getElementById("bookingBackBtn");
  const bookingNextBtn = document.getElementById("bookingNextBtn");
  const bookingStepIndicator = document.getElementById("bookingStepIndicator");

  function openBookingModal(options = {}) {
    if (options.serviceId) {
      state.selectedServiceIds.add(options.serviceId);
    }
    if (options.packageId) {
      const pkg = DATA.packages.find((p) => p.id === options.packageId);
      if (pkg) {
        state.selectedServiceIds.clear();
        pkg.serviceIds.forEach((id) => state.selectedServiceIds.add(id));
      }
    }
    if (options.artistId) {
      state.selectedArtistId = options.artistId;
    }

    state.bookingStep = options.startStep || 1;
    state.confirmedRef = "";
    renderMenuContent();
    updateBagUI();
    renderBookingModal();

    bookingModal.classList.add("is-open");
    bookingModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBookingModal() {
    bookingModal.classList.remove("is-open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderBookingModal() {
    const totals = getBagTotals();

    // Update Step Indicator
    bookingStepIndicator.hidden = state.bookingStep === 4;
    bookingStepIndicator.querySelectorAll("[data-step-pill]").forEach((pill) => {
      const n = Number(pill.dataset.stepPill);
      pill.classList.toggle("is-active", n === state.bookingStep);
      pill.classList.toggle("is-done", n < state.bookingStep);
    });

    // Update Footer Totals
    const durEl = document.getElementById("modalTotalDuration");
    const priceEl = document.getElementById("modalTotalPrice");
    if (durEl && priceEl) {
      durEl.textContent =
        totals.count > 0
          ? `${totals.count} ${totals.count === 1 ? "treatment" : "treatments"} · ${formatDuration(totals.duration)}`
          : "Select at least 1 treatment";
      priceEl.textContent = formatPrice(totals.price);
    }

    if (state.bookingStep === 1) {
      bookingFooter.hidden = false;
      bookingBackBtn.hidden = true;
      bookingNextBtn.textContent = "Choose Artist & Time";
      bookingNextBtn.disabled = totals.count === 0;
      bookingNextBtn.style.opacity = totals.count === 0 ? "0.45" : "1";

      const cats = [
        { id: "all", shortName: "All" },
        ...DATA.categories
      ];
      const filtered =
        state.bookingModalCategory === "all"
          ? DATA.services
          : DATA.services.filter((s) => s.category === state.bookingModalCategory);

      bookingBody.innerHTML = `
        <div class="booking-cat-filter">
          ${cats
            .map(
              (c) => `
              <button
                type="button"
                class="booking-cat-btn ${state.bookingModalCategory === c.id ? "is-active" : ""}"
                data-modal-cat="${escapeHtml(c.id)}"
              >${escapeHtml(c.shortName)}</button>`
            )
            .join("")}
        </div>
        <div class="booking-service-list">
          ${filtered
            .map((svc) => {
              const checked = state.selectedServiceIds.has(svc.id);
              return `
                <button
                  type="button"
                  class="booking-service-row ${checked ? "is-checked" : ""}"
                  data-modal-toggle-svc="${escapeHtml(svc.id)}"
                >
                  <span class="booking-service-row__left">
                    <span class="booking-check">${checked ? "✓" : ""}</span>
                    <span>
                      <span class="booking-service-row__name" style="display:block; text-align:left;">${escapeHtml(svc.name)}</span>
                      <span class="booking-service-row__meta" style="display:block; text-align:left;">${formatDuration(svc.duration)}</span>
                    </span>
                  </span>
                  <span class="booking-service-row__price">${formatPrice(svc.price)}</span>
                </button>`;
            })
            .join("")}
        </div>`;
    } else if (state.bookingStep === 2) {
      bookingFooter.hidden = false;
      bookingBackBtn.hidden = false;
      bookingNextBtn.disabled = false;
      bookingNextBtn.style.opacity = "1";
      bookingNextBtn.textContent = "Continue to Details";

      const artistOptions = [
        { id: "any", name: "First Available", role: "Fastest Confirmed Slot" },
        ...DATA.stylists
      ];

      bookingBody.innerHTML = `
        <div class="booking-section-label">Preferred Specialist</div>
        <div class="artist-picker">
          ${artistOptions
            .map(
              (a) => `
              <button
                type="button"
                class="artist-option ${state.selectedArtistId === a.id ? "is-selected" : ""}"
                data-select-artist="${escapeHtml(a.id)}"
              >
                <div class="artist-option__name">${escapeHtml(a.name.split(" ")[0])}</div>
                <div class="artist-option__role">${escapeHtml(a.role)}</div>
              </button>`
            )
            .join("")}
        </div>

        <div class="booking-section-label">Select Date (Closed Mondays)</div>
        <div class="date-strip">
          ${UPCOMING_DATES.map(
            (d) => `
            <button
              type="button"
              class="date-pill ${state.selectedDateIso === d.iso ? "is-selected" : ""}"
              data-select-date="${escapeHtml(d.iso)}"
            >
              <div class="date-pill__day">${escapeHtml(d.dayName)}</div>
              <div class="date-pill__num">${d.dayNum}</div>
              <div class="date-pill__day">${escapeHtml(d.month)}</div>
            </button>`
          ).join("")}
        </div>

        <div class="booking-section-label">Select Preferred Time</div>
        <div class="time-grid">
          ${TIME_SLOTS.map(
            (slot) => `
            <button
              type="button"
              class="time-pill ${state.selectedTime === slot ? "is-selected" : ""}"
              data-select-time="${escapeHtml(slot)}"
            >${escapeHtml(slot)}</button>`
          ).join("")}
        </div>`;
    } else if (state.bookingStep === 3) {
      bookingFooter.hidden = false;
      bookingBackBtn.hidden = false;
      bookingNextBtn.disabled = false;
      bookingNextBtn.style.opacity = "1";
      bookingNextBtn.textContent = "Confirm Booking";

      const selectedDateObj = UPCOMING_DATES.find((d) => d.iso === state.selectedDateIso) || UPCOMING_DATES[0];
      const artist =
        state.selectedArtistId === "any"
          ? "First Available Specialist"
          : (DATA.stylists.find((s) => s.id === state.selectedArtistId)?.name || "Specialist");

      bookingBody.innerHTML = `
        <div class="booking-summary-box">
          <h4>Appointment Summary</h4>
          <div class="booking-summary-list">
            <div><strong>Treatments:</strong> ${getSelectedServices().map((s) => escapeHtml(s.name)).join(", ")}</div>
            <div><strong>When:</strong> ${escapeHtml(selectedDateObj.label)} at ${escapeHtml(state.selectedTime)} (${formatDuration(totals.duration)})</div>
            <div><strong>Specialist:</strong> ${escapeHtml(artist)}</div>
          </div>
        </div>

        <div class="form-grid">
          <div class="form-field">
            <label for="bkName">Your Full Name *</label>
            <input type="text" id="bkName" required placeholder="e.g. Riya Banerjee" value="${escapeHtml(state.guestName)}" />
          </div>
          <div class="form-field">
            <label for="bkPhone">Phone / WhatsApp *</label>
            <input type="tel" id="bkPhone" required placeholder="+91 98300 00000" value="${escapeHtml(state.guestPhone)}" />
          </div>
          <div class="form-field form-field--full">
            <label for="bkEmail">Email Address (Optional)</label>
            <input type="email" id="bkEmail" placeholder="you@example.com" value="${escapeHtml(state.guestEmail)}" />
          </div>
          <div class="form-field form-field--full">
            <label for="bkNotes">Notes for Your Artist (Optional)</label>
            <textarea id="bkNotes" style="min-height:82px;" placeholder="Need old gel removal? Sensitive skin? Bridal reference?">${escapeHtml(state.guestNotes)}</textarea>
          </div>
        </div>
        <p id="bookingValidationErr" style="color:#9E3C2B; font-size:0.86rem; margin-top:12px;" hidden></p>`;
    } else if (state.bookingStep === 4) {
      bookingFooter.hidden = true;
      const selectedDateObj = UPCOMING_DATES.find((d) => d.iso === state.selectedDateIso) || UPCOMING_DATES[0];
      const artist =
        state.selectedArtistId === "any"
          ? "First Available Specialist"
          : (DATA.stylists.find((s) => s.id === state.selectedArtistId)?.name || "Specialist");
      const serviceNames = getSelectedServices().map((s) => s.name).join(", ");

      const summaryText = [
        `Booking Request — ${DATA.brand.fullName}`,
        `Ref: ${state.confirmedRef}`,
        `Guest: ${state.guestName} (${state.guestPhone})`,
        `Treatments: ${serviceNames}`,
        `Date & Time: ${selectedDateObj.label} at ${state.selectedTime}`,
        `Specialist: ${artist}`,
        `Estimated Total: ${formatPrice(totals.price)} (${formatDuration(totals.duration)})`,
        state.guestNotes ? `Notes: ${state.guestNotes}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(summaryText)}`;

      bookingBody.innerHTML = `
        <div class="booking-confirm-card">
          <div class="booking-confirm-icon" aria-hidden="true">✓</div>
          <h4>We're Saving Your Chair</h4>
          <p style="color: var(--ink-secondary); font-weight: 300; max-width: 44ch; margin-inline: auto;">
            Thank you, <strong>${escapeHtml(state.guestName)}</strong>. Your appointment request is ready—you can also tap below to share it directly with our WhatsApp concierge for instant confirmation.
          </p>
          <div class="booking-ref-badge">Booking Ref · ${escapeHtml(state.confirmedRef)}</div>

          <div class="booking-confirm-receipt">
            <div class="receipt-row"><span>Treatments</span><strong>${escapeHtml(serviceNames)}</strong></div>
            <div class="receipt-row"><span>Date &amp; Time</span><strong>${escapeHtml(selectedDateObj.label)} · ${escapeHtml(state.selectedTime)}</strong></div>
            <div class="receipt-row"><span>Specialist</span><strong>${escapeHtml(artist)}</strong></div>
            <div class="receipt-row"><span>Estimated Total</span><strong>${formatPrice(totals.price)} (${formatDuration(totals.duration)})</strong></div>
          </div>

          <div class="booking-confirm-actions">
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn--primary btn--sm">Confirm on WhatsApp</a>
            <button type="button" class="btn btn--outline btn--sm" id="copyBookingBtn">Copy Summary</button>
            <button type="button" class="btn btn--outline btn--sm" data-close-modal>Done</button>
          </div>
        </div>`;

      const copyBtn = document.getElementById("copyBookingBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard?.writeText(summaryText).then(() => {
            copyBtn.textContent = "Copied ✓";
          });
        });
      }
    }
  }

  bookingNextBtn.addEventListener("click", () => {
    if (state.bookingStep === 1) {
      if (state.selectedServiceIds.size === 0) return;
      state.bookingStep = 2;
      renderBookingModal();
    } else if (state.bookingStep === 2) {
      state.bookingStep = 3;
      renderBookingModal();
    } else if (state.bookingStep === 3) {
      const nameInput = document.getElementById("bkName");
      const phoneInput = document.getElementById("bkPhone");
      const emailInput = document.getElementById("bkEmail");
      const notesInput = document.getElementById("bkNotes");
      const errEl = document.getElementById("bookingValidationErr");

      state.guestName = nameInput ? nameInput.value.trim() : "";
      state.guestPhone = phoneInput ? phoneInput.value.trim() : "";
      state.guestEmail = emailInput ? emailInput.value.trim() : "";
      state.guestNotes = notesInput ? notesInput.value.trim() : "";

      if (!state.guestName || !state.guestPhone) {
        if (errEl) {
          errEl.textContent = "Please enter your name and phone number so our concierge can confirm your slot.";
          errEl.hidden = false;
        }
        return;
      }

      state.confirmedRef = `MOU-${Math.floor(1000 + Math.random() * 9000)}`;
      state.bookingStep = 4;
      renderBookingModal();
    }
  });

  bookingBackBtn.addEventListener("click", () => {
    if (state.bookingStep > 1 && state.bookingStep < 4) {
      state.bookingStep -= 1;
      renderBookingModal();
    }
  });

  // =========================================================================
  // 6. Lookbook Lightbox
  // =========================================================================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxTitle = document.getElementById("lightboxTitle");

  function openLightbox(index) {
    state.lightboxIndex = (index + DATA.lookbook.length) % DATA.lookbook.length;
    const item = DATA.lookbook[state.lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCat.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // =========================================================================
  // 7. Global Delegated Clicks & Form Handlers
  // =========================================================================
  document.addEventListener("click", (e) => {
    const target = e.target;

    // Open booking modal
    if (target.closest("[data-open-booking]")) {
      openBookingModal();
      return;
    }

    // Close booking modal
    if (target.closest("[data-close-modal]")) {
      closeBookingModal();
      return;
    }

    // Jump from World Card or Footer link to Menu category
    const jumpEl = target.closest("[data-jump-category]");
    if (jumpEl) {
      const catId = jumpEl.dataset.jumpCategory;
      state.activeCategory = catId;
      state.searchQuery = "";
      const searchInput = document.getElementById("menuSearchInput");
      if (searchInput) searchInput.value = "";
      renderMenuTabs();
      renderMenuContent();
      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    // Menu category tab click
    const tabEl = target.closest("[data-menu-tab]");
    if (tabEl) {
      state.activeCategory = tabEl.dataset.menuTab;
      renderMenuTabs();
      renderMenuContent();
      return;
    }

    // Toggle service into Treatment Bag
    const toggleSvc = target.closest("[data-toggle-service]");
    if (toggleSvc) {
      const id = toggleSvc.dataset.toggleService;
      if (state.selectedServiceIds.has(id)) {
        state.selectedServiceIds.delete(id);
      } else {
        state.selectedServiceIds.add(id);
      }
      renderMenuContent();
      updateBagUI();
      return;
    }

    // Quick-book single service
    const bookSvc = target.closest("[data-book-service]");
    if (bookSvc) {
      openBookingModal({ serviceId: bookSvc.dataset.bookService, startStep: 2 });
      return;
    }

    // Reserve Package
    const bookPkg = target.closest("[data-book-package]");
    if (bookPkg) {
      openBookingModal({ packageId: bookPkg.dataset.bookPackage, startStep: 2 });
      return;
    }

    // Book with specific artist
    const bookArtist = target.closest("[data-book-artist]");
    if (bookArtist) {
      openBookingModal({ artistId: bookArtist.dataset.bookArtist, startStep: 1 });
      return;
    }

    // Modal internal interactions
    const modalCatBtn = target.closest("[data-modal-cat]");
    if (modalCatBtn) {
      state.bookingModalCategory = modalCatBtn.dataset.modalCat;
      renderBookingModal();
      return;
    }

    const modalSvcRow = target.closest("[data-modal-toggle-svc]");
    if (modalSvcRow) {
      const id = modalSvcRow.dataset.modalToggleSvc;
      if (state.selectedServiceIds.has(id)) {
        state.selectedServiceIds.delete(id);
      } else {
        state.selectedServiceIds.add(id);
      }
      renderMenuContent();
      updateBagUI();
      renderBookingModal();
      return;
    }

    const artistBtn = target.closest("[data-select-artist]");
    if (artistBtn) {
      state.selectedArtistId = artistBtn.dataset.selectArtist;
      renderBookingModal();
      return;
    }

    const dateBtn = target.closest("[data-select-date]");
    if (dateBtn) {
      state.selectedDateIso = dateBtn.dataset.selectDate;
      renderBookingModal();
      return;
    }

    const timeBtn = target.closest("[data-select-time]");
    if (timeBtn) {
      state.selectedTime = timeBtn.dataset.selectTime;
      renderBookingModal();
      return;
    }

    // Lookbook lightbox trigger
    const lbBtn = target.closest("[data-open-lightbox]");
    if (lbBtn) {
      openLightbox(Number(lbBtn.dataset.openLightbox));
      return;
    }

    // FAQ accordion toggle
    const faqBtn = target.closest("[data-faq-toggle]");
    if (faqBtn) {
      const item = faqBtn.closest(".faq-item");
      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        faqBtn.setAttribute("aria-expanded", "true");
      }
      return;
    }
  });

  // Search filter
  document.getElementById("menuSearchInput")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    if (state.searchQuery.trim().length > 0 && state.activeCategory !== "all") {
      state.activeCategory = "all";
      renderMenuTabs();
    }
    renderMenuContent();
  });

  // Clear treatment bag
  document.getElementById("clearBagBtn")?.addEventListener("click", () => {
    state.selectedServiceIds.clear();
    renderMenuContent();
    updateBagUI();
  });

  // Gift voucher shortcut
  document.getElementById("requestGiftCardBtn")?.addEventListener("click", () => {
    const topic = document.getElementById("inqTopic");
    const msg = document.getElementById("inqMessage");
    if (topic) topic.value = "Gift Voucher Inquiry";
    if (msg && !msg.value.trim()) {
      msg.value = "Hi! I would like to order a MOU Gift Voucher (printed satin envelope / digital).";
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("inqFirstName")?.focus(), 600);
  });

  // Contact Inquiry Form
  document.getElementById("inquiryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const firstName = document.getElementById("inqFirstName").value.trim();
    const phone = document.getElementById("inqPhone").value.trim();
    const message = document.getElementById("inqMessage").value.trim();
    const feedback = document.getElementById("inquiryFeedback");

    if (!firstName || !phone || !message) {
      feedback.textContent = "Please fill in your name, phone number, and message so we can reach right back out.";
      feedback.hidden = false;
      return;
    }

    feedback.innerHTML = `Thank you, <strong>${escapeHtml(firstName)}</strong>! Our salon concierge has received your note and will reach out to <strong>${escapeHtml(phone)}</strong> shortly.`;
    feedback.hidden = false;
    e.target.reset();
  });

  // Newsletter Form
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    const note = document.getElementById("newsletterNote");
    if (!email) return;
    note.textContent = "Welcome to the Atelier List — check your inbox for 15% off your first visit.";
    e.target.reset();
  });

  // Mobile Drawer
  const drawer = document.getElementById("mobileDrawer");
  const mobileOpen = document.getElementById("mobileMenuOpen");
  const mobileClose = document.getElementById("mobileMenuClose");
  const mobileBackdrop = document.getElementById("mobileDrawerBackdrop");

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    mobileOpen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileOpen?.addEventListener("click", () => setDrawer(true));
  mobileClose?.addEventListener("click", () => setDrawer(false));
  mobileBackdrop?.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawer(false));
  });

  // Keyboard Accessibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox.classList.contains("is-open")) closeLightbox();
      else if (bookingModal.classList.contains("is-open")) closeBookingModal();
      else if (drawer.classList.contains("is-open")) setDrawer(false);
    } else if (lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    }
  });

  // Sticky Header Shadow + Scroll Reveal Observer
  const header = document.getElementById("siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 24);
    },
    { passive: true }
  );

  function initReveals() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      items.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 100 && rect.bottom >= -100) {
          el.classList.add("is-visible");
        }
      });
    };

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 100px 0px" }
    );
    items.forEach((el) => io.observe(el));

    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealVisible, 60));
  }

  // Boot
  hydrateBrand();
  renderWorlds();
  renderMenuTabs();
  renderMenuContent();
  renderPackages();
  renderStylists();
  renderLookbook();
  renderTestimonials();
  renderFaqs();
  updateBagUI();
  initReveals();
})();
