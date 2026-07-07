/* HABERER — Interaktion, Micro-Animations & Consent-Management */
(function () {
  "use strict";

  var body = document.body;
  var header = document.querySelector(".site-header");

  /* ---- Skip-Link (Accessibility) ---- */
  var mainEl = document.querySelector("main");
  if (mainEl && !mainEl.id) mainEl.id = "main";
  if (mainEl) {
    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "Zum Inhalt springen";
    body.insertBefore(skip, body.firstChild);
  }

  /* ---- Sticky header state ---- */
  var solid = body.classList.contains("header-solid");
  var onScroll = function () {
    if (solid) return;
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var backdrop = document.querySelector(".nav-backdrop");
  var closeNav = function () { body.classList.remove("nav-open"); };
  if (toggle) {
    toggle.addEventListener("click", function () {
      body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", body.classList.contains("nav-open") ? "true" : "false");
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeNav);
  Array.prototype.forEach.call(document.querySelectorAll(".nav__link"), function (l) {
    l.addEventListener("click", closeNav);
  });
  window.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add("in"); });
  }

  /* ---- Animated counters ---- */
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.dataset.count);
        var suffix = el.dataset.suffix || "";
        var prefix = el.dataset.prefix || "";
        var start = performance.now(), dur = 1400;
        var step = function (now) {
          var p = Math.min((now - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = prefix + Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---- Footer year ---- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();

  /* ============================================================
     CONSENT-MANAGEMENT (DSGVO)
     Kategorien: necessary (immer), media (externe Medien/Google Maps)
     ============================================================ */
  var STORE_KEY = "haberer-consent-v1";

  function readConsent() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)); }
    catch (e) { return null; }
  }
  function saveConsent(media) {
    var data = { necessary: true, media: !!media, ts: Date.now() };
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) {}
    return data;
  }
  function hasMediaConsent() {
    var c = readConsent();
    return !!(c && c.media);
  }

  /* ---- Google-Maps-Einbettung erst nach Zustimmung ---- */
  function renderMaps() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-map-consent]"), function (box) {
      if (box.dataset.loaded === "1") return;
      var src = box.getAttribute("data-map-src");
      if (!src) return;
      var iframe = document.createElement("iframe");
      iframe.title = "Standort Haberer Technologie & Vertrieb GmbH auf Google Maps";
      iframe.setAttribute("loading", "lazy");
      iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
      iframe.setAttribute("allowfullscreen", "");
      iframe.src = src;
      box.classList.remove("map-consent");
      box.classList.add("map-wrap");
      box.innerHTML = "";
      box.appendChild(iframe);
      box.dataset.loaded = "1";
    });
  }

  // "Karte laden" pro Karte (setzt zugleich Medien-Consent)
  Array.prototype.forEach.call(document.querySelectorAll("[data-load-map]"), function (btn) {
    btn.addEventListener("click", function () { saveConsent(true); renderMaps(); });
  });

  /* ---- Cookie-Banner (dynamisch injiziert) ---- */
  function buildBanner() {
    var el = document.createElement("div");
    el.className = "cookie";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "Datenschutz-Einstellungen");
    el.setAttribute("aria-live", "polite");
    el.innerHTML =
      '<div class="cookie__card">' +
        '<div class="cookie__body">' +
          '<div class="cookie__title">Datenschutz &amp; Cookies</div>' +
          '<p class="cookie__text">Wir verwenden ausschließlich technisch notwendige Speicherung. Externe Medien wie Google Maps werden nur mit Ihrer Zustimmung geladen und übertragen dabei Daten an Google. Mehr dazu in unserer <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
        '</div>' +
        '<div class="cookie__actions">' +
          '<button type="button" class="cookie__link-btn js-details">Einstellungen</button>' +
          '<button type="button" class="btn btn--ghost js-necessary">Nur notwendige</button>' +
          '<button type="button" class="btn js-accept">Alle akzeptieren</button>' +
        '</div>' +
        '<div class="cookie__settings">' +
          '<div class="consent-row">' +
            '<div><div class="consent-row__label">Notwendig</div><div class="consent-row__desc">Für den Betrieb der Website erforderlich (z.&nbsp;B. Speicherung Ihrer Datenschutz-Auswahl). Immer aktiv.</div></div>' +
            '<span class="consent-row__fixed">Immer aktiv</span>' +
          '</div>' +
          '<div class="consent-row">' +
            '<div><div class="consent-row__label">Externe Medien</div><div class="consent-row__desc">Ermöglicht das Laden der Google-Maps-Standortkarte. Dabei wird u.&nbsp;a. Ihre IP-Adresse an Google übertragen.</div></div>' +
            '<label class="switch"><input type="checkbox" class="js-media" aria-label="Externe Medien erlauben"><span class="switch__track"></span></label>' +
          '</div>' +
          '<div class="cookie__actions" style="justify-content:flex-end">' +
            '<button type="button" class="btn js-save">Auswahl speichern</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    return el;
  }

  var banner = buildBanner();
  body.appendChild(banner);

  var mediaToggle = banner.querySelector(".js-media");

  function openBanner(showSettings) {
    var c = readConsent();
    mediaToggle.checked = !!(c && c.media);
    banner.classList.toggle("show-settings", !!showSettings);
    // Reflow erzwingen, dann einblenden (funktioniert auch in Hintergrund-Tabs)
    void banner.offsetHeight;
    setTimeout(function () { banner.classList.add("is-visible"); }, 20);
  }
  function closeBanner() { banner.classList.remove("is-visible"); }

  banner.querySelector(".js-accept").addEventListener("click", function () {
    saveConsent(true); renderMaps(); closeBanner();
  });
  banner.querySelector(".js-necessary").addEventListener("click", function () {
    saveConsent(false); closeBanner();
  });
  banner.querySelector(".js-details").addEventListener("click", function () {
    banner.classList.add("show-settings");
  });
  banner.querySelector(".js-save").addEventListener("click", function () {
    saveConsent(mediaToggle.checked);
    if (mediaToggle.checked) renderMaps();
    closeBanner();
  });

  // Footer-Link „Cookie-Einstellungen"
  Array.prototype.forEach.call(document.querySelectorAll("[data-cookie-settings]"), function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); openBanner(true); });
  });

  // Initialzustand
  if (hasMediaConsent()) {
    renderMaps();
  }
  if (!readConsent()) {
    setTimeout(function () { openBanner(false); }, 700);
  }
})();
