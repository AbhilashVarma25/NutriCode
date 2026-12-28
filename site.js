/* NutriCode — shared site behaviour: mobile navigation, footer accordions, analytics.
 * To turn on Google Analytics 4 events, set ANALYTICS.gaId to your GA4 measurement ID (G-XXXXXXX).
 * Events also go to window.dataLayer, so any tag manager can use them.
 */
(function () {
  var ANALYTICS = { gaId: "" };

  window.ncTrack = function (name, params) {
    params = params || {};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, params));
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  };

  if (ANALYTICS.gaId) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ANALYTICS.gaId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ANALYTICS.gaId);
  }

  /* Mobile menu */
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

  /* Footer accordions: open on desktop, closed on mobile */
  var cols = document.querySelectorAll(".footer-col[data-acc]");
  var mq = window.matchMedia("(max-width: 880px)");
  function syncFooter() {
    cols.forEach(function (c) { c.open = !mq.matches; });
  }
  syncFooter();
  if (mq.addEventListener) mq.addEventListener("change", syncFooter);

  /* Track tagged clicks: story links, plan links, consultation links */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-track]");
    if (t) window.ncTrack(t.getAttribute("data-track"), { label: (t.textContent || "").trim().slice(0, 60) });
  });
})();
