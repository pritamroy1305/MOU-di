/**
 * Soundariya Ladies Beauty Parlour — Bolpur, Santiniketan
 * Mobile-First Interactive UI:
 * Services Showcase (No Prices), Real Google Maps Salon Tour,
 * Curated Packages (No Prices), Moumita Kundu Founder Showcase,
 * Modern Instagram Carousel, 1-Step WhatsApp Visit Sheet & Rich Lightbox.
 */
(function () {
  "use strict";

  const DATA = window.SALON_DATA;
  if (!DATA) return;

  const CLOSED_DAY = typeof DATA.brand.closedDayIndex === "number" ? DATA.brand.closedDayIndex : 3;

  const TIME_WINDOWS = [
    "Morning (10:30 AM – 1:30 PM)",
    "Afternoon (1:30 PM – 5:00 PM)",
    "Evening (5:00 PM – 9:00 PM)"
  ];

  // Application State
  const state = {
    enquiryTopic: "Salon Appointment",
    selectedDateIso: "",
    selectedWindow: TIME_WINDOWS[0],
    guestName: "",
    guestPhone: "",
    guestNotes: "",
    salonIndex: 0,
    igFilter: "all",
    igIndex: 0,
    igAutoplay: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    igTimer: null,
    igScrollDebounce: null,
    lightboxMode: "instagram",
    lightboxItems: [],
    lightboxIndex: 0
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getUpcomingDates(count) {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const out = [];
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);

    while (out.length < count) {
      if (cursor.getDay() !== CLOSED_DAY) {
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

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${DATA.brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  // =========================================================================
  // 1. Hydrate Brand Details, Location, Hours & Links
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
    set("contactLandmark", b.landmark);
    set("contactPhone", b.phoneDisplay);
    set("footerYear", String(new Date().getFullYear()));

    const addrEl = document.getElementById("contactAddress");
    if (addrEl) {
      addrEl.innerHTML = `${escapeHtml(b.addressLine1)}<br>${escapeHtml(b.addressLine2)}`;
    }

    const socialNote = document.getElementById("contactSocialNote");
    if (socialNote) {
      socialNote.innerHTML = `Instagram: <a href="${escapeHtml(b.instagramUrl)}" target="_blank" rel="noopener" class="inline-link">${escapeHtml(b.instagramHandle)}</a> · MUA: <a href="${escapeHtml(b.muaUrl)}" target="_blank" rel="noopener" class="inline-link">${escapeHtml(b.muaHandle)}</a>`;
    }

    const hoursEl = document.getElementById("contactHours");
    if (hoursEl) {
      hoursEl.innerHTML = b.hours
        .map(
          (row) => `
          <div class="hours-row ${/closed|off/i.test(row.time) ? "hours-row--closed" : ""}">
            <span>${escapeHtml(row.days)}</span>
            <span>${escapeHtml(row.time)}</span>
          </div>`
        )
        .join("");
    }

    const waHref = buildWhatsAppUrl(`Hello ${b.fullName}, I would like to enquire about an appointment.`);
    const waBtn = document.getElementById("contactWhatsAppBtn");
    const dirBtn = document.getElementById("contactDirectionsBtn");
    const waFooter = document.getElementById("footerWhatsAppIcon");
    const phoneFooter = document.getElementById("footerPhoneIcon");
    const igFooter = document.getElementById("footerInstagramIcon");
    const fbFooter = document.getElementById("footerFacebookIcon");
    const mapFrame = document.getElementById("googleMapsEmbed");

    const contactPhoneEl = document.getElementById("contactPhone");
    if (contactPhoneEl && contactPhoneEl.tagName === "A") {
      contactPhoneEl.href = `tel:${b.phoneHref}`;
    }

    if (waBtn) waBtn.href = waHref;
    if (dirBtn) dirBtn.href = b.googleMapsUrl;
    if (waFooter) waFooter.href = waHref;
    if (phoneFooter) phoneFooter.href = `tel:${b.phoneHref}`;
    if (igFooter) igFooter.href = b.instagramUrl;
    if (fbFooter) fbFooter.href = b.facebookUrl;
    if (mapFrame && b.googleMapsEmbedUrl && mapFrame.getAttribute("src") !== b.googleMapsEmbedUrl) {
      mapFrame.src = b.googleMapsEmbedUrl;
    }
  }

  // =========================================================================
  // 2. Render Services Showcase (Zero Prices)
  // =========================================================================
  function renderWorlds() {
    const grid = document.getElementById("worldsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.categories
      .map(
        (cat) => `
        <article class="world-card reveal">
          <div class="world-card__media">
            <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.name)}" loading="lazy" />
          </div>
          <div class="world-card__body">
            ${cat.eyebrow ? `<span class="world-card__eyebrow">${escapeHtml(cat.eyebrow)}</span>` : ""}
            <h3 class="world-card__title">${escapeHtml(cat.name)}</h3>
            <p class="world-card__blurb">${escapeHtml(cat.blurb)}</p>
            ${
              cat.highlights?.length
                ? `<div class="world-card__chips">
                    ${cat.highlights.map((h) => `<span>${escapeHtml(h)}</span>`).join("")}
                  </div>`
                : ""
            }
            <button type="button" class="world-card__link" data-open-enquiry="${escapeHtml(cat.name)}">
              Enquire on WhatsApp <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>`
      )
      .join("");
  }

  // =========================================================================
  // 3. Interactive Real Google Maps Salon Showcase (#story)
  // =========================================================================
  function renderSalonShowcase(updateOnly = false) {
    const spaces = DATA.salonSpaces || [];
    const thumbsEl = document.getElementById("salonThumbs");
    const stageImg = document.getElementById("salonStageImg");
    const stageTag = document.getElementById("salonStageTag");
    const stageTitle = document.getElementById("salonStageTitle");
    if (!spaces.length || !thumbsEl || !stageImg) return;

    const current = spaces[state.salonIndex] || spaces[0];
    stageImg.src = current.src;
    stageImg.alt = current.title;
    if (stageTag) stageTag.textContent = current.category;
    if (stageTitle) stageTitle.textContent = current.title;

    if (updateOnly && thumbsEl.children.length === spaces.length) {
      thumbsEl.querySelectorAll("[data-salon-thumb]").forEach((btn) => {
        const active = Number(btn.dataset.salonThumb) === state.salonIndex;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      return;
    }

    thumbsEl.innerHTML = spaces
      .map(
        (sp, idx) => `
        <button
          type="button"
          class="salon-thumb ${idx === state.salonIndex ? "is-active" : ""}"
          data-salon-thumb="${idx}"
          role="tab"
          aria-selected="${idx === state.salonIndex}"
          aria-label="View ${escapeHtml(sp.title)}"
        >
          <img src="${escapeHtml(sp.src)}" alt="${escapeHtml(sp.category)}" loading="lazy" />
          <span>${escapeHtml(sp.category)}</span>
        </button>`
      )
      .join("");
  }

  // =========================================================================
  // 4. Render Curated Packages (Zero Prices)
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
          ${pkg.subtitle ? `<p class="package-card__subtitle">${escapeHtml(pkg.subtitle)}</p>` : ""}
          <ul class="package-card__list">
            ${pkg.includes.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
          </ul>
          <button
            type="button"
            class="btn ${idx === 0 ? "btn--primary" : "btn--outline"}"
            data-open-enquiry="${escapeHtml(pkg.name)}"
          >
            Enquire About Package
          </button>
        </article>`
      )
      .join("");
  }

  // =========================================================================
  // 5. Render Solo Founder Showcase (ONLY Moumita Kundu)
  // =========================================================================
  function renderFounder() {
    const container = document.getElementById("founderShowcase");
    const founder = DATA.stylists?.[0];
    if (!container || !founder) return;

    const waHref = buildWhatsAppUrl(
      `Hello Moumita, I would like to enquire about an appointment at ${DATA.brand.fullName}.`
    );

    container.innerHTML = `
      <div class="founder-card">
        <div class="founder-card__media">
          <img src="${escapeHtml(founder.image)}" alt="${escapeHtml(founder.name)} — ${escapeHtml(founder.role)}" loading="lazy" />
          <span class="founder-card__badge">${escapeHtml(founder.experience)}</span>
        </div>
        <div class="founder-card__content">
          <div class="founder-card__studio">${escapeHtml(founder.studio)}</div>
          <h3 class="founder-card__name">${escapeHtml(founder.name)}</h3>
          <div class="founder-card__role">${escapeHtml(founder.role)}</div>
          <p class="founder-card__bio">${escapeHtml(founder.bio)}</p>
          <blockquote class="founder-card__quote">“${escapeHtml(founder.quote)}”</blockquote>
          <div class="founder-card__chips">
            ${founder.highlights.map((h) => `<span class="founder-chip">${escapeHtml(h)}</span>`).join("")}
          </div>
          <div class="founder-card__actions">
            <button type="button" class="btn btn--primary" data-open-enquiry="Appointment with Moumita Kundu">
              Book with Moumita →
            </button>
            <a href="${waHref}" target="_blank" rel="noopener" class="btn btn--outline">
              WhatsApp ${escapeHtml(DATA.brand.phoneRaw)}
            </a>
          </div>
        </div>
      </div>`;
  }

  // =========================================================================
  // 6. Modern Latest Instagram Posts Carousel (@soundariya_2023)
  // =========================================================================
  function getFilteredIgPosts() {
    const posts = DATA.instagramPosts || [];
    if (state.igFilter === "all") return posts;
    return posts.filter((p) => p.category === state.igFilter);
  }

  function renderIgProfileBar() {
    const bar = document.getElementById("igProfileBar");
    const prof = DATA.instagramProfile;
    if (!bar || !prof) return;

    const allCount = (DATA.instagramPosts || []).length;
    const bridalCount = (DATA.instagramPosts || []).filter((p) => p.category === "bridal").length;
    const hairCount = (DATA.instagramPosts || []).filter((p) => p.category === "hair").length;
    const spaCount = (DATA.instagramPosts || []).filter((p) => p.category === "spa").length;

    const filters = [
      { id: "all", label: `All (${allCount})` },
      { id: "bridal", label: `Bridal & Makeup (${bridalCount})` },
      { id: "hair", label: `Hair (${hairCount})` },
      { id: "spa", label: `Foot Spa (${spaCount})` }
    ];

    bar.innerHTML = `
      <div class="ig-profile-top">
        <div class="ig-profile-identity">
          <a href="${escapeHtml(prof.url)}" target="_blank" rel="noopener" class="ig-avatar-ring" aria-label="Visit ${escapeHtml(prof.handle)} on Instagram">
            <img src="${escapeHtml(prof.avatar)}" alt="${escapeHtml(prof.name)}" loading="lazy" />
          </a>
          <div class="ig-profile-text">
            <div class="ig-profile-handle-row">
              <a href="${escapeHtml(prof.url)}" target="_blank" rel="noopener" class="ig-handle">${escapeHtml(prof.handle)}</a>
              <span class="ig-verified-pill">Beauty Salon</span>
            </div>
            <div class="ig-profile-sub">${escapeHtml(prof.name)} · ${escapeHtml(prof.postsCount)} Posts · ${escapeHtml(prof.location)}</div>
          </div>
        </div>
        <a href="${escapeHtml(prof.url)}" target="_blank" rel="noopener" class="btn btn--instagram btn--sm ig-follow-btn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
          Follow
        </a>
      </div>
      <div class="ig-filter-pills" role="tablist" aria-label="Filter Instagram posts">
        ${filters
          .map(
            (f) => `
            <button
              type="button"
              class="ig-filter-pill ${state.igFilter === f.id ? "is-active" : ""}"
              data-ig-filter="${escapeHtml(f.id)}"
              role="tab"
              aria-selected="${state.igFilter === f.id}"
            >${escapeHtml(f.label)}</button>`
          )
          .join("")}
      </div>`;
  }

  function mediaBadgeHtml(type) {
    if (type === "reel") {
      return `<span class="ig-media-badge ig-media-badge--reel"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg> Reel</span>`;
    }
    if (type === "carousel") {
      return `<span class="ig-media-badge"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="4" y="4" width="13" height="13" rx="2"></rect><path d="M9 20h9a2 2 0 0 0 2-2V9"></path></svg> Album</span>`;
    }
    return `<span class="ig-media-badge">✦ Photo</span>`;
  }

  function renderInstagramCarousel() {
    const track = document.getElementById("igCarouselTrack");
    const dotsEl = document.getElementById("igDots");
    if (!track) return;

    const posts = getFilteredIgPosts();
    if (state.igIndex >= posts.length) state.igIndex = 0;

    track.innerHTML = posts
      .map(
        (post, idx) => `
        <article class="ig-card" data-ig-slide="${idx}">
          <div class="ig-card__media" data-open-ig-lightbox="${idx}" role="button" tabindex="0" aria-label="Preview ${escapeHtml(post.title)}">
            <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" loading="lazy" />
            <div class="ig-card__badges">
              ${mediaBadgeHtml(post.mediaType)}
              <span class="ig-cat-badge">${escapeHtml(post.categoryLabel)}</span>
            </div>
            <div class="ig-card__hover-cta">
              <span>View Post</span>
            </div>
          </div>
          <div class="ig-card__body">
            <div class="ig-card__meta">
              <span class="ig-card__handle">${escapeHtml(DATA.instagramProfile.handle)}</span>
              <span class="ig-card__date">${escapeHtml(post.date)}</span>
            </div>
            <h3 class="ig-card__title">${escapeHtml(post.title)}</h3>
            <p class="ig-card__caption">${escapeHtml(post.caption)}</p>
            <div class="ig-card__tags">
              ${post.tags.slice(0, 3).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="ig-card__footer">
              <button type="button" class="ig-card__book" data-open-enquiry="${escapeHtml(post.title)}">
                Enquire This Look →
              </button>
              <a href="${escapeHtml(post.permalink)}" target="_blank" rel="noopener" class="ig-card__ext" aria-label="Open ${escapeHtml(post.title)} on Instagram" title="View on Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
        </article>`
      )
      .join("");

    if (dotsEl) {
      dotsEl.innerHTML = posts
        .map(
          (_, idx) => `
          <button
            type="button"
            class="ig-dot ${idx === state.igIndex ? "is-active" : ""}"
            data-ig-dot="${idx}"
            role="tab"
            aria-selected="${idx === state.igIndex}"
            aria-label="Go to slide ${idx + 1}"
          ></button>`
        )
        .join("");
    }

    updateIgControls();
  }

  function updateIgControls() {
    const posts = getFilteredIgPosts();
    const total = posts.length || 1;
    const active = Math.min(Math.max(state.igIndex, 0), total - 1);
    const counterEl = document.getElementById("igCounter");
    if (counterEl) {
      counterEl.textContent = `${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    document.querySelectorAll("[data-ig-dot]").forEach((dot) => {
      const idx = Number(dot.dataset.igDot);
      dot.classList.toggle("is-active", idx === active);
      dot.setAttribute("aria-selected", String(idx === active));
    });

    const autoBtn = document.getElementById("igAutoplayBtn");
    const autoIcon = document.getElementById("igAutoplayIcon");
    const autoLabel = document.getElementById("igAutoplayLabel");
    if (autoBtn && autoIcon && autoLabel) {
      autoBtn.setAttribute("aria-pressed", String(state.igAutoplay));
      autoBtn.classList.toggle("is-paused", !state.igAutoplay);
      autoIcon.textContent = state.igAutoplay ? "❚❚" : "▶";
      autoLabel.textContent = state.igAutoplay ? "Auto" : "Paused";
    }
  }

  function getMaxIgScrollIndex() {
    const viewport = document.getElementById("igCarouselViewport");
    const track = document.getElementById("igCarouselTrack");
    const posts = getFilteredIgPosts();
    if (!viewport || !track || !posts.length) return 0;

    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    if (maxScroll <= 4) return 0;

    const cards = Array.from(track.querySelectorAll("[data-ig-slide]"));
    let lastReachable = 0;
    for (let i = 0; i < cards.length; i++) {
      if (cards[i].offsetLeft <= maxScroll + 8) {
        lastReachable = i;
      }
    }
    return lastReachable;
  }

  function scrollToIgSlide(index, smooth = true) {
    const viewport = document.getElementById("igCarouselViewport");
    const track = document.getElementById("igCarouselTrack");
    const posts = getFilteredIgPosts();
    if (!viewport || !track || !posts.length) return;

    clearTimeout(state.igScrollDebounce);

    const maxReachable = getMaxIgScrollIndex();
    const span = maxReachable + 1;
    const nextIdx = span > 0 ? ((index % span) + span) % span : 0;
    state.igIndex = nextIdx;

    const card = track.querySelector(`[data-ig-slide="${nextIdx}"]`);
    if (card) {
      viewport.scrollTo({
        left: nextIdx === 0 ? 0 : card.offsetLeft,
        behavior: smooth ? "smooth" : "auto"
      });
    }
    updateIgControls();
  }

  function stopIgAutoplay() {
    if (state.igTimer) {
      clearInterval(state.igTimer);
      state.igTimer = null;
    }
  }

  function startIgAutoplay() {
    stopIgAutoplay();
    if (!state.igAutoplay) return;
    state.igTimer = setInterval(() => {
      if (getMaxIgScrollIndex() <= 0) return;
      scrollToIgSlide(state.igIndex + 1, true);
    }, 4500);
  }

  function initInstagramCarouselEvents() {
    const viewport = document.getElementById("igCarouselViewport");
    const prevBtn = document.getElementById("igPrevBtn");
    const nextBtn = document.getElementById("igNextBtn");
    const miniPrev = document.getElementById("igMiniPrev");
    const miniNext = document.getElementById("igMiniNext");
    const autoBtn = document.getElementById("igAutoplayBtn");
    const shell = document.querySelector(".ig-carousel-shell");

    const goPrev = () => {
      scrollToIgSlide(state.igIndex - 1, true);
      startIgAutoplay();
    };
    const goNext = () => {
      scrollToIgSlide(state.igIndex + 1, true);
      startIgAutoplay();
    };

    prevBtn?.addEventListener("click", goPrev);
    nextBtn?.addEventListener("click", goNext);
    miniPrev?.addEventListener("click", goPrev);
    miniNext?.addEventListener("click", goNext);

    autoBtn?.addEventListener("click", () => {
      state.igAutoplay = !state.igAutoplay;
      updateIgControls();
      if (state.igAutoplay) startIgAutoplay();
      else stopIgAutoplay();
    });

    shell?.addEventListener("mouseenter", stopIgAutoplay);
    shell?.addEventListener("mouseleave", startIgAutoplay);
    shell?.addEventListener("focusin", stopIgAutoplay);
    shell?.addEventListener("focusout", startIgAutoplay);

    viewport?.addEventListener(
      "scroll",
      () => {
        clearTimeout(state.igScrollDebounce);
        state.igScrollDebounce = setTimeout(() => {
          const cards = Array.from(viewport.querySelectorAll("[data-ig-slide]"));
          if (!cards.length) return;
          const scrollLeft = viewport.scrollLeft;
          const maxReachable = getMaxIgScrollIndex();
          let closestIdx = 0;
          let minDist = Infinity;
          cards.forEach((c, idx) => {
            if (idx > maxReachable) return;
            const dist = Math.abs(c.offsetLeft - scrollLeft);
            if (dist < minDist) {
              minDist = dist;
              closestIdx = idx;
            }
          });
          if (closestIdx !== state.igIndex) {
            state.igIndex = closestIdx;
            updateIgControls();
          }
        }, 100);
      },
      { passive: true }
    );

    startIgAutoplay();
  }

  // =========================================================================
  // 7. Testimonials & FAQs
  // =========================================================================
  function renderTestimonials() {
    const grid = document.getElementById("testimonialsGrid");
    if (!grid) return;

    grid.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <article class="testimonial-card reveal">
          <div>
            <div class="testimonial-card__stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}</div>
            <p class="testimonial-card__quote" style="margin-top: 14px;">“${escapeHtml(t.quote)}”</p>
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
  // 8. Simple 1-Step WhatsApp Visit & Consultation Sheet (NO prices / NO cart)
  // =========================================================================
  const consultModal = document.getElementById("consultModal");
  const consultBody = document.getElementById("consultModalBody");

  function openConsultModal(topic) {
    state.enquiryTopic = topic || "Salon Appointment";
    renderConsultModal();
    consultModal.classList.add("is-open");
    consultModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    stopIgAutoplay();
  }

  function closeConsultModal() {
    if (consultModal.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    consultModal.classList.remove("is-open");
    consultModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    startIgAutoplay();
  }

  function renderConsultModal() {
    const founder = DATA.stylists[0];

    consultBody.innerHTML = `
      <div class="booking-stylist-banner">
        <img src="${escapeHtml(founder.avatarImage || founder.image)}" alt="${escapeHtml(founder.name)}" />
        <div class="booking-stylist-info">
          <strong>${escapeHtml(founder.name)}</strong>
          <span>${escapeHtml(founder.role)} · Bolpur</span>
        </div>
        <a href="tel:${escapeHtml(DATA.brand.phoneHref)}" class="booking-stylist-check">${escapeHtml(DATA.brand.phoneRaw)}</a>
      </div>

      <form id="consultForm" class="consult-form" novalidate>
        <div class="form-field">
          <label for="csTopic">What Are You Enquiring About?</label>
          <input type="text" id="csTopic" value="${escapeHtml(state.enquiryTopic)}" placeholder="e.g. Bengali Bridal, Haircut, Crystal Foot Spa..." />
        </div>

        <div class="booking-section-label">Preferred Date (${escapeHtml(DATA.brand.closedDayName)} Off)</div>
        <div class="date-strip">
          ${UPCOMING_DATES.map(
            (d) => `
            <button
              type="button"
              class="date-pill ${state.selectedDateIso === d.iso ? "is-selected" : ""}"
              data-select-date="${escapeHtml(d.iso)}"
            >
              <span class="date-pill__day">${escapeHtml(d.dayName)}</span>
              <span class="date-pill__num">${d.dayNum}</span>
              <span class="date-pill__day">${escapeHtml(d.month)}</span>
            </button>`
          ).join("")}
        </div>

        <div class="booking-section-label">Preferred Time</div>
        <div class="window-grid">
          ${TIME_WINDOWS.map(
            (w) => `
            <button
              type="button"
              class="time-pill ${state.selectedWindow === w ? "is-selected" : ""}"
              data-select-window="${escapeHtml(w)}"
            >${escapeHtml(w)}</button>`
          ).join("")}
        </div>

        <div class="form-grid" style="margin-top: 16px;">
          <div class="form-field">
            <label for="csName">Your Name *</label>
            <input type="text" id="csName" autocomplete="name" required placeholder="e.g. Anwesha" value="${escapeHtml(state.guestName)}" />
          </div>
          <div class="form-field">
            <label for="csPhone">Phone / WhatsApp *</label>
            <input type="tel" id="csPhone" autocomplete="tel" required placeholder="e.g. 98765 43210" value="${escapeHtml(state.guestPhone)}" />
          </div>
          <div class="form-field form-field--full">
            <label for="csNotes">Any Note or Event Date (Optional)</label>
            <textarea id="csNotes" style="min-height: 76px;" placeholder="Share your wedding date, occasion, or look preference...">${escapeHtml(state.guestNotes)}</textarea>
          </div>
        </div>

        <p id="consultValidationErr" class="booking-validation-err" hidden></p>

        <div class="consult-actions">
          <button type="submit" class="btn btn--primary">Send on WhatsApp</button>
          <a href="tel:${escapeHtml(DATA.brand.phoneHref)}" class="btn btn--outline">Call ${escapeHtml(DATA.brand.phoneRaw)}</a>
        </div>
        <div class="form-feedback" id="consultFeedback" hidden role="status"></div>
      </form>`;

    const form = document.getElementById("consultForm");
    form?.addEventListener("input", () => {
      const fbEl = document.getElementById("consultFeedback");
      const errEl = document.getElementById("consultValidationErr");
      if (fbEl) fbEl.hidden = true;
      if (errEl) errEl.hidden = true;
    });
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const topicEl = document.getElementById("csTopic");
      const nameEl = document.getElementById("csName");
      const phoneEl = document.getElementById("csPhone");
      const notesEl = document.getElementById("csNotes");
      const errEl = document.getElementById("consultValidationErr");
      const fbEl = document.getElementById("consultFeedback");

      state.enquiryTopic = topicEl?.value.trim() || "Salon Appointment";
      state.guestName = nameEl?.value.trim() || "";
      state.guestPhone = phoneEl?.value.trim() || "";
      state.guestNotes = notesEl?.value.trim() || "";

      if (!state.guestName || !state.guestPhone) {
        if (fbEl) fbEl.hidden = true;
        if (errEl) {
          errEl.textContent = "Please enter your name and phone number so Moumita can confirm your visit.";
          errEl.hidden = false;
        }
        return;
      }
      if (errEl) errEl.hidden = true;

      const selectedDateObj = UPCOMING_DATES.find((d) => d.iso === state.selectedDateIso) || UPCOMING_DATES[0];
      const msg = [
        `Hello ${DATA.brand.fullName}!`,
        `Name: ${state.guestName}`,
        `Phone: ${state.guestPhone}`,
        `Enquiry: ${state.enquiryTopic}`,
        `Preferred Date: ${selectedDateObj.label}`,
        `Preferred Time: ${state.selectedWindow}`,
        state.guestNotes ? `Note: ${state.guestNotes}` : ""
      ]
        .filter(Boolean)
        .join("\n");

      const waUrl = buildWhatsAppUrl(msg);
      if (fbEl) {
        fbEl.innerHTML = `Your message for Moumita is ready — <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="inline-link"><strong>tap here to open WhatsApp (${escapeHtml(DATA.brand.phoneRaw)}) ↗</strong></a>`;
        fbEl.hidden = false;
        fbEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      window.open(waUrl, "_blank", "noopener");
    });
  }

  // =========================================================================
  // 9. Unified Rich Lightbox (Instagram Posts + Real Google Salon Photos)
  // =========================================================================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxDate = document.getElementById("lightboxDate");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxActions = document.getElementById("lightboxActions");

  function openLightbox(mode, index) {
    state.lightboxMode = mode;
    state.lightboxItems = mode === "salon" ? DATA.salonSpaces : getFilteredIgPosts();
    if (!state.lightboxItems.length) return;

    const len = state.lightboxItems.length;
    state.lightboxIndex = ((index % len) + len) % len;
    const item = state.lightboxItems[state.lightboxIndex];

    if (mode === "salon") {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.title;
      lightboxCat.textContent = `Google Salon Photo · ${item.category}`;
      lightboxDate.textContent = "Under Uttarayan Apartments";
      lightboxTitle.textContent = item.title;
      lightboxDesc.textContent = item.caption || "";
      lightboxActions.innerHTML = `
        <a href="${escapeHtml(DATA.brand.googleMapsUrl)}" target="_blank" rel="noopener" class="btn btn--outline-light btn--sm">View on Google Maps ↗</a>
        <button type="button" class="btn btn--primary btn--sm" data-lightbox-enquire="Salon Visit">Book Visit</button>`;
    } else {
      lightboxImg.src = item.image;
      lightboxImg.alt = item.title;
      const typeLabel =
        item.mediaType === "reel"
          ? "Instagram Reel"
          : item.mediaType === "carousel"
            ? "Instagram Album"
            : "Instagram Photo";
      lightboxCat.textContent = `${typeLabel} · ${item.categoryLabel}`;
      lightboxDate.textContent = item.date || "";
      lightboxTitle.textContent = item.title;
      lightboxDesc.textContent = item.caption || "";
      lightboxActions.innerHTML = `
        <a href="${escapeHtml(item.permalink)}" target="_blank" rel="noopener" class="btn btn--instagram btn--sm">Open on Instagram ↗</a>
        <button type="button" class="btn btn--primary btn--sm" data-lightbox-enquire="${escapeHtml(item.title)}">Enquire This Look</button>`;
    }

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    stopIgAutoplay();
  }

  function closeLightbox() {
    if (lightbox.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    startIgAutoplay();
  }

  document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev")?.addEventListener("click", () => openLightbox(state.lightboxMode, state.lightboxIndex - 1));
  document.getElementById("lightboxNext")?.addEventListener("click", () => openLightbox(state.lightboxMode, state.lightboxIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // =========================================================================
  // 10. Global Delegated Clicks & Form Handlers
  // =========================================================================
  document.addEventListener("click", (e) => {
    const target = e.target;

    // Enquire from Lightbox
    const lbEnquire = target.closest("[data-lightbox-enquire]");
    if (lbEnquire) {
      const topic = lbEnquire.dataset.lightboxEnquire;
      closeLightbox();
      openConsultModal(topic);
      return;
    }

    // Open 1-step WhatsApp enquiry sheet
    const enqBtn = target.closest("[data-open-enquiry]");
    if (enqBtn) {
      openConsultModal(enqBtn.dataset.openEnquiry);
      return;
    }

    // Close modal
    if (target.closest("[data-close-modal]")) {
      closeConsultModal();
      return;
    }

    // Consultation sheet date/time pill selection
    const dateBtn = target.closest("[data-select-date]");
    if (dateBtn) {
      state.selectedDateIso = dateBtn.dataset.selectDate;
      document.querySelectorAll("[data-select-date]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.selectDate === state.selectedDateIso);
      });
      const fb = document.getElementById("consultFeedback");
      if (fb) fb.hidden = true;
      return;
    }

    const winBtn = target.closest("[data-select-window]");
    if (winBtn) {
      state.selectedWindow = winBtn.dataset.selectWindow;
      document.querySelectorAll("[data-select-window]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.selectWindow === state.selectedWindow);
      });
      const fb = document.getElementById("consultFeedback");
      if (fb) fb.hidden = true;
      return;
    }

    // Salon Space Thumbnail Switch (update in-place to preserve horizontal scroll on mobile)
    const salonThumb = target.closest("[data-salon-thumb]");
    if (salonThumb) {
      state.salonIndex = Number(salonThumb.dataset.salonThumb);
      renderSalonShowcase(true);
      return;
    }

    // Enlarge Salon Stage Photo
    if (target.closest("#salonStageBtn")) {
      openLightbox("salon", state.salonIndex);
      return;
    }

    // Instagram Filter Pill (update active state in-place to preserve filter strip scroll)
    const igFilterBtn = target.closest("[data-ig-filter]");
    if (igFilterBtn) {
      state.igFilter = igFilterBtn.dataset.igFilter;
      state.igIndex = 0;
      clearTimeout(state.igScrollDebounce);
      document.querySelectorAll("[data-ig-filter]").forEach((btn) => {
        const active = btn.dataset.igFilter === state.igFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderInstagramCarousel();
      scrollToIgSlide(0, false);
      startIgAutoplay();
      return;
    }

    // Instagram Dot Click
    const igDot = target.closest("[data-ig-dot]");
    if (igDot) {
      scrollToIgSlide(Number(igDot.dataset.igDot), true);
      startIgAutoplay();
      return;
    }

    // Open Instagram Post Lightbox
    const igLightboxTrigger = target.closest("[data-open-ig-lightbox]");
    if (igLightboxTrigger) {
      openLightbox("instagram", Number(igLightboxTrigger.dataset.openIgLightbox));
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

  // Keyboard Accessibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const trigger = document.activeElement?.closest("[data-open-ig-lightbox]");
      if (trigger) {
        e.preventDefault();
        openLightbox("instagram", Number(trigger.dataset.openIgLightbox));
        return;
      }
    }

    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) closeLightbox();
      else if (consultModal?.classList.contains("is-open")) closeConsultModal();
      else if (drawer?.classList.contains("is-open")) setDrawer(false);
    } else if (lightbox?.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") openLightbox(state.lightboxMode, state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxMode, state.lightboxIndex + 1);
    }
  });

  // Contact Inquiry Form (WhatsApp handoff to 7908444383)
  document.getElementById("inquiryForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const firstName = document.getElementById("inqFirstName").value.trim();
    const phone = document.getElementById("inqPhone").value.trim();
    const message = document.getElementById("inqMessage").value.trim();
    const feedback = document.getElementById("inquiryFeedback");

    if (!firstName || !phone || !message) {
      feedback.classList.add("form-feedback--error");
      feedback.textContent = "Please fill in your name, phone number, and message so Moumita can reply promptly.";
      feedback.hidden = false;
      return;
    }

    const waMsg = `Hello ${DATA.brand.fullName}!\nName: ${firstName}\nPhone: ${phone}\nInquiry: ${message}`;
    const waUrl = buildWhatsAppUrl(waMsg);

    feedback.classList.remove("form-feedback--error");
    feedback.innerHTML = `Thank you, <strong>${escapeHtml(firstName)}</strong>! Your message is ready — <a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener" class="inline-link"><strong>tap here to open WhatsApp (${escapeHtml(DATA.brand.phoneRaw)}) ↗</strong></a>`;
    feedback.hidden = false;
    window.open(waUrl, "_blank", "noopener");
  });

  // Mobile Drawer
  const drawer = document.getElementById("mobileDrawer");
  const mobileOpen = document.getElementById("mobileMenuOpen");
  const mobileClose = document.getElementById("mobileMenuClose");
  const mobileBackdrop = document.getElementById("mobileDrawerBackdrop");

  function setDrawer(open) {
    if (!open && drawer.contains(document.activeElement)) {
      document.activeElement.blur();
    }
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

  // Sticky Header Shadow + Scroll Reveal Observer
  const header = document.getElementById("siteHeader");
  window.addEventListener(
    "scroll",
    () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 20);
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
        if (rect.top <= vh + 120 && rect.bottom >= -120) {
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
  renderSalonShowcase();
  renderPackages();
  renderFounder();
  renderIgProfileBar();
  renderInstagramCarousel();
  initInstagramCarouselEvents();
  renderTestimonials();
  renderFaqs();
  initReveals();
})();
