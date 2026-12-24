/* NutriCode — plan builder
 * Change CONFIG.whatsappNumber to your business WhatsApp number (country code, no +) to turn on one-tap booking.
 */
const CONFIG = {
  whatsappNumber: "919398281200",
};

const PLANS = {
  standard: {
    name: "Standard",
    blurb: "Clean, balanced everyday meals with a fixed weekly menu.",
    prices: { trial: 199, d15: 189, d28: 179 },
    breakfast: 99,
    points: [
      "1 fresh meal a day, cooked every morning",
      "Fixed weekly menu with counted calories",
      "Veg and non-veg options",
      "Free delivery and pause anytime",
    ],
  },
  organic: {
    name: "Organic",
    blurb: "The same balanced meals, made with certified organic produce.",
    prices: { trial: 279, d15: 265, d28: 255 },
    breakfast: 169,
    points: [
      "Certified organic vegetables, grains and oils",
      "We list which ingredients are certified organic",
      "No palm oil, no added sugar, no refined sugar",
      "Rotating seasonal menu every week",
      "Free delivery and pause anytime",
    ],
  },
  premium: {
    name: "Premium",
    blurb: "Chef-crafted, high-protein meals with a dietitian-reviewed plan.",
    prices: { trial: 349, d15: 329, d28: 319 },
    breakfast: 149,
    points: [
      "High-protein chef-crafted dishes every day",
      "Dietitian-reviewed plan for your goal",
      "Choice of ingredients: quinoa, millets, tofu or paneer",
      "Priority delivery and WhatsApp support",
    ],
    badge: "High protein",
  },
};

const DURATIONS = {
  trial: { label: "2-day trial", days: 2, sub: "Try two meals. One trial per customer." },
  d15: { label: "15 days", days: 15, sub: "Two weeks to build the habit." },
  d28: { label: "28 days", days: 28, sub: "Four weeks. Best price per meal.", tag: "Best value" },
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
  { id: "egg", name: "Boiled egg", desc: "One egg, whole", price: 25, nonVegOnly: true },
  { id: "infused", name: "Infused water", desc: "Fruit or herb infused water, 300 ml", price: 70 },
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
    meals: ids.length,
    short: names.join(" + "),
    label: names.length === 1 ? `${names[0]} only` : names.join(" + "),
  };
}

function calc() {
  const plan = PLANS[state.segment];
  const dur = DURATIONS[state.duration];
  const slot = slotInfo();
  const nonVeg = state.pref === "nonveg" ? NONVEG_EXTRA : 0;
  // Breakfast has its own price for every plan and duration.
  const hasBreakfast = state.slots.has("breakfast");
  const regularIds = SLOT_ORDER.filter((id) => id !== "breakfast" && state.slots.has(id));
  const regularCount = regularIds.length;
  const breakfastPrice = (plan.breakfast || 0) + nonVeg;
  const regularPrice = plan.prices[state.duration] + nonVeg;
  const regularTrial = plan.prices.trial + nonVeg;
  const regularNames = regularIds.map((id) => SLOT_NAMES[id]).join(" + ");
  const mealsDaily = (hasBreakfast ? breakfastPrice : 0) + regularPrice * regularCount;
  const trialDaily = (hasBreakfast ? breakfastPrice : 0) + regularTrial * regularCount;
  const perMeal = slot.meals ? mealsDaily / slot.meals : 0;
  const selectedAddons = ADDONS.filter((a) => state.addons.has(a.id));
  const addonsDaily = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const days = dur.days;
  const total = (mealsDaily + addonsDaily) * days;
  const savings = state.duration === "trial" ? 0 : (trialDaily - mealsDaily) * days;
  const savePct = savings && trialDaily ? Math.round((savings / (trialDaily * days)) * 100) : 0;
  return {
    plan, dur, slot, perMeal, mealsDaily, selectedAddons, addonsDaily, days, total, savings, savePct,
    hasBreakfast, regularCount, breakfastPrice, regularPrice, regularNames,
  };
}

/* ---------- Plan cards ---------- */
function renderSegmentCards() {
  const host = document.getElementById("segmentCards");
  host.innerHTML = Object.entries(PLANS)
    .map(([id, plan]) => {
      const from = plan.prices.d28;
      const badge = plan.badge ? `<span class="seg-badge gold">${plan.badge}</span>` : "";
      return `
        <article class="seg-card">
          ${badge}
          <h3>${plan.name}</h3>
          <p class="seg-desc">${plan.blurb}</p>
          <div class="seg-price"><strong>${money(from)}</strong><span>/ meal</span></div>
          <p class="seg-price-note">Veg · 28-day plan · 1 meal a day</p>
          <ul class="seg-list">${plan.points.map((p) => `<li>${p}</li>`).join("")}</ul>
          <button class="btn btn-primary" type="button" data-choose-segment="${id}">Choose ${plan.name}</button>
        </article>`;
    })
    .join("");
}

/* ---------- Builder controls ---------- */
function renderSegmentOptions() {
  const host = document.getElementById("segmentOptions");
  host.innerHTML = Object.entries(PLANS)
    .map(([id, plan]) => {
      const from = plan.prices.d28 + (state.pref === "nonveg" ? NONVEG_EXTRA : 0);
      return `
        <label class="opt">
          <input type="radio" name="segment" value="${id}" ${state.segment === id ? "checked" : ""} />
          <span class="opt-body">
            <span class="opt-name">${plan.name}</span>
            <span class="opt-price">${money(from)} <small>/ meal</small></span>
            <span class="opt-sub">28-day price</span>
          </span>
        </label>`;
    })
    .join("");
}

function renderDurationOptions() {
  const host = document.getElementById("durationOptions");
  host.innerHTML = Object.entries(DURATIONS)
    .map(([id, dur]) => {
      const isTrial = id === "trial";
      const perMeal = PLANS[state.segment].prices[id] + (state.pref === "nonveg" ? NONVEG_EXTRA : 0);
      const trialPerMeal = PLANS[state.segment].prices.trial + (state.pref === "nonveg" ? NONVEG_EXTRA : 0);
      const save = (trialPerMeal - perMeal) * dur.days;
      const saveLine = isTrial
        ? `<span class="opt-sub">One trial per customer</span>`
        : `<span class="opt-save">Save ${money(save)} · ${Math.round((save / (trialPerMeal * dur.days)) * 100)}%</span>`;
      return `
        <label class="opt">
          <input type="radio" name="duration" value="${id}" ${state.duration === id ? "checked" : ""} />
          <span class="opt-body">
            <span class="opt-name">${dur.label}${dur.tag ? `<span class="opt-tag soft">${dur.tag}</span>` : ""}</span>
            <span class="opt-price">${money(perMeal)} <small>/ meal</small></span>
            ${saveLine}
          </span>
        </label>`;
    })
    .join("");

  const hint = document.getElementById("durationHint");
  hint.textContent =
    state.duration === "trial"
      ? "The 2-day trial is a one-time offer. It is not adjusted into a longer plan."
      : "Savings are compared with paying the 2-day trial rate for the same number of days.";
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
  const prefLabel = state.pref === "veg" ? "Veg" : "Non-veg";
  const goal = GOALS[state.goal];
  const base = BASES[state.base];
  const rows = [
    ["Plan", `${c.plan.name} · ${c.dur.label}`, `${c.days} days · ${c.slot.label} · ${prefLabel}`],
    ["Health goal", goal.name, goal.desc],
    ["Carb base", base.name, base.desc],
  ];
  if (c.hasBreakfast && c.regularCount) {
    rows.push([
      "Meals",
      `Breakfast ${money(c.breakfastPrice)} + ${c.regularNames} ${money(c.regularPrice)} per day × ${c.days} days`,
      state.pref === "nonveg" ? `Includes non-veg add-on of ${money(NONVEG_EXTRA)} per meal` : "",
    ]);
  } else if (c.hasBreakfast) {
    rows.push([
      "Meals",
      `Breakfast ${money(c.breakfastPrice)} × ${c.days} days`,
      state.pref === "nonveg" ? `Includes non-veg add-on of ${money(NONVEG_EXTRA)} per meal` : `Same price for every duration`,
    ]);
  } else {
    rows.push([
      "Meals",
      `${money(c.regularPrice - (state.pref === "nonveg" ? NONVEG_EXTRA : 0))} × ${c.slot.meals} ${c.slot.meals === 1 ? "meal" : "meals"} × ${c.days} days`,
      state.pref === "nonveg" ? `Includes non-veg add-on of ${money(NONVEG_EXTRA)} per meal` : "",
    ]);
  }
  if (c.selectedAddons.length) {
    rows.push([
      "Daily extras",
      c.selectedAddons.map((a) => a.name).join(", "),
      `${money(c.addonsDaily)} per day × ${c.days} days`,
    ]);
  }
  if (c.savings) {
    rows.push(["You save", `− ${money(c.savings)}`, `${c.savePct}% less than the trial rate`, "save"]);
  }
  rows.push(["Delivery", "Free", "Every day of your plan"]);
  return rows;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

function renderSummary() {
  const c = calc();
  const host = document.getElementById("summary");
  const prefLabel = state.pref === "veg" ? "Veg" : "Non-veg";
  const ctaLabel = state.duration === "trial" ? "Book the 2-day trial" : `Start my ${c.dur.days}-day plan`;
  const rows = summaryRows(c);

  host.innerHTML = `
    <div class="summary-head">
      <span class="summary-kicker">Your plan</span>
      <h3 class="summary-title">${c.plan.name} · ${c.dur.label}</h3>
      <p class="summary-sub">${c.slot.label} · ${prefLabel} · ${GOALS[state.goal].name}</p>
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
      <span class="lbl">Total for ${c.days} ${c.days === 1 ? "day" : "days"}</span>
      <span class="amt">${money(c.total)}</span>
    </div>
    <p class="summary-per">${money(c.mealsDaily + c.addonsDaily)} per day · ${money(c.perMeal)} per meal</p>
    <button class="btn btn-primary" type="button" id="startPlanBtn">${ctaLabel}</button>
    <p class="summary-foot">No payment now · Free delivery · Pause anytime</p>`;
}

/* ---------- Dialog ---------- */
function planText() {
  const c = calc();
  const prefLabel = state.pref === "veg" ? "Veg" : "Non-veg";
  const lines = [
    "Hi NutriCode, I want to start this plan:",
    `• Plan: ${c.plan.name}`,
    `• Duration: ${c.dur.label}`,
    `• Meal time: ${c.slot.label}`,
    `• Preference: ${prefLabel}`,
    `• Health goal: ${GOALS[state.goal].name}`,
    `• Carb base: ${BASES[state.base].name}`,
  ];
  if (c.selectedAddons.length) {
    lines.push(`• Daily extras: ${c.selectedAddons.map((a) => `${a.name} (${money(a.price)}/day)`).join(", ")}`);
  }
  lines.push(`• Total: ${money(c.total)} (${money(c.perMeal)} per meal, free delivery)`);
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
const CALL_TEXT = "Hi NutriCode, I want to book a free 15-min dietitian consultation. Please share a time that suits me.";

function openCall() {
  const dialog = document.getElementById("callDialog");
  const send = document.getElementById("callSend");
  const copy = document.getElementById("callCopy");
  const hint = document.getElementById("callHint");
  hint.hidden = true;
  hint.classList.remove("ok");

  if (CONFIG.whatsappNumber) {
    send.hidden = false;
    send.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CALL_TEXT)}`;
  } else {
    send.hidden = true;
  }

  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(CALL_TEXT);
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
    if (e.target.closest("#startPlanBtn")) openBooking();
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
