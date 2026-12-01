/* ==========================================================
   Webzoya — site settings + small interactions
   EDIT THESE before going live.
   ========================================================== */
const WEBZOYA = {
  // WhatsApp number with country code, digits only (e.g. 919876543210)
  whatsapp: "918330882871",
  // Default WhatsApp greeting
  waText: "Hi Webzoya! I'd like a free quote.",
};

(function () {
  // ----- Mobile nav -----
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // ----- WhatsApp links -----
  const waUrl = (text) =>
    "https://wa.me/" + WEBZOYA.whatsapp + "?text=" + encodeURIComponent(text || WEBZOYA.waText);
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", waUrl(el.getAttribute("data-wa") || WEBZOYA.waText));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // ----- Pricing tabs -----
  const tabs = document.querySelectorAll(".price-tab");
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      document.querySelectorAll(".price-panel").forEach((p) => (p.hidden = p.id !== tab.dataset.panel));
    })
  );

  // ----- Enquiry form -> WhatsApp (works with no backend) -----
  const form = document.querySelector("#enquiry-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const msg =
        "Hi Webzoya! New enquiry:\n" +
        "Name: " + (d.get("name") || "") + "\n" +
        "Phone: " + (d.get("phone") || "") + "\n" +
        "Business: " + (d.get("business") || "") + "\n" +
        "Service: " + (d.get("service") || "") + "\n" +
        "Budget: " + (d.get("budget") || "") + "\n" +
        "Details: " + (d.get("message") || "");
      window.open(waUrl(msg), "_blank", "noopener");
    });
  }

  // ----- Reveal on scroll -----
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("in"));
  }

  // ----- Year -----
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
