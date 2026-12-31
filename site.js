/* NutriCode — shared site behaviour: mobile navigation, footer accordions, privacy-safe analytics.
 *
 * Google Analytics 4 (G-HNECPV6VMV) is loaded in the <head> of every page.
 * Analytics stays off until the visitor accepts. The choice is stored in localStorage and can be
 * changed from the privacy notice page.
 *
 * window.ncTrack(name, params) is the only way events reach GA4. It keeps an allowlist of event
 * names and a fixed allowlist of short, non-sensitive parameters. Form text, messages, names,
 * phone numbers, health details and free text are never read or sent.
 */
(function () {
  var GA_ID = "G-HNECPV6VMV";
  var CONSENT_KEY = "ncAnalyticsConsent";
  var MAX_PARAM_LEN = 60;
  var MAX_QUEUE = 20;

  var ALLOWED_EVENTS = {
    build_plan_click: 1,
    plan_segment_selected: 1,
    subscription_duration_selected: 1,
    meal_combination_selected: 1,
    trial_request_click: 1,
    plan_request_click: 1,
    order_request_click: 1,
    consultation_click: 1,
    whatsapp_click: 1,
    faq_open: 1,
    instagram_click: 1,
    generate_lead: 1,
  };

  var ALLOWED_PARAMS = {
    plan_segment: 1,
    subscription_duration: 1,
    meal_combination: 1,
    button_location: 1,
    page_name: 1,
    enquiry_type: 1,
    faq_id: 1,
  };

  var PAGE_NAMES = {
    "": "home",
    "index.html": "home",
    "build.html": "build_plan",
    "about.html": "about",
    "science.html": "science",
    "privacy.html": "privacy",
    "terms.html": "terms",
  };

  var ID_LOCATIONS = {
    bookingSend: "plan_dialog",
    callSend: "consult_dialog",
    headerCall: "header",
    callBtn: "builder_call_row",
    stdDietitianBtn: "standard_stage1",
  };

  function pageName() {
    var file = "";
    try {
      file = location.pathname.replace(/\/+$/, "").split("/").pop().toLowerCase();
    } catch (e) {}
    return PAGE_NAMES[file] || "other";
  }

  function cleanValue(value) {
    if (value === null || value === undefined) return "";
    return String(value).replace(/\s+/g, " ").trim().slice(0, MAX_PARAM_LEN);
  }

  /* Allowlist guard: drop every parameter that is not on the safe list. */
  function safeParams(params) {
    var out = {};
    if (params && typeof params === "object") {
      Object.keys(params).forEach(function (key) {
        if (!Object.prototype.hasOwnProperty.call(ALLOWED_PARAMS, key)) return;
        var value = cleanValue(params[key]);
        if (value) out[key] = value;
      });
    }
    if (!out.page_name) out.page_name = pageName();
    return out;
  }

  function readConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (e) {
      return null;
    }
  }

  function writeConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (e) {}
  }

  function analyticsAllowed() {
    return readConsent() === "granted";
  }

  function clearGaCookies() {
    try {
      var host = location.hostname;
      var parts = host.split(".");
      var domains = [host, "." + host];
      if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
      document.cookie.split(";").forEach(function (c) {
        var name = c.split("=")[0].trim();
        if (!/^_ga/.test(name)) return;
        domains.forEach(function (d) {
          document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + d;
        });
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      });
    } catch (e) {}
  }

  var queue = [];
  var pageViewSent = false;

  function sendPageView() {
    if (pageViewSent || !analyticsAllowed() || typeof window.gtag !== "function") return;
    pageViewSent = true;
    var referrer = "";
    try {
      referrer = document.referrer ? document.referrer.split("#")[0].split("?")[0] : "";
    } catch (e) {}
    window.gtag("event", "page_view", {
      page_location: location.origin + location.pathname,
      page_referrer: referrer,
      page_title: document.title,
    });
  }

  function flushQueue() {
    if (!queue.length || typeof window.gtag !== "function") return;
    var items = queue.splice(0, queue.length);
    items.forEach(function (item) {
      window.gtag("event", item[0], item[1]);
    });
  }

  /* Turn collection on or off. window['ga-disable-<id>'] fully stops GA when consent is not given. */
  function applyConsent(granted) {
    window["ga-disable-" + GA_ID] = !granted;
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    }
    if (granted) {
      sendPageView();
      flushQueue();
    } else {
      queue = [];
    }
  }

  window.ncTrack = function (name, params) {
    if (!Object.prototype.hasOwnProperty.call(ALLOWED_EVENTS, name)) return;
    var safe = safeParams(params);
    if (!analyticsAllowed()) {
      // Before a decision, hold the event in memory. It is sent only if the visitor accepts.
      if (readConsent() === null && queue.length < MAX_QUEUE) queue.push([name, safe]);
      return;
    }
    if (typeof window.gtag === "function") window.gtag("event", name, safe);
  };

  /* ---------- Consent bar ---------- */
  var banner = null;

  function buildBanner() {
    banner = document.createElement("div");
    banner.className = "nc-consent";
    banner.id = "ncConsent";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "Analytics choice");
    banner.innerHTML =
      '<p>We use Google Analytics to see how people use this site. We never send names, phone numbers, health details or form text. <a href="privacy.html">Privacy notice</a></p>' +
      '<div class="nc-consent-actions">' +
      '<button type="button" class="nc-consent-btn nc-consent-accept">Accept analytics</button>' +
      '<button type="button" class="nc-consent-btn nc-consent-decline">Decline</button>' +
      "</div>";
    banner.querySelector(".nc-consent-accept").addEventListener("click", function () {
      writeConsent("granted");
      applyConsent(true);
      hideBanner();
    });
    banner.querySelector(".nc-consent-decline").addEventListener("click", function () {
      writeConsent("denied");
      applyConsent(false);
      clearGaCookies();
      hideBanner();
    });
    document.body.appendChild(banner);
  }

  function showBanner() {
    if (!banner) buildBanner();
    banner.hidden = false;
  }

  function hideBanner() {
    if (banner) banner.hidden = true;
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var panel = document.getElementById("mobileNav");
  if (toggle && panel) {
    var setOpen = function (open) {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () { setOpen(panel.hidden); });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  /* ---------- Footer accordions: open on desktop, closed on mobile ---------- */
  var cols = document.querySelectorAll(".footer-col[data-acc]");
  var mq = window.matchMedia("(max-width: 880px)");
  function syncFooter() {
    cols.forEach(function (c) { c.open = !mq.matches; });
  }
  syncFooter();
  if (mq.addEventListener) mq.addEventListener("change", syncFooter);

  /* ---------- FAQ opens (index page) ---------- */
  function bindFaq() {
    var faqs = document.querySelectorAll(".faq-list details");
    Array.prototype.forEach.call(faqs, function (d) {
      var lastOpen = d.open;
      d.addEventListener("toggle", function () {
        // Ignore the initial state and programmatic re-renders.
        if (d.open === lastOpen) return;
        lastOpen = d.open;
        if (!d.open) return;
        window.ncTrack("faq_open", { faq_id: d.getAttribute("data-faq") || "faq" });
      });
    });
  }
  bindFaq();

  /* ---------- Tagged clicks and outbound contact links ---------- */
  function locationOf(el) {
    var id = el.id || "";
    return el.getAttribute("data-from") || ID_LOCATIONS[id] || id || "unknown";
  }

  document.addEventListener("click", function (e) {
    var target = e.target && e.target.closest ? e.target : null;
    if (!target) return;
    var opener = target.closest("[data-consent-open]");
    if (opener) {
      e.preventDefault();
      showBanner();
      return;
    }
    var el = target.closest("[data-track], a[href]");
    if (!el) return;
    var kind = el.getAttribute("data-track");
    if (kind === "builder_open") {
      window.ncTrack("build_plan_click", { button_location: locationOf(el) });
      return;
    }
    if (kind === "consult_open") {
      window.ncTrack("consultation_click", { button_location: locationOf(el) });
      return;
    }
    var href = el.getAttribute("href") || "";
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) {
      window.ncTrack("whatsapp_click", { button_location: locationOf(el) });
    } else if (/^https?:\/\/(www\.)?instagram\.com\//i.test(href)) {
      window.ncTrack("instagram_click", { button_location: locationOf(el) });
    }
  });

  /* ---------- Start ---------- */
  var stored = readConsent();
  if (stored === "granted") {
    applyConsent(true);
  } else {
    // Default is denied. GA stays fully disabled until the visitor accepts.
    window["ga-disable-" + GA_ID] = true;
    if (stored === null) showBanner();
  }
})();
