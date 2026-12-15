const state = { services: [], selected: null };
const grid = document.querySelector("#service-grid");
const searchInput = document.querySelector("#search");
const slotFilter = document.querySelector("#slot-filter");
const sortSelect = document.querySelector("#sort-by");
const bookingDialog = document.querySelector("#booking-dialog");
const confirmationDialog = document.querySelector("#confirmation-dialog");

function isValidService(item) {
  return item && typeof item.service_id === "string" && item.service_id.trim() !== "" &&
    typeof item.name === "string" && item.name.trim() !== "" &&
    Number.isInteger(item.duration_min) && item.duration_min > 0 &&
    Number.isFinite(item.price) && item.price >= 0 &&
    typeof item.available_slot === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(item.available_slot);
}

function renderServices() {
  const query = searchInput.value.trim().toLowerCase();
  const slot = slotFilter.value;
  let visible = state.services.filter(item =>
    (item.name.toLowerCase().includes(query) || item.service_id.toLowerCase().includes(query)) &&
    (slot === "all" || item.available_slot === slot)
  );
  if (sortSelect.value === "price-low") visible.sort((a,b) => a.price-b.price);
  if (sortSelect.value === "duration-low") visible.sort((a,b) => a.duration_min-b.duration_min);
  document.querySelector("#result-count").textContent = `${visible.length} of ${state.services.length} services`;
  grid.innerHTML = "";
  const emptyState = document.querySelector("#empty-state");
  emptyState.hidden = visible.length !== 0;
  emptyState.textContent = state.services.length === 0
    ? "No services are available right now. Please check the supplied service data."
    : "No services match those filters. Try a different search or time.";
  visible.forEach((service, index) => {
    const card = document.createElement("article");
    card.className = "service-card";
    const symbol = ["✳","✦","◒"][index % 3];
    card.innerHTML = `
      <div class="card-top"><span class="service-symbol" aria-hidden="true">${symbol}</span><span class="service-id">${escapeHTML(service.service_id)}</span></div>
      <h3>${escapeHTML(service.name)}</h3>
      <p class="service-meta">${service.duration_min} min <span aria-hidden="true">·</span> Available at ${escapeHTML(service.available_slot)}</p>
      <div class="card-bottom"><span class="price">${service.price}<small> / demo price</small></span><button class="book-button" type="button" data-service-id="${escapeHTML(service.service_id)}" aria-label="Book ${escapeHTML(service.name)}">Choose service ↗</button></div>`;
    grid.appendChild(card);
  });
  observeReveals(grid.querySelectorAll(".service-card"));
  enableCardTilt(grid.querySelectorAll(".service-card"));
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function openBooking(serviceId) {
  const service = state.services.find(item => item.service_id === serviceId);
  if (!service) return;
  state.selected = service;
  document.querySelector("#selected-service-id").value = service.service_id;
  document.querySelector("#booking-summary").innerHTML = `<strong>${escapeHTML(service.name)}</strong><span>${service.duration_min} min · ${service.price}</span>`;
  const slotSelect = document.querySelector("#booking-slot");
  slotSelect.innerHTML = `<option value="${escapeHTML(service.available_slot)}">${escapeHTML(service.available_slot)}</option>`;
  document.querySelector("#customer-name").value = "";
  bookingDialog.showModal();
  document.querySelector("#customer-name").focus();
}

async function loadServices() {
  try {
    const response = await fetch("data/services.json");
    if (!response.ok) throw new Error(`Data request failed (${response.status})`);
    const incoming = await response.json();
    if (!Array.isArray(incoming)) throw new Error("Service data must be a list.");
    const invalid = incoming.filter(item => !isValidService(item));
    if (invalid.length) throw new Error(`${invalid.length} service record(s) failed validation.`);
    state.services = incoming;
    const slots = [...new Set(incoming.map(item => item.available_slot))].sort();
    slots.forEach(time => {
      const option = document.createElement("option");
      option.value = time; option.textContent = time;
      slotFilter.appendChild(option);
    });
    grid.setAttribute("aria-busy","false");
    renderServices();
  } catch (error) {
    grid.setAttribute("aria-busy","false");
    grid.innerHTML = `<div class="loading-card" role="alert">We couldn’t load the service list. Check that the local server is running and data/services.json is available. (${escapeHTML(error.message)})</div>`;
    document.querySelector("#result-count").textContent = "Services unavailable";
  }
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-service-id]");
  if (button) openBooking(button.dataset.serviceId);
});
searchInput.addEventListener("input", renderServices);
slotFilter.addEventListener("change", renderServices);
sortSelect.addEventListener("change", renderServices);
document.querySelector(".dialog-close").addEventListener("click", () => bookingDialog.close());
document.querySelector("#booking-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.querySelector("#customer-name").value.trim();
  if (name.length < 2 || !state.selected) return;
  const slot = document.querySelector("#booking-slot").value;
  bookingDialog.close();
  document.querySelector("#confirmation-copy").textContent =
    `${name}, your demo selection for ${state.selected.name} at ${slot} is confirmed on screen. No real appointment has been created.`;
  confirmationDialog.showModal();
});
document.querySelector("#done-button").addEventListener("click", () => confirmationDialog.close());
// ---------------------------------------------------------------------------
// Progressive motion enhancement: all content remains available without JS,
// and reduced-motion preferences disable non-essential movement.
// ---------------------------------------------------------------------------
document.documentElement.classList.add("js-motion");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let revealObserver = null;

function observeReveals(elements = document.querySelectorAll(".reveal")) {
  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
  }
  elements.forEach((element, index) => {
    if (!element.classList.contains("reveal")) element.classList.add("reveal");
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 65}ms`;
    revealObserver.observe(element);
  });
}

function enableCardTilt(cards) {
  if (prefersReducedMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  cards.forEach(card => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "true";
    let frame = 0;
    const onMove = event => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.style.transform = `perspective(850px) rotateX(${(0.5-y)*3.2}deg) rotateY(${(x-0.5)*3.2}deg) translateY(-3px)`;
      });
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      card.style.transform = "";
    };
    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", reset, { passive: true });
    card.addEventListener("blur", reset, true);
  });
}

function initialiseMotion() {
  const revealTargets = document.querySelectorAll(
    ".trust-strip, .section-heading, .toolbar, .how-section > div:first-child, .steps article, footer"
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (index % 3 === 1) element.dataset.reveal = "soft";
    if (element.classList.contains("how-section")) element.dataset.reveal = "right";
  });
  observeReveals(revealTargets);

  const header = document.querySelector(".site-header");
  let scrollFrame = 0;
  const updateHeader = () => {
    cancelAnimationFrame(scrollFrame);
    scrollFrame = requestAnimationFrame(() => header.classList.toggle("is-scrolled", window.scrollY > 12));
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // Small pointer-led parallax on the existing hero artwork only.
  const heroArt = document.querySelector(".hero-art");
  if (!prefersReducedMotion.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let parallaxFrame = 0;
    const moveArt = event => {
      const rect = heroArt.getBoundingClientRect();
      const dx = (event.clientX - rect.left) / rect.width - .5;
      const dy = (event.clientY - rect.top) / rect.height - .5;
      cancelAnimationFrame(parallaxFrame);
      parallaxFrame = requestAnimationFrame(() => {
        heroArt.style.setProperty("--pointer-x", `${dx * 7}px`);
        heroArt.style.setProperty("--pointer-y", `${dy * 7}px`);
        heroArt.querySelector(".art-card").style.translate = `${dx * 4}px ${dy * 4}px`;
      });
    };
    const resetArt = () => {
      cancelAnimationFrame(parallaxFrame);
      heroArt.style.removeProperty("--pointer-x");
      heroArt.style.removeProperty("--pointer-y");
      heroArt.querySelector(".art-card").style.translate = "";
    };
    heroArt.addEventListener("pointermove", moveArt, { passive: true });
    heroArt.addEventListener("pointerleave", resetArt, { passive: true });
  }

  // Magnetic micro-interaction stays restrained and only affects the hero CTA.
  const magnetic = document.querySelector(".hero-copy .primary-button");
  if (!prefersReducedMotion.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    magnetic.addEventListener("pointermove", event => {
      const rect = magnetic.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      magnetic.style.translate = `${x * .055}px ${y * .10}px`;
    }, { passive: true });
    magnetic.addEventListener("pointerleave", () => { magnetic.style.translate = ""; }, { passive: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseMotion, { once: true });
} else {
  initialiseMotion();
}

prefersReducedMotion.addEventListener?.("change", event => {
  if (event.matches) {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("is-visible"));
    document.querySelectorAll(".service-card").forEach(card => card.style.transform = "");
  }
});

window.addEventListener("pagehide", () => {
  if (revealObserver) revealObserver.disconnect();
}, { once: true });

loadServices();
