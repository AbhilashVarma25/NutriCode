/* NutriCode — plan builder
 * Change CONFIG.whatsappNumber to your business WhatsApp number (country code, no +) to turn on one-tap booking.
 */
const CONFIG = {
  whatsappNumber: "919398281200",
};

/* ---------- Central pricing configuration ---------- */
const PRICING = {
  // Base price per meal (2-day trial rate), by plan and meal time.
  plans: {
    standard: { breakfast: 99, lunch: 199, dinner: 199 },
    premium: { breakfast: 149, lunch: 379, dinner: 369 },
    organic: { breakfast: 169, lunch: 429, dinner: 419 },
  },
  // Subscription discount. It applies to the base meal price only.
  discounts: { single: 0, trial: 0, d15: 0.05, d28: 0.1 },
  // Ingredient surcharges per meal, by plan. Breakfast is never charged.
  surcharges: {
    standard: { chicken: 30, paneerEveryDay: 30, eggsEveryDay: 30 },
    premium: { chicken: 50, paneerEveryDay: 50, eggsEveryDay: 50 },
    organic: { chicken: 0, paneerEveryDay: 0, eggsEveryDay: 0 },
  },
};

const PLANS = {
  standard: {
    name: "Standard",
    from: 89,
    blurb: "Balanced nutrition for everyday life.",
    diff: ["Weekly rotating menu", "Measured portions", "Ingredient preferences"],
  },
  premium: {
    name: "Premium",
    from: 129,
    blurb: "Nutrition designed around your individual needs.",
    diff: ["Everything in Standard", "Personalised nutrition targets", "Dietitian guidance"],
  },
  organic: {
    name: "Organic Select",
    from: 149,
    blurb: "Personalised nutrition with thoughtfully sourced ingredients.",
    diff: ["Everything in Premium", "Selected certified organic ingredients", "Ingredient traceability"],
  },
};

const PLAN_ORDER = ["standard", "premium", "organic"];

const CONSULT = {
  premium: {
    name: "Premium",
    tagline: "Precision nutrition, designed around you.",
    points: [
      "Free dietitian consultation",
      "Personalised macros and meal portions",
      "Customised ingredients and rotating menus",
      "Optional diagnostic assessment",
    ],
    copy: "Together with your dietitian, build a nutrition plan that fits your goals, preferences and lifestyle.",
  },
  organic: {
    name: "Organic Select",
    tagline: "Personalised nutrition. Thoughtfully sourced ingredients.",
    points: [
      "Free dietitian consultation",
      "Selected certified organic ingredients",
      "Personalised macros and meal portions",
      "Customised menus and optional diagnostics",
    ],
    copy: "Together with your dietitian, design a meal plan around your nutritional needs and ingredient preferences.",
  },
};

const DURATIONS = {
  single: { label: "Single order", days: 1, off: 0, sub: "One day. One order." },
  trial: { label: "2-day trial", days: 2, off: 0, sub: "Try two meals. One trial per customer." },
  d15: { label: "15 days", days: 15, off: 0.05, sub: "Two weeks to build the habit.", tag: "5% off" },
  d28: { label: "28 days", days: 28, off: 0.1, sub: "Four weeks. Best price per meal.", tag: "10% off · Best value" },
};

const SLOT_ORDER = ["breakfast", "lunch", "dinner"];
const SLOT_NAMES = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" };
const DIET_LABELS = { veg: "Vegetarian", egg: "Eggetarian", nonveg: "Non-veg" };
const DIET_KEYS = ["veg", "egg", "nonveg"];
const SEGMENT_EVENT_NAMES = { standard: "Standard", premium: "Premium", organic: "Organic" };

const CARBS = {
  basmati: { name: "Basmati rice", note: "Included", tags: [] },
  millets: { name: "Millets", note: "Included", tags: [] },
  quinoa: { name: "Quinoa", note: "Included", tags: [] },
  roti: { name: "Multigrain roti", note: "Included", tags: ["gluten"] },
  brown: { name: "Brown rice", note: "Included", tags: [] },
  chef: { name: "Chef's choice", note: "Rotates weekly", tags: [], exclusive: true },
};
const CARB_ORDER = ["basmati", "millets", "quinoa", "roti", "brown", "chef"];

const PROTEINS = {
  tofu: { name: "Tofu", note: "Included", tags: ["soy"], diets: DIET_KEYS, cost: 0 },
  paneer: { name: "Paneer", note: "Included in rotating menu", tags: ["dairy"], diets: DIET_KEYS, cost: 0 },
  soya: { name: "Soya chunks", note: "Included", tags: ["soy"], diets: DIET_KEYS, cost: 0 },
  eggs: { name: "Eggs", note: "Included", tags: ["egg"], diets: ["egg", "nonveg"], cost: 0 },
  chicken: { name: "Chicken breast", note: "Included", tags: [], diets: ["nonveg"], cost: 25 },
  lentils: { name: "Lentils", note: "Included", tags: [], diets: DIET_KEYS, cost: 0 },
  rajma: { name: "Rajma", note: "Included", tags: [], diets: DIET_KEYS, cost: 0 },
  chickpeas: { name: "Chickpeas", note: "Included", tags: [], diets: DIET_KEYS, cost: 0 },
  chef: { name: "Chef's choice", note: "Rotates weekly", tags: [], diets: DIET_KEYS, cost: 0, exclusive: true },
};
const PROTEIN_ORDER = ["tofu", "paneer", "soya", "eggs", "chicken", "lentils", "rajma", "chickpeas", "chef"];

const EXTRA_PROTEINS = [
  { id: "none", name: "No additional protein", price: 0, diets: DIET_KEYS, tags: [] },
  { id: "egg1", name: "1 whole egg", price: 12, diets: ["egg", "nonveg"], tags: ["egg"] },
  { id: "egg2", name: "2 whole eggs", price: 24, diets: ["egg", "nonveg"], tags: ["egg"] },
  { id: "egg3", name: "3 whole eggs", price: 35, diets: ["egg", "nonveg"], tags: ["egg"] },
  { id: "chicken10", name: "Extra 10g chicken protein", price: 35, diets: ["nonveg"], tags: [] },
  { id: "chicken20", name: "Extra 20g chicken protein", price: 65, diets: ["nonveg"], tags: [] },
  { id: "chicken30", name: "Extra 30g chicken protein", price: 99, diets: ["nonveg"], tags: [] },
];

const ADDONS = [
  { id: "juice", name: "Cold-pressed juice", desc: "150 ml fresh juice with your meal", price: 99 },
  { id: "fruit", name: "Fresh fruit bowl", desc: "Seasonal cut fruit, 150 g", price: 79 },
  { id: "salad", name: "Garden salad", desc: "Greens, sprouts and seeds", price: 79 },
  { id: "shake", name: "Protein shake", desc: "Whey or plant protein, 25 g", price: 129 },
  { id: "buttermilk", name: "Buttermilk", desc: "200 ml spiced chaas", price: 19 },
  { id: "egg", name: "Boiled egg", desc: "One egg, whole", price: 29, tags: ["egg"] },
  { id: "infused", name: "Infused water", desc: "Fruit or herb infused water, 300 ml", price: 69 },
  { id: "snack", name: "Evening snack", desc: "Roasted chana or sprouts, 5 pm", price: 49 },
];

const state = {
  segment: "standard",
  duration: "d28",
  slots: new Set(["lunch"]),
  pref: "veg",
  menu: "chef",
  carbMode: "single",
  carbs: new Set(["basmati"]),
  proteinMode: "single",
  proteins: new Set(["paneer"]),
  extraProtein: "none",
  avoid: "",
  addons: new Set(),
};

let requested = false;

/* ---------- Formatting ---------- */
const inrInt = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const round2 = (n) => Math.round(n * 100) / 100;
function money(n) {
  const r = round2(n);
  const abs = Math.abs(r);
  const whole = Math.floor(abs + 1e-9);
  const paise = Math.round((abs - whole) * 100);
  const txt = paise > 0 ? `${inrInt.format(whole)}.${String(paise).padStart(2, "0")}` : inrInt.format(whole);
  return r < 0 ? `− ${txt}` : txt;
}

/* ---------- Rules ---------- */
const breakfastOnly = () => state.slots.size === 1 && state.slots.has("breakfast");
const isConsult = () => state.segment !== "standard";

const carbAvailable = () => true;
const proteinAvailable = (id) => {
  const p = PROTEINS[id];
  return p.exclusive || p.diets.includes(state.pref);
};
const extraAvailable = (id) => {
  const e = EXTRA_PROTEINS.find((x) => x.id === id);
  return !!e && e.diets.includes(state.pref);
};
const addonBlocked = (a) => !!a.tags && a.tags.includes("egg") && state.pref === "veg";

function first(set) {
  return set.values().next().value;
}

function sanitizeSelections() {
  for (const id of [...state.carbs]) if (!carbAvailable(id)) state.carbs.delete(id);
  if (!state.carbs.size) state.carbs.add("chef");
  if (state.carbMode === "single" && state.carbs.size > 1) {
    state.carbs = new Set([state.carbs.has("chef") ? "chef" : first(state.carbs)]);
  }
  for (const id of [...state.proteins]) if (!proteinAvailable(id)) state.proteins.delete(id);
  if (!state.proteins.size) state.proteins.add("chef");
  if (state.proteinMode === "single" && state.proteins.size > 1) {
    state.proteins = new Set([state.proteins.has("chef") ? "chef" : first(state.proteins)]);
  }
  if (!extraAvailable(state.extraProtein)) state.extraProtein = "none";
  for (const id of [...state.addons]) {
    const a = ADDONS.find((x) => x.id === id);
    if (a && addonBlocked(a)) state.addons.delete(id);
  }
}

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

/* ---------- Calculation ---------- */
function calc(durationId = state.duration) {
  const plan = PLANS[state.segment];
  const dur = DURATIONS[durationId];
  const slot = slotInfo();
  const days = dur.days;
  const off = PRICING.discounts[durationId] ?? dur.off;
  const totalMeals = slot.ids.length * days;
  const custom = state.menu === "custom" && !breakfastOnly();
  const proteinIds = PROTEIN_ORDER.filter((id) => state.proteins.has(id));
  const nonBreakfastSlots = slot.ids.filter((id) => id !== "breakfast").length;
  const standard = state.segment === "standard";
  const sc = PRICING.surcharges[state.segment] || { chicken: 0, paneerEveryDay: 0, eggsEveryDay: 0 };
  const single = state.proteinMode === "single";
  const chickenOn = custom && sc.chicken > 0 && proteinIds.includes("chicken");
  // Eggs and paneer add a surcharge only when picked as the one protein for all days.
  const paneerEveryDay = custom && single && sc.paneerEveryDay > 0 && proteinIds.length === 1 && proteinIds[0] === "paneer";
  const eggsEveryDay = custom && single && sc.eggsEveryDay > 0 && proteinIds.length === 1 && proteinIds[0] === "eggs";
  const proteinCount = Math.max(1, proteinIds.length);
  // In Mix and rotate, days split equally across the selected proteins.
  const chickenDays = chickenOn ? (proteinCount > 1 ? Math.max(1, Math.round(days / proteinCount)) : days) : 0;
  const chickenTotal = chickenOn ? sc.chicken * chickenDays * nonBreakfastSlots : 0;
  const paneerTotal = paneerEveryDay ? sc.paneerEveryDay * days * nonBreakfastSlots : 0;
  const eggsTotal = eggsEveryDay ? sc.eggsEveryDay * days * nonBreakfastSlots : 0;

  const extraDef = EXTRA_PROTEINS.find((e) => e.id === state.extraProtein) || EXTRA_PROTEINS[0];
  const extraPerMeal = standard ? extraDef.price || 0 : 0;

  const lines = slot.ids.map((id) => {
    const base = PRICING.plans[state.segment][id];
    return { id, name: SLOT_NAMES[id], base, discounted: round2(base * (1 - off)) };
  });

  const baseTotal = lines.reduce((sum, l) => sum + l.base * days, 0);
  const discountTotal = round2(baseTotal * off);
  const discountedBaseTotal = round2(baseTotal - discountTotal);
  const discountedPerMeal = totalMeals ? discountedBaseTotal / totalMeals : 0;
  const surchargePerMeal = totalMeals ? (chickenTotal + paneerTotal + eggsTotal) / totalMeals : 0;
  const extraTotal = round2(extraPerMeal * totalMeals);
  const surchargeTotal = round2(chickenTotal + paneerTotal + eggsTotal);
  const finalMealTotal = round2(discountedBaseTotal + surchargeTotal + extraTotal);
  const finalPerMeal = totalMeals ? round2(finalMealTotal / totalMeals) : 0;

  const selectedAddons = ADDONS.filter((a) => state.addons.has(a.id) && !addonBlocked(a));
  const addonsDaily = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const addonsTotal = addonsDaily * days;
  const total = round2(finalMealTotal + addonsTotal);
  const savings = discountTotal;
  const perDay = days ? (finalMealTotal + addonsTotal) / days : 0;

  return {
    plan, dur, days, off, slot, lines, totalMeals, custom, proteinIds,
    baseTotal, discountTotal, discountedBaseTotal, discountedPerMeal,
    chickenOn, chickenDays, chickenTotal, paneerEveryDay, paneerTotal, eggsEveryDay, eggsTotal, surchargePerMeal,
    extraDef, extraPerMeal, extraTotal,
    surchargeTotal, finalPerMeal, finalMealTotal, selectedAddons, addonsDaily, addonsTotal,
    total, savings, perDay,
  };
}

function ctaInfo() {
  if (isConsult()) return { label: "Book my free consultation", action: "consult" };
  if (state.duration === "single") return { label: "Request my order", action: "book" };
  if (state.duration === "trial") return { label: "Request my trial", action: "book" };
  return { label: "Request my plan", action: "book" };
}

/* ---------- Builder controls ---------- */
function renderSegmentOptions() {
  const host = document.getElementById("segmentOptions");
  host.innerHTML = PLAN_ORDER.map((id) => {
    const plan = PLANS[id];
    const priceNote = id === "standard" ? "/ meal" : "/ meal · indicative";
    return `
        <label class="opt">
          <input type="radio" name="segment" value="${id}" ${state.segment === id ? "checked" : ""} />
          <span class="opt-body">
            <span class="opt-name">${plan.name}</span>
            <span class="opt-price">From ${money(plan.from)} <small>${priceNote}</small></span>
          </span>
        </label>`;
  }).join("");
}

function renderSlotOptions() {
  const host = document.getElementById("slotOptions");
  host.innerHTML = SLOT_ORDER.map((id) => {
    const price = PRICING.plans[state.segment][id];
    return `
        <label class="pill">
          <input type="checkbox" name="slot" value="${id}" ${state.slots.has(id) ? "checked" : ""} />
          <span><strong>${SLOT_NAMES[id]}</strong><em class="pill-price">${money(price)}</em><small>Per meal</small></span>
        </label>`;
  }).join("");
}

function renderDurationOptions() {
  const host = document.getElementById("durationOptions");
  host.innerHTML = Object.entries(DURATIONS)
    .map(([id, dur]) => {
      const c = calc(id);
      const saveLine = c.savings > 0 ? `<span class="opt-save">Save ${money(c.savings)}</span>` : "";
      return `
        <label class="opt">
          <input type="radio" name="duration" value="${id}" ${state.duration === id ? "checked" : ""} />
          <span class="opt-body">
            <span class="opt-name">${dur.label}${dur.tag ? `<span class="opt-tag soft">${dur.tag}</span>` : ""}</span>
            <span class="opt-price">${money(c.total)} <small>total</small></span>
            ${saveLine}
          </span>
        </label>`;
    })
    .join("");
}

const CHECK_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>`;

function ingOption(name, id, label, note, checked, multi) {
  return `
      <label class="addon">
        <input type="${multi ? "checkbox" : "radio"}" name="${name}" value="${id}" ${checked ? "checked" : ""} />
        <span class="addon-body">
          <span class="check" aria-hidden="true">${CHECK_SVG}</span>
          <span class="addon-text"><strong>${label}</strong>${note ? `<small>${note}</small>` : ""}</span>
        </span>
      </label>`;
}

function modeRow(name, value) {
  return `
    <div class="pill-row mode-row">
      <label class="pill"><input type="radio" name="${name}" value="single" ${value === "single" ? "checked" : ""} /><span><strong>One for all days</strong><small>Same choice every day</small></span></label>
      <label class="pill"><input type="radio" name="${name}" value="mix" ${value === "mix" ? "checked" : ""} /><span><strong>Mix and rotate</strong><small>Choose two or more</small></span></label>
    </div>`;
}

function hiddenNote() {
  const hiddenC = CARB_ORDER.filter((id) => !carbAvailable(id)).map((id) => CARBS[id].name);
  const hiddenP = PROTEIN_ORDER.filter((id) => !proteinAvailable(id)).map((id) => PROTEINS[id].name);
  const parts = [];
  if (hiddenC.length) parts.push(hiddenC.join(", "));
  if (hiddenP.length) parts.push(hiddenP.join(", "));
  return parts.length ? `Hidden for your preference or health conditions: ${parts.join(" · ")}.` : "";
}

function proteinNote(id) {
  const sc = PRICING.surcharges[state.segment] || {};
  let price = 0;
  if (id === "chicken") price = sc.chicken || 0;
  else if (id === "eggs" && state.proteinMode === "single") price = sc.eggsEveryDay || 0;
  else if (id === "paneer" && state.proteinMode === "single") price = sc.paneerEveryDay || 0;
  return price ? `+${price} per meal` : PROTEINS[id].note;
}

function renderCustomise() {
  const host = document.getElementById("customiseBody");
  const em = document.getElementById("customiseSummary");
  const bOnly = breakfastOnly();
  const custom = state.menu === "custom";
  if (em) em.textContent = bOnly ? "Breakfast menu" : custom ? "Carb and protein choice" : "Chef's choice";

  let html = `
    <p class="field-label">Menu preference</p>
    <div class="opt-grid opt-grid-2 menu-grid">
      <label class="opt">
        <input type="radio" name="menu" value="chef" ${state.menu === "chef" ? "checked" : ""} />
        <span class="opt-body"><span class="opt-name">Chef's choice</span><span class="opt-sub">Thoughtfully curated weekly rotating menu.</span></span>
      </label>
      <label class="opt">
        <input type="radio" name="menu" value="custom" ${state.menu === "custom" ? "checked" : ""} />
        <span class="opt-body"><span class="opt-name">Customised menu</span><span class="opt-sub">Choose your preferred carbs and protein.</span></span>
      </label>
    </div>`;

  const note = hiddenNote();
  if (bOnly) {
    html += `<div class="rotating-note">Breakfast plans use our breakfast menu. Carb and protein selection applies to lunch and dinner.</div>`;
    if (note) html += `<p class="flag-note">${note}</p>`;
  } else if (custom) {
    html += `<p class="field-label">Carb base</p>${modeRow("carbMode", state.carbMode)}
      <div class="addon-list ing-list">${CARB_ORDER.filter(carbAvailable).map((id) => ingOption("carb", id, CARBS[id].name, CARBS[id].note, state.carbs.has(id), state.carbMode === "mix")).join("")}</div>`;
    html += `<p class="field-label">Protein source</p>${modeRow("proteinMode", state.proteinMode)}
      <div class="addon-list ing-list">${PROTEIN_ORDER.filter(proteinAvailable).map((id) => ingOption("protein", id, PROTEINS[id].name, proteinNote(id), state.proteins.has(id), state.proteinMode === "mix")).join("")}</div>`;
    if (note) html += `<p class="flag-note">${note}</p>`;
  } else {
    if (note) html += `<p class="flag-note">${note}</p>`;
    html += `<p class="hint">Our kitchen picks your carbs and protein each week. Switch to Customised menu to choose them yourself.</p>`;
  }
  host.innerHTML = html;
}

function renderExtraProtein() {
  const host = document.getElementById("extraProteinBody");
  const group = document.getElementById("extraProteinGroup");
  const show = state.segment === "standard";
  if (group) group.hidden = !show;
  if (!show) {
    host.innerHTML = "";
    return;
  }
  const list = EXTRA_PROTEINS.filter((e) => extraAvailable(e.id));
  const vegNote = state.pref === "veg"
    ? `<p class="flag-note">Extra protein add-ons for vegetarian customers are not open yet. We will add them once their costs are finalised.</p>`
    : "";
  host.innerHTML = `
    <p class="hint">Customise your meal further with additional protein portions. The charge is per meal.</p>
    <div class="addon-list ing-list extra-list">${list.map((e) => ingOption("extra", e.id, e.name, e.price ? `+${e.price} per meal` : "Included", state.extraProtein === e.id, false)).join("")}</div>
    ${vegNote}`;
}

function renderAddonOptions() {
  const host = document.getElementById("addonOptions");
  host.innerHTML = ADDONS.map((a) => {
    const off = addonBlocked(a);
    return `
      <label class="addon${off ? " is-off" : ""}">
        <input type="checkbox" name="addon" value="${a.id}" ${state.addons.has(a.id) && !off ? "checked" : ""} ${off ? "disabled" : ""} />
        <span class="addon-body">
          <span class="check" aria-hidden="true">${CHECK_SVG}</span>
          <span class="addon-text"><strong>${a.name}</strong><small>${off ? "Not available for your preference" : a.desc}</small></span>
          <span class="addon-price">${off ? "—" : `+${money(a.price)}/day`}</span>
        </span>
      </label>`;
  }).join("");
}

/* ---------- Summary ---------- */
function choiceRow(mode, set, defs) {
  if (mode === "single") {
    const def = defs[first(set)];
    return [def ? def.name : "", ""];
  }
  const names = [...set].map((id) => defs[id].name);
  return ["Mix and rotate", names.join(", ")];
}

function carbSummary() {
  if (state.carbMode === "mix") return `${choiceRow("mix", state.carbs, CARBS)[1]} (mix)`;
  const def = CARBS[first(state.carbs)];
  return def ? def.name : "";
}

function proteinSummary() {
  if (state.proteinMode === "mix") return `${choiceRow("mix", state.proteins, PROTEINS)[1]} (mix)`;
  const def = PROTEINS[first(state.proteins)];
  return def ? def.name : "";
}

function summaryRows(c) {
  const rows = [];
  const pct = Math.round(c.off * 100);
  const multi = c.lines.length > 1;
  const perLabel = multi ? "Average price per meal" : "Price per meal";

  if (c.custom) {
    rows.push({ label: "Carb & protein", value: `${carbSummary()} · ${proteinSummary()}` });
  }

  const baseAvg = round2(c.totalMeals ? c.baseTotal / c.totalMeals : 0);
  const discAvg = round2(c.totalMeals ? c.discountedBaseTotal / c.totalMeals : 0);
  const baseRow = {
    label: perLabel,
    value: money(discAvg),
    html: c.off ? `<s>${money(baseAvg)}</s> ${money(discAvg)}` : money(discAvg),
    sub: multi ? "Average for your meal times" : "",
    dialogSub: c.off && !multi ? `${money(baseAvg)} before discount` : "",
  };
  const extraCharges = c.surchargeTotal > 0 || c.extraPerMeal > 0;

  if (extraCharges) {
    rows.push({ ...baseRow, label: c.off ? `Base meal (${pct}% off)` : "Base meal" });
    if (c.surchargeTotal > 0) {
      const parts = [];
      if (c.chickenTotal > 0) parts.push(c.chickenDays < c.days ? `Chicken on ${c.chickenDays} of ${c.days} days` : "Chicken");
      if (c.paneerTotal > 0) parts.push("Paneer every day");
      if (c.eggsTotal > 0) parts.push("Eggs every day");
      rows.push({
        label: "Protein surcharge / meal",
        value: `+${money(round2(c.surchargePerMeal))}`,
        sub: `${parts.join(" · ")} · Subject to confirmation`,
      });
    }
    if (c.extraPerMeal > 0) {
      rows.push({
        label: "Additional protein",
        value: `+${money(c.extraPerMeal)}`,
        sub: `${c.extraDef.name} per meal`,
      });
    }
    rows.push({ label: perLabel, value: money(c.finalPerMeal) });
  } else {
    rows.push(baseRow);
  }

  rows.push({ label: "Total meals", value: String(c.totalMeals) });

  // A rotating menu is not confirmed. Do not assume that it has no surcharge.
  if (!c.custom && state.pref === "nonveg" && !breakfastOnly()) {
    rows.push({
      label: "Protein surcharge",
      value: "Subject to confirmation",
      sub: "Chicken may be served in the rotating menu.",
      cls: "warn",
    });
  }

  if (c.selectedAddons.length) {
    rows.push({
      label: "Daily extras",
      value: money(c.addonsTotal),
      sub: `${c.selectedAddons.map((a) => a.name).join(", ")} · ${money(c.addonsDaily)} per day`,
    });
  }

  const avoid = state.avoid.trim();
  if (avoid) rows.push({ label: "Ingredients to avoid", value: avoid });

  if (c.savings > 0) rows.push({ label: `Savings (${pct}% off)`, value: money(c.savings), cls: "save" });
  return rows;
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

/* Compact price lines for the Standard summary card. */
function cardLines(c) {
  const rows = [];
  const pct = Math.round(c.off * 100);
  c.lines.forEach((l) => {
    rows.push({ label: `${l.name} × ${c.days}`, value: money(round2(l.base * c.days)) });
  });
  if (c.discountTotal > 0) {
    rows.push({ label: `Discount (${pct}%)`, value: `− ${money(c.discountTotal)}`, cls: "discount" });
  }
  if (c.surchargeTotal > 0) {
    rows.push({ label: "Protein surcharge", value: `+ ${money(c.surchargeTotal)}` });
  }
  if (c.extraPerMeal > 0) {
    rows.push({ label: "Additional protein", value: `+ ${money(c.extraTotal)}` });
  }
  if (c.selectedAddons.length) {
    rows.push({ label: "Daily extras", value: `+ ${money(c.addonsTotal)}` });
  }
  // A rotating menu is not confirmed. Do not assume that it has no surcharge.
  if (pendingSurcharge(c)) {
    rows.push({ label: "Protein surcharge", value: "Pending", cls: "warn" });
  }
  return rows;
}

function pendingSurcharge(c) {
  return !c.custom && state.pref === "nonveg" && !breakfastOnly();
}

function renderSummary() {
  const host = document.getElementById("summary");
  if (!host) return;
  if (isConsult()) { host.innerHTML = ""; return; }
  const c = calc();
  const cta = ctaInfo();
  const rows = cardLines(c);
  const menu = breakfastOnly() ? "Breakfast menu" : c.custom ? "Customised" : "Chef's choice";
  const meals = `${c.totalMeals} ${c.totalMeals === 1 ? "meal" : "meals"}`;
  const pending = pendingSurcharge(c);
  const totalLabel = pending ? "Estimated price from · INR" : "Estimated price · INR";
  const perLine = `${money(c.finalPerMeal)}/meal${pending ? " + applicable surcharges" : ""}`;

  host.innerHTML = `
    <div class="summary-head">
      <h3 class="summary-title">${c.plan.name} · ${c.dur.label}</h3>
      <p class="summary-sub">${meals} · ${DIET_LABELS[state.pref]} · ${menu}</p>
    </div>
    <div class="summary-box">
      <ul class="summary-lines">
        ${rows
          .map(
            (r) => `
        <li>
          <span class="lbl">${esc(r.label)}</span>
          <span class="val ${r.cls || ""}">${esc(r.value)}</span>
        </li>`
          )
          .join("")}
      </ul>
      <div class="summary-total">
        <div class="summary-total-row">
          <span class="lbl">${totalLabel}</span>
          <span class="amt">${money(c.total)}</span>
        </div>
        <span class="summary-per">${perLine}</span>
      </div>
    </div>
    <button class="btn btn-primary" type="button" id="startPlanBtn" data-action="${cta.action}">${cta.label} <span aria-hidden="true">→</span></button>
    <p class="summary-foot">Final price confirmed before payment.</p>`;
}

/* ---------- Messages ---------- */
function menuText() {
  if (breakfastOnly()) return "Breakfast menu";
  return state.menu === "custom" ? "Customised" : "Chef's choice";
}

function carbText() {
  if (state.menu !== "custom" || breakfastOnly()) return "Chef's choice";
  return choiceRow(state.carbMode, state.carbs, CARBS).join(" · ");
}

function proteinText() {
  if (state.menu !== "custom" || breakfastOnly()) return "Chef's choice";
  return choiceRow(state.proteinMode, state.proteins, PROTEINS).join(" · ");
}

function planText() {
  const c = calc();
  const lines = [
    "Hi NutriCode, I want to start this plan:",
    `• Plan: ${c.plan.name}`,
    `• Duration: ${c.dur.label}${c.off ? ` (${Math.round(c.off * 100)}% off the base meal price)` : ""}`,
    `• Meal time: ${c.slot.short}`,
    `• Dietary preference: ${DIET_LABELS[state.pref]}`,
    `• Menu: ${menuText()}`,
  ];
  if (c.custom) {
    lines.push(`• Carb base: ${carbText()}`);
    lines.push(`• Protein source: ${proteinText()}`);
  }
  lines.push(`• Extra protein: ${c.extraDef.name}`);
  if (state.avoid.trim()) lines.push(`• Ingredients to avoid: ${state.avoid.trim()}`);
  if (c.selectedAddons.length) {
    lines.push(`• Daily extras: ${c.selectedAddons.map((a) => `${a.name} (${money(a.price)}/day)`).join(", ")}`);
  }
  const totalLabel = state.duration === "single" ? "Estimated order total" : "Estimated subscription total";
  lines.push(`• ${totalLabel}: ${money(c.total)} (${c.days} ${c.days === 1 ? "day" : "days"}, free delivery)`);
  lines.push("Please confirm delivery in my area and a start date.");
  return lines.join("\n");
}

function openBooking(location) {
  const c = calc();
  const dialog = document.getElementById("bookingDialog");
  const text = planText();
  requested = true;
  const eventName = state.duration === "single" ? "order_request_click" : state.duration === "trial" ? "trial_request_click" : "plan_request_click";
  track(eventName, {
    plan_segment: SEGMENT_EVENT_NAMES[state.segment],
    subscription_duration: c.dur.label,
    button_location: location || "summary_card",
  });

  document.getElementById("bookingTitle").textContent = `${c.plan.name} · ${c.dur.label}`;
  document.getElementById("bookingSummary").innerHTML = `
    ${summaryRows(c)
      .map(
        (r) =>
          `<div class="row"><span>${esc(r.label)}</span><span>${esc(r.value)}${r.dialogSub || r.sub ? ` <small>(${esc(r.dialogSub || r.sub)})</small>` : ""}</span></div>`
      )
      .join("")}
    <div class="row total"><span>Estimated total · INR</span><span>${money(c.total)}</span></div>`;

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

/* ---------- Consultation booking ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function todayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function dateLabel(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function timeLabel(hm) {
  const [h, m] = String(hm).split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hm;
  const ampm = h >= 12 ? "pm" : "am";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:${String(m).padStart(2, "0")} ${ampm}`;
}

function renderConsult() {
  const info = CONSULT[state.segment];
  if (!info) return;
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  set("consultTitle", info.name);
  set("consultTagline", info.tagline);
  set("consultCopy", info.copy);
  set("consultSegment", info.name);
  const pts = document.getElementById("consultPoints");
  if (pts) pts.innerHTML = info.points.map((p) => `<li>${esc(p)}</li>`).join("");
  const date = document.getElementById("consultDate");
  if (date) date.min = todayISO();
}

function readConsultForm() {
  const val = (id) => {
    const el = document.getElementById(id);
    return el ? String(el.value || "").trim() : "";
  };
  const name = val("consultName");
  let digits = val("consultMobile").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  const date = val("consultDate");
  const time = val("consultTime");
  if (name.length < 2) return { field: "consultName", error: "Enter your name." };
  if (!/^[6-9]\d{9}$/.test(digits)) return { field: "consultMobile", error: "Enter a valid 10-digit mobile number." };
  if (!date) return { field: "consultDate", error: "Choose a preferred date." };
  if (date < todayISO()) return { field: "consultDate", error: "Choose a date from today onwards." };
  if (!time) return { field: "consultTime", error: "Choose a preferred time." };
  const info = CONSULT[state.segment];
  return { ok: true, details: { plan: info ? info.name : PLANS[state.segment].name, name, mobile: digits, date, time } };
}

function consultText(d) {
  return [
    "Hi NutriCode, I want to book a free dietitian consultation.",
    `• Plan: ${d.plan}`,
    `• Name: ${d.name}`,
    `• Mobile: ${d.mobile}`,
    `• Preferred date: ${dateLabel(d.date)}`,
    `• Preferred time: ${timeLabel(d.time)}`,
    "Please confirm my consultation slot.",
  ].join("\n");
}

function callText() {
  return [
    "Hi NutriCode, I want to book a free 15-min dietitian consultation.",
    "Please share a time that suits me.",
  ].join("\n");
}

function submitConsult(location) {
  track("consultation_click", {
    plan_segment: SEGMENT_EVENT_NAMES[state.segment],
    button_location: location || "consult_form",
  });
  const res = readConsultForm();
  const err = document.getElementById("consultError");
  if (!res.ok) {
    if (err) { err.textContent = res.error; err.hidden = false; }
    const field = document.getElementById(res.field);
    if (field) {
      field.focus();
      if (field.scrollIntoView) field.scrollIntoView({ block: "center" });
    }
    return;
  }
  if (err) err.hidden = true;
  openConsultDialog(res.details);
}

function showCallDialog(text, title, note) {
  const dialog = document.getElementById("callDialog");
  const send = document.getElementById("callSend");
  const copy = document.getElementById("callCopy");
  const hint = document.getElementById("callHint");
  const titleEl = document.getElementById("callTitle");
  const noteEl = document.getElementById("callNote");
  if (titleEl) titleEl.textContent = title;
  if (noteEl) noteEl.textContent = note;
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

function openCall(location, silent) {
  requested = true;
  if (!silent) {
    track("consultation_click", {
      plan_segment: SEGMENT_EVENT_NAMES[state.segment],
      button_location: location || "builder",
    });
  }
  showCallDialog(callText(), "Book a free 15-min call", "A dietitian will call you and answer your questions. No payment now.");
}

function openConsultDialog(details) {
  requested = true;
  showCallDialog(consultText(details), "Confirm your consultation request", "Send your request on WhatsApp. We will confirm your slot. No payment now.");
}

function closeCall() {
  document.getElementById("callDialog").close();
}

/* ---------- Stages ---------- */
const STAGE_COUNT = 2;
let stage = 1;

function track(name, params) {
  if (typeof window.ncTrack === "function") window.ncTrack(name, params || {});
}

function updateSticky() {
  const total = document.getElementById("stickyTotal");
  if (!total) return;
  const meta = document.getElementById("stickyMeta");
  const btn = document.getElementById("stickyBtn");
  const label = document.getElementById("stickyLabel");
  if (isConsult()) {
    const info = CONSULT[state.segment];
    if (label) label.textContent = "Personalised plan";
    total.textContent = info ? info.name : "";
    if (meta) meta.textContent = "Free dietitian consultation";
    if (btn) btn.textContent = "Book free consultation";
    return;
  }
  const c = calc();
  if (label) label.textContent = "Estimated total";
  total.textContent = money(c.total);
  if (meta) meta.textContent = `${c.plan.name} · ${c.dur.label}`;
  if (btn) btn.textContent = stage === STAGE_COUNT ? ctaInfo().label : "Continue";
}

function setStage(n, opts) {
  stage = Math.min(STAGE_COUNT, Math.max(1, n));
  document.querySelectorAll(".stage").forEach((el) => {
    el.hidden = Number(el.dataset.stage) !== stage;
  });
  document.querySelectorAll("#stageTabs [data-stage]").forEach((b) => {
    const s = Number(b.dataset.stage);
    b.classList.toggle("is-active", s === stage);
    b.classList.toggle("is-done", s < stage);
    b.disabled = s > stage;
    b.setAttribute("aria-current", s === stage ? "step" : "false");
  });
  const back = document.getElementById("stageBack");
  const next = document.getElementById("stageNext");
  if (back) back.hidden = stage === 1;
  if (next) next.hidden = stage === STAGE_COUNT;
  updateSticky();
  if (!opts || !opts.silent) {
    const host = document.getElementById("stageTabs");
    if (host && host.scrollIntoView) host.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function goNext() {
  if (stage >= STAGE_COUNT) return;
  setStage(stage + 1);
}

/* ---------- Events ---------- */
function refresh() {
  sanitizeSelections();
  const consult = isConsult();
  const build = document.getElementById("build");
  if (build) build.classList.toggle("is-consult", consult);
  const panel = document.getElementById("consultPanel");
  if (panel) panel.hidden = !consult;
  renderSegmentOptions();
  if (consult) {
    renderConsult();
    renderSummary();
    updateSticky();
    return;
  }
  renderSlotOptions();
  renderDurationOptions();
  renderCustomise();
  renderExtraProtein();
  renderAddonOptions();
  renderSummary();
  updateSticky();
}

function handleChange(t) {
  switch (t.name) {
    case "segment":
      state.segment = t.value;
      break;
    case "duration":
      state.duration = t.value;
      break;
    case "slot":
      if (t.checked) state.slots.add(t.value);
      else state.slots.delete(t.value);
      if (!state.slots.size) state.slots.add(t.value);
      break;
    case "pref":
      state.pref = t.value;
      break;
    case "menu":
      state.menu = t.value;
      break;
    case "carbMode":
      state.carbMode = t.value;
      break;
    case "proteinMode":
      state.proteinMode = t.value;
      break;
    case "carb": {
      const id = t.value;
      if (!t.checked) {
        state.carbs.delete(id);
        if (!state.carbs.size) state.carbs.add(id);
      } else if (CARBS[id].exclusive) {
        state.carbs = new Set([id]);
      } else {
        state.carbs.delete("chef");
        if (state.carbMode === "single") state.carbs = new Set([id]);
        else state.carbs.add(id);
      }
      break;
    }
    case "protein": {
      const id = t.value;
      if (!t.checked) {
        state.proteins.delete(id);
        if (!state.proteins.size) state.proteins.add(id);
      } else if (PROTEINS[id].exclusive) {
        state.proteins = new Set([id]);
      } else {
        state.proteins.delete("chef");
        if (state.proteinMode === "single") state.proteins = new Set([id]);
        else state.proteins.add(id);
      }
      break;
    }
    case "extra":
      state.extraProtein = t.value;
      break;
    case "addon":
      if (t.checked) state.addons.add(t.value);
      else state.addons.delete(t.value);
      break;
    default:
      return false;
  }
  return true;
}

function bindEvents() {
  const controls = document.querySelector(".controls");

  controls.addEventListener("change", (e) => {
    const t = e.target;
    const prevCombo = slotInfo().short;
    if (!handleChange(t)) return;
    if (t.name === "segment") {
      track("plan_segment_selected", { plan_segment: SEGMENT_EVENT_NAMES[state.segment] });
    } else if (t.name === "duration") {
      track("subscription_duration_selected", {
        subscription_duration: DURATIONS[state.duration].label,
        plan_segment: SEGMENT_EVENT_NAMES[state.segment],
      });
    } else if (t.name === "slot") {
      const combo = slotInfo().short;
      if (combo !== prevCombo) {
        track("meal_combination_selected", {
          meal_combination: combo,
          plan_segment: SEGMENT_EVENT_NAMES[state.segment],
        });
      }
    }
    refresh();
  });

  controls.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "avoidInput") state.avoid = t.value;
    else if (isConsult()) {
      const err = document.getElementById("consultError");
      if (err) err.hidden = true;
      return;
    } else return;
    renderSummary();
    updateSticky();
  });

  const startPlan = (action, location) => {
    if (action === "consult" || action === "call") { openCall(location); return; }
    openBooking(location);
  };

  const consultForm = document.getElementById("consultForm");
  if (consultForm) consultForm.addEventListener("submit", (e) => {
    e.preventDefault();
    submitConsult();
  });
  const stdDietitianBtn = document.getElementById("stdDietitianBtn");
  if (stdDietitianBtn) stdDietitianBtn.addEventListener("click", () => openCall("standard_stage1"));

  const tabs = document.getElementById("stageTabs");
  if (tabs) {
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-stage]");
      if (!btn || btn.disabled) return;
      setStage(Number(btn.dataset.stage));
    });
  }
  const backBtn = document.getElementById("stageBack");
  const nextBtn = document.getElementById("stageNext");
  if (backBtn) backBtn.addEventListener("click", () => setStage(stage - 1));
  if (nextBtn) nextBtn.addEventListener("click", goNext);
  const stickyBtn = document.getElementById("stickyBtn");
  if (stickyBtn) stickyBtn.addEventListener("click", () => {
    if (isConsult()) { submitConsult("sticky_bar"); return; }
    if (stage < STAGE_COUNT) { goNext(); return; }
    startPlan(ctaInfo().action, "sticky_bar");
  });

  document.getElementById("summary").addEventListener("click", (e) => {
    const btn = e.target.closest("#startPlanBtn");
    if (!btn) return;
    startPlan(btn.dataset.action, "summary_card");
  });

  /* A lead is counted only when the customer presses the send button in the confirmation dialog.
   * The message text is never read or sent. */
  const bookingSend = document.getElementById("bookingSend");
  if (bookingSend) bookingSend.addEventListener("click", () => {
    const type = state.duration === "single" ? "order_request" : state.duration === "trial" ? "trial_request" : "plan_request";
    track("generate_lead", {
      enquiry_type: type,
      plan_segment: SEGMENT_EVENT_NAMES[state.segment],
      subscription_duration: DURATIONS[state.duration].label,
      button_location: "plan_dialog",
    });
  });
  const callSend = document.getElementById("callSend");
  if (callSend) callSend.addEventListener("click", () => {
    track("generate_lead", {
      enquiry_type: "consultation",
      plan_segment: SEGMENT_EVENT_NAMES[state.segment],
      button_location: "consult_dialog",
    });
  });

  document.getElementById("bookingClose").addEventListener("click", closeBooking);
  document.getElementById("bookingDialog").addEventListener("click", (e) => {
    if (e.target.id === "bookingDialog") closeBooking();
  });

  const callBtn = document.getElementById("callBtn");
  if (callBtn) callBtn.addEventListener("click", () => openCall("builder_call_row"));
  document.getElementById("callClose").addEventListener("click", closeCall);
  document.getElementById("callDialog").addEventListener("click", (e) => {
    if (e.target.id === "callDialog") closeCall();
  });

  ["headerCall", "heroCall", "bandCall"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openCall(id));
  });
}

/* ---------- Start ---------- */
const params = new URLSearchParams(window.location.search);
const segmentParam = params.get("segment");
if (segmentParam && PLANS[segmentParam]) state.segment = segmentParam;

refresh();
bindEvents();
if (document.getElementById("stageTabs")) {
  setStage(1, { silent: true });
}
if (params.get("consult") === "1") openCall("auto", true);
