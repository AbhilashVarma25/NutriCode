/* NutriCode — plan builder
 * Change CONFIG.whatsappNumber to your business WhatsApp number (country code, no +) to turn on one-tap booking.
 */
const CONFIG = {
  whatsappNumber: "919398281200",
};

const PLANS = {
  standard: {
    name: "Standard",
    tagline: "Everyday balanced nutrition",
    from: 89,
    fee: 0,
    perks: ["Measured portions", "Rotational menus", "Veg & non-veg options"],
    veg: { breakfast: 99, lunch: 199, dinner: 199 },
  },
  premium: {
    name: "Premium",
    tagline: "Precision nutrition",
    from: 129,
    fee: 0,
    perks: ["Personalised meals", "Individual nutrition targets", "Dietitian guidance", "Progress monitoring"],
    veg: { breakfast: 149, lunch: 379, dinner: 369 },
  },
  organic: {
    name: "Organic Select",
    tagline: "Precision nutrition with organic sourcing",
    from: 149,
    fee: 0,
    perks: ["All Premium benefits", "Selected organic ingredients", "Ingredient traceability"],
    veg: { breakfast: 169, lunch: 429, dinner: 419 },
  },
};

const PLAN_ORDER = ["standard", "premium", "organic"];
const NONVEG_SLOTS = new Set(["lunch", "dinner"]);

const DURATIONS = {
  trial: { label: "2-day trial", days: 2, off: 0, sub: "Try two meals. One trial per customer." },
  d15: { label: "15 days", days: 15, off: 0.05, sub: "Two weeks to build the habit.", tag: "5% off" },
  d28: { label: "28 days", days: 28, off: 0.1, sub: "Four weeks. Best price per meal.", tag: "10% off · Best value" },
};

const NONVEG_EXTRA = 40;

const SLOT_ORDER = ["breakfast", "lunch", "dinner"];
const SLOT_NAMES = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };

const GOALS = {
  healthy: { name: "Healthy eating", desc: "Balanced everyday meals" },
  weight: { name: "Weight loss", desc: "Portion and calorie controlled" },
  muscle: { name: "Muscle gain", desc: "Extra protein in every meal" },
  diabetes: { name: "Diabetes-friendly", desc: "Low GI, no added sugar" },
  pcos: { name: "PCOS-friendly", desc: "Balanced, low-GI meals" },
  senior: { name: "Senior care", desc: "Soft, easy-to-digest meals" },
};

const BASES = {
  chef: { name: "Chef's choice", desc: "Rotates daily" },
  rice: { name: "Rice", desc: "Steamed rice or pulao" },
  roti: { name: "Roti", desc: "Multigrain roti" },
  millets: { name: "Millets", desc: "Low GI millets" },
};

const ADDONS = [
  { id: "juice", name: "Cold-pressed juice", desc: "150 ml fresh juice with your meal", price: 99 },
  { id: "fruit", name: "Fresh fruit bowl", desc: "Seasonal cut fruit, 150 g", price: 79 },
  { id: "salad", name: "Garden salad", desc: "Greens, sprouts and seeds", price: 79 },
  { id: "shake", name: "Protein shake", desc: "Whey or plant protein, 25 g", price: 129 },
  { id: "buttermilk", name: "Buttermilk", desc: "200 ml spiced chaas", price: 19 },
  { id: "egg", name: "Boiled egg", desc: "One egg, whole", price: 29, nonVegOnly: true },
  { id: "infused", name: "Infused water", desc: "Fruit or herb infused water, 300 ml", price: 69 },
  { id: "snack", name: "Evening snack", desc: "Roasted chana or sprouts, 5 pm", price: 49 },
];

const state = {
  segment: "standard",
  duration: "d28",
  slots: new Set(["lunch"]),
  pref: "veg",
  goal: "healthy",
  base: "chef",
  addons: new Set(),
};

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const money = (n) => inr.format(Math.round(n));

function slotInfo() {
  const ids = SLOT_ORDER.filter((id) => state.slots.has(id));
  const names = ids.map((id) => SLOT_NAMES[id]);
  return {
    ids,
    meals: ids.length,
    short: names.join(" + "),
    label: names.length === 1 ? `${names[0]} only` : names.join(" + "),
  };
}

// Price per meal for one slot, one plan and one preference. Base rate.
// The 2-day trial uses the base rate. 15 days take 5% off the meal total.
// 28 days take 10% off the meal total.
function mealPrice(planId, slot, pref) {
  const base = PLANS[planId].veg[slot];
  if (pref === "nonveg" && NONVEG_SLOTS.has(slot)) return base + NONVEG_EXTRA;
  return base;
}

function calc(durationId = state.duration) {
  const plan = PLANS[state.segment];
  const dur = DURATIONS[durationId];
  const slot = slotInfo();
  const days = dur.days;
  const lines = slot.ids.map((id) => {
    const price = mealPrice(state.segment, id, state.pref);
    return { id, name: SLOT_NAMES[id], price, subtotal: price * days, nonVeg: state.pref === "nonveg" && NONVEG_SLOTS.has(id) };
  });
  const mealSubtotal = lines.reduce((sum, l) => sum + l.subtotal, 0);
  // Discount comes off the meal subtotal, rounded to the nearest rupee.
  const discount = Math.round(mealSubtotal * dur.off);
  const mealTotal = mealSubtotal - discount;
  const trialMealTotal = mealSubtotal;
  const selectedAddons = ADDONS.filter((a) => state.addons.has(a.id));
  const addonsDaily = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const addonsTotal = addonsDaily * days;
  const fee = 0;
  // Delivery is free. Total = meals after discount + extras + delivery.
  const total = mealTotal + addonsTotal + fee;
  const savings = discount;
  // Per-day figure covers meals and extras.
  const perDay = days ? (mealTotal + addonsTotal) / days : 0;
  return {
    plan, dur, days, slot, lines, meals: slot.ids.length, mealSubtotal, mealTotal, selectedAddons, addonsDaily, addonsTotal,
    fee, total, savings, perDay, trialMealTotal,
  };
}

// Discounted duration-card totals end in 9. Pick the nearest such number.
function nearNine(n) {
  const down = n - ((n % 10) + 1) % 10;
  const up = down + 10;
  return n - down <= up - n ? down : up;
}

function ctaInfo(c) {
  if (state.duration === "trial") return { label: "Book my tasting trial", action: "book" };
  if (state.segment === "standard") return { label: `Request my ${c.days}-day plan`, action: "book" };
  return { label: "Book my free consultation", action: "call" };
}

/* ---------- Plan cards ---------- */
function renderSegmentCards() {
  const host = document.getElementById("segmentCards");
  host.innerHTML = PLAN_ORDER.map((id) => {
    const plan = PLANS[id];
    const perks = plan.perks.map((p) => `<li>${p}</li>`).join("");
    return `
        <article class="seg-card">
          <h3>${plan.name}</h3>
          <p class="seg-desc">${plan.tagline}</p>
          <div class="seg-price"><strong>From ${money(plan.from)}</strong></div>
          <p class="seg-price-note">Breakfast · 28-day plan</p>
          <ul class="seg-list">${perks}</ul>
          <button class="btn btn-primary" type="button" data-choose-segment="${id}">Choose ${plan.name}</button>
        </article>`;
  }).join("");
}

/* ---------- Builder controls ---------- */
function renderSegmentOptions() {
  const host = document.getElementById("segmentOptions");
  host.innerHTML = PLAN_ORDER.map((id) => {
    const plan = PLANS[id];
    return `
        <label class="opt">
          <input type="radio" name="segment" value="${id}" ${state.segment === id ? "checked" : ""} />
          <span class="opt-body">
            <span class="opt-name">${plan.name}</span>
            <span class="opt-price">From ${money(plan.from)} <small>/ meal</small></span>
            <span class="opt-sub">${plan.tagline}</span>
          </span>
        </label>`;
  }).join("");
}

function renderSlotOptions() {
  const host = document.getElementById("slotOptions");
  host.innerHTML = SLOT_ORDER.map((id) => {
    const price = mealPrice(state.segment, id, state.pref);
    const nonVeg = state.pref === "nonveg" && NONVEG_SLOTS.has(id);
    return `
        <label class="pill">
          <input type="checkbox" name="slot" value="${id}" ${state.slots.has(id) ? "checked" : ""} />
          <span><strong>${SLOT_NAMES[id]}</strong><em class="pill-price">${money(price)}</em><small>Per meal${nonVeg ? " · non-veg" : ""}</small></span>
        </label>`;
  }).join("");
}

function renderDurationOptions() {
  const host = document.getElementById("durationOptions");
  host.innerHTML = Object.entries(DURATIONS)
    .map(([id, dur]) => {
      const c = calc(id);
      // 15-day and 28-day cards end in 9. The 2-day trial has no discount, so it shows the base price.
      const shownMealTotal = dur.off > 0 ? nearNine(c.mealTotal) : c.mealTotal;
      const shownTotal = shownMealTotal + c.addonsTotal + c.fee;
      const shownSave = c.mealSubtotal - shownMealTotal;
      const saveLine = id === "trial" ? "" : `<span class="opt-save">Save ${money(shownSave)}</span>`;
      return `
        <label class="opt">
          <input type="radio" name="duration" value="${id}" ${state.duration === id ? "checked" : ""} />
          <span class="opt-body">
            <span class="opt-name">${dur.label}${dur.tag ? `<span class="opt-tag soft">${dur.tag}</span>` : ""}</span>
            <span class="opt-price">${money(shownTotal)} <small>total</small></span>
            ${saveLine}
          </span>
        </label>`;
    })
    .join("");

  const hint = document.getElementById("durationHint");
  if (hint) hint.textContent = "";
}

function addonBlocked(a) {
  return a.nonVegOnly && state.pref === "veg";
}

function renderAddonOptions() {
  const host = document.getElementById("addonOptions");
  host.innerHTML = ADDONS.map((a) => {
    const off = addonBlocked(a);
    return `
      <label class="addon${off ? " is-off" : ""}">
        <input type="checkbox" name="addon" value="${a.id}" ${state.addons.has(a.id) && !off ? "checked" : ""} ${off ? "disabled" : ""} />
        <span class="addon-body">
          <span class="check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></span>
          <span class="addon-text"><strong>${a.name}</strong><small>${off ? "Not available on veg" : a.desc}</small></span>
          <span class="addon-price">${off ? "—" : `+${money(a.price)}/day`}</span>
        </span>
      </label>`;
  }).join("");
}

/* ---------- Summary ---------- */
function summaryRows(c) {
  const rows = c.lines.map((l) => [
    `${l.name} · ${money(l.price)} × ${c.days}`,
    money(l.subtotal),
    l.nonVeg ? `Includes non-veg add-on of ${money(NONVEG_EXTRA)} per meal` : "",
  ]);
  if (c.selectedAddons.length) {
    rows.push([
      "Daily extras",
      money(c.addonsTotal),
      `${c.selectedAddons.map((a) => a.name).join(", ")} · ${money(c.addonsDaily)} per day`,
    ]);
  }
  rows.push(["Delivery", "Included in eligible areas*", ""]);
  if (c.savings) {
    rows.push(["You save", `− ${money(c.savings)}`, `${Math.round(c.dur.off * 100)}% off meals · ${money(c.mealSubtotal / c.days)} → ${money(c.mealTotal / c.days)} per day`, "save"]);
  }
  return rows;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function renderSummary() {
  const c = calc();
  const host = document.getElementById("summary");
  const prefLabel = state.pref === "veg" ? "Vegetarian" : "Non-vegetarian";
  const cta = ctaInfo(c);
  const rows = summaryRows(c);
  const perLine = [
    `${c.meals * c.days} meals`,
    `${money(c.perDay)}/day`,
    c.savings ? `Save ${money(c.savings)}` : "",
  ].filter(Boolean).join(" · ");

  host.innerHTML = `
    <div class="summary-head">
      <span class="summary-kicker">Your plan</span>
      <h3 class="summary-title">${c.plan.name} · ${c.dur.label}</h3>
      <p class="summary-sub">${c.slot.short} · ${prefLabel}</p>
    </div>
    <ul class="summary-lines">
      ${rows
        .map(
          ([label, value, sub, cls]) => `
        <li>
          <span class="lbl">${label}</span>
          <span class="val ${cls || ""}">${value}${sub ? `<small>${sub}</small>` : ""}</span>
        </li>`
        )
        .join("")}
    </ul>
    <div class="summary-total">
      <span class="lbl">Estimated subscription total</span>
      <span class="amt">${money(c.total)}</span>
    </div>
    <p class="summary-per">${perLine}</p>
    <button class="btn btn-primary" type="button" id="startPlanBtn" data-action="${cta.action}">${cta.label}</button>
    <p class="summary-foot">*Subject to delivery-zone eligibility.</p>`;
}

/* ---------- Dialog ---------- */
function planText() {
  const c = calc();
  const prefLabel = state.pref === "veg" ? "Vegetarian" : "Non-vegetarian";
  const lines = [
    "Hi NutriCode, I want to start this plan:",
    `• Plan: ${c.plan.name}`,
    `• Duration: ${c.dur.label}${c.dur.off ? ` (${Math.round(c.dur.off * 100)}% off the meal total)` : ""}`,
    `• Meals: ${c.lines.map((l) => `${l.name} (${money(l.price)} per meal)`).join(", ")}`,
    `• Preference: ${prefLabel}`,
    `• Health goal: ${GOALS[state.goal].name}`,
    `• Carb base: ${BASES[state.base].name}`,
  ];
  if (c.selectedAddons.length) {
    lines.push(`• Daily extras: ${c.selectedAddons.map((a) => `${a.name} (${money(a.price)}/day)`).join(", ")}`);
  }
  lines.push(`• Estimated subscription total: ${money(c.total)} (${c.days} days, free delivery)`);
  lines.push("Please confirm delivery in my area and a start date.");
  return lines.join("\n");
}

function openBooking() {
  const c = calc();
  const dialog = document.getElementById("bookingDialog");
  const text = planText();

  document.getElementById("bookingTitle").textContent = `${c.plan.name} · ${c.dur.label}`;
  document.getElementById("bookingSummary").innerHTML = `
    ${summaryRows(c)
      .map(
        ([label, value, sub]) =>
          `<div class="row"><span>${label}</span><span>${value}${sub ? ` <small>(${sub})</small>` : ""}</span></div>`
      )
      .join("")}
    <div class="row total"><span>Total</span><span>${money(c.total)}</span></div>`;

  const send = document.getElementById("bookingSend");
  const copy = document.getElementById("bookingCopy");
  const hint = document.getElementById("bookingHint");
  hint.hidden = true;
  hint.classList.remove("ok");

  if (CONFIG.whatsappNumber) {
    send.hidden = false;
    send.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  } else {
    send.hidden = true;
  }

  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      hint.textContent = "Plan copied. Paste it in a WhatsApp message to NutriCode.";
      hint.classList.add("ok");
    } catch {
      hint.textContent = "Could not copy. Select the plan details and copy them.";
      hint.classList.remove("ok");
    }
    hint.hidden = false;
  };

  dialog.showModal();
}

function closeBooking() {
  document.getElementById("bookingDialog").close();
}

/* ---------- Consultation call ---------- */
// The message attaches the current plan, meals, duration and estimated price.
function callText() {
  const c = calc();
  const prefLabel = state.pref === "veg" ? "Vegetarian" : "Non-vegetarian";
  return [
    "Hi NutriCode, I want to book a free 15-min dietitian consultation.",
    `• Plan: ${c.plan.name}`,
    `• Duration: ${c.dur.label}`,
    `• Meals: ${c.slot.label}`,
    `• Preference: ${prefLabel}`,
    `• Health goal: ${GOALS[state.goal].name}`,
    `• Estimated subscription total: ${money(c.total)}`,
    "Please share a time that suits me.",
  ].join("\n");
}

function openCall() {
  const dialog = document.getElementById("callDialog");
  const send = document.getElementById("callSend");
  const copy = document.getElementById("callCopy");
  const hint = document.getElementById("callHint");
  const text = callText();
  hint.hidden = true;
  hint.classList.remove("ok");

  if (CONFIG.whatsappNumber) {
    send.hidden = false;
    send.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  } else {
    send.hidden = true;
  }

  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      hint.textContent = "Message copied. Paste it in a WhatsApp message to NutriCode.";
      hint.classList.add("ok");
    } catch {
      hint.textContent = "Could not copy. Select the message text and copy it.";
      hint.classList.remove("ok");
    }
    hint.hidden = false;
  };

  dialog.showModal();
}

function closeCall() {
  document.getElementById("callDialog").close();
}

/* ---------- Events ---------- */
function refresh() {
  renderSegmentOptions();
  renderSlotOptions();
  renderDurationOptions();
  renderSummary();
}

function bindEvents() {
  const controls = document.querySelector(".controls");

  controls.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "segment") state.segment = t.value;
    else if (t.name === "duration") state.duration = t.value;
    else if (t.name === "slot") {
      if (t.checked) state.slots.add(t.value);
      else state.slots.delete(t.value);
      if (!state.slots.size) {
        state.slots.add(t.value);
        t.checked = true;
      }
    }
    else if (t.name === "pref") {
      state.pref = t.value;
      if (state.pref === "veg") state.addons.delete("egg");
      renderAddonOptions();
    } else if (t.name === "goal") state.goal = t.value;
    else if (t.name === "base") state.base = t.value;
    else if (t.name === "addon") {
      if (t.checked) state.addons.add(t.value);
      else state.addons.delete(t.value);
    } else return;
    refresh();
  });

  document.getElementById("segmentCards").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-choose-segment]");
    if (!btn) return;
    state.segment = btn.dataset.chooseSegment;
    refresh();
    document.getElementById("build").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("summary").addEventListener("click", (e) => {
    const btn = e.target.closest("#startPlanBtn");
    if (!btn) return;
    if (btn.dataset.action === "call") openCall();
    else openBooking();
  });

  document.getElementById("bookingClose").addEventListener("click", closeBooking);
  document.getElementById("bookingDialog").addEventListener("click", (e) => {
    if (e.target.id === "bookingDialog") closeBooking();
  });

  document.getElementById("callBtn").addEventListener("click", openCall);
  document.getElementById("callClose").addEventListener("click", closeCall);
  document.getElementById("callDialog").addEventListener("click", (e) => {
    if (e.target.id === "callDialog") closeCall();
  });

  ["headerCall", "heroCall", "bandCall"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openCall);
  });
}

renderSegmentCards();
renderAddonOptions();
refresh();
bindEvents();
