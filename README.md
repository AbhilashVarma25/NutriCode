# NutriCode

Personalised nutrition and lifestyle. **Decode Your Food.**

NutriCode connects nutrition science, expert guidance and everyday meals in one place. This repository holds the public website prototype. It is static: HTML, CSS and JavaScript only. It runs on GitHub Pages for demonstration and pilot enquiries.

## What is in this repository

```
NutriCode/
├── index.html        Homepage and plan builder
├── science.html      Our science page
├── about.html        About us page
├── styles.css        All styles (green and cream brand, responsive)
├── app.js            Plan builder logic, pricing, dialogs
├── privacy.html      Privacy notice
├── terms.html        Subscription terms
├── assets/
│   ├── hero.jpg      Hero image
│   └── favicon.svg   Site icon
└── README.md
```

## What the site does

- Shows three nutrition plans: Standard, Premium and Organic Select.
- Shows our meals and nutrition, including an example Meal DNA card.
- Shows how it works: a simple Standard journey and a Premium and Organic Select journey.
- Explains the NutriCode vision, mission and approach on a separate science page.
- Lets a customer build a Standard meal plan with a live price: plan, meal time, dietary preference, duration (single order, 2-day trial, 15 days, 28 days), menu preference (Chef's choice or customised carb and protein), extra protein, ingredients to avoid and daily extras.
- Shows a consultation flow for Premium and Organic Select: plan features and a short booking form (name, mobile number, preferred date and time, selected plan).
- Books a free 15-min dietitian consultation and a Standard meal plan through a dialog with "Copy message" (and WhatsApp send when a number is set).

## Plans and pricing

All prices are per meal and in INR. A single order and the 2-day trial take no discount. The 15-day plan takes 5% off the base meal price. The 28-day plan takes 10% off the base meal price. The discount applies to the base meal price only. Ingredient surcharges and extra protein charges are added after the discount. All prices live in the `PRICING` and `PLANS` blocks at the top of `app.js`.

| Meal | Plan | Base per meal |
| --- | --- | --- |
| Breakfast | Standard | 99 |
| Lunch | Standard | 199 |
| Dinner | Standard | 199 |
| Breakfast | Premium | 149 |
| Lunch | Premium | 379 |
| Dinner | Premium | 369 |
| Breakfast | Organic Select | 169 |
| Lunch | Organic Select | 429 |
| Dinner | Organic Select | 419 |

- Dietary preference (Vegetarian, Eggetarian, Non-veg) sets which proteins you can pick. It does not change the price.
- Protein surcharges per meal (lunch and dinner only). Standard: chicken breast, eggs as the one protein for all days, and paneer as the one protein for all days each +30. Premium: chicken, eggs for all days and paneer for all days each +50. Tofu, paneer and eggs in the rotating menu, soya chunks, lentils, rajma, chickpeas and chef's choice are included.
- Eggs and paneer add a surcharge only in "One for all days". In Mix and rotate, days split equally across the selected proteins. Chicken is charged only on the days it is served. Example: chicken + paneer over 28 days gives chicken on 14 days, so 30 × 14 = 420 on Standard (50 × 14 = 700 on Premium).
- Extra protein (Standard, per meal): 1 egg +12, 2 eggs +24, 3 eggs +35, 10 g chicken protein +35, 20 g +65, 30 g +99. Vegetarian plans show no extra protein add-ons yet.
- Organic Select: no ingredient surcharges in the builder. Its ingredient costs are confirmed separately. Extra protein the dietitian recommends is part of the confirmed plan price on Premium and Organic Select.
- Premium and Organic Select have no public calculator. The builder shows the plan features and a consultation booking form. Prices are finalised after the free consultation. The 5% and 10% subscription discounts still apply when the dietitian finalises an eligible Premium or Organic Select plan.
- Chef's choice on a non-veg Standard plan shows a "Protein surcharge: Subject to confirmation" row. The rotating menu is not confirmed, so the builder does not assume that it has no chicken surcharge.
- Daily extras are added for every day of the plan and are not discounted. The boiled egg extra is hidden for vegetarian plans.
- Delivery is free, subject to delivery-zone eligibility.
- Cards show the 28-day breakfast rate, rounded down to a price that ends in 9: Standard from 89, Premium from 129, Organic Select from 149.
- The plan builder and the duration cards show exact totals.

Example: Standard 28-day lunch with chicken every day: 199 × 28 = 5,572. 10% off is 557.20. Discounted base per meal is 179.10. Chicken adds 30, so the final price per meal is 209.10. Total = 209.10 × 28 = 5,854.80. Total subscription savings = 557.20.

Builder sequence for Standard: 1 Select plan (plan, meal timings, dietary preference, duration, ingredients to avoid), 2 Customise (menu preference, carb base, protein source, daily extras, extra protein). There is no separate Review step. Chef's choice hides the carb and protein lists. Breakfast-only plans use the breakfast menu. Standard offers meal preferences, not clinical diet plans. A customer with medical dietary needs is directed to a free dietitian consultation.

When a customer selects Premium or Organic Select, the meal builder steps hide and the consultation panel shows. The customer gives only name, mobile number, preferred date and time, and the selected plan. Standard selections stay in memory and come back when the customer switches back to Standard. Standard selections are never sent with a consultation request. No Premium or Organic Select price is calculated or shown.

## Setup

Open `index.html` in a browser, or run a small local server:

```
python -m http.server 5173
```

Then open `http://127.0.0.1:5173/`.

No build step and no dependencies are needed.

## Configuration

In `app.js`, set the business WhatsApp number with country code and no plus sign:

```js
const CONFIG = {
  whatsappNumber: "91XXXXXXXXXX",
};
```

When the number is empty, the dialogs hide the "Send on WhatsApp" button and show only "Copy message".

## How to edit

- **Prices, plan names, add-ons, goals, carb bases:** edit the constants at the top of `app.js`.
- **Rules and content:** edit `index.html`.
- **Look and layout:** edit `styles.css`. The brand uses `--green`, `--green-dark`, `--bg` and the Fraunces / Inter fonts.

## Safety notes

- The builder collects ingredient exclusion notes, and the kitchen must check them before confirmation. The site does not promise allergen-free meals.
- Meal DNA numbers are illustrative examples, not real nutrition data.
- Do not put customer health records, lab reports or secrets in this public repository.

## Limitations

GitHub Pages is static hosting. It is fine for this demo. Do not use it for real orders, payments or health records. Move to commercial hosting before launch. Real personalisation, accounts, reports, dashboards and dynamic ingredient pricing need a backend (for example PostgreSQL + Python, or Next.js) and are planned for later phases.

## Mobile-first site refresh

- `index.html` is the homepage: sticky header, short hero, Our Story preview, three plan cards, expandable Compare all features, compact What you get band, swipeable meal cards on mobile, How it works, Build my plan CTA, FAQ (top four questions, rest under "More questions"), footer with collapsible columns on mobile.
- `build.html` is the dedicated plan builder. It uses the same pricing engine in `app.js` and splits it into two stages: 1 Select plan (plan, meal timings, dietary preference, duration, ingredients to avoid), 2 Customise (meals, extras and extra protein). There is no separate Review step. The Standard summary is a dark green card: title (plan · duration), sub line (total meals · dietary preference · menu), a lighter rounded breakdown box with price lines (meal time × days, discount, protein surcharge, additional protein, daily extras; unconfirmed non-veg surcharge shows "Pending") and a divider, then a total row with the estimated price in INR on the right and the per-meal line under it, one dynamic white button with an arrow and the footer note "Final price confirmed before payment." Standard button labels: single order "Request my order", trial "Request my trial", 15 and 28 days "Request my plan". On screens up to 1020 px a sticky bottom bar shows the estimated total and the Continue or Request button. For Premium and Organic Select the meal builder hides, the consultation panel shows, and the sticky bar shows the plan name and "Book free consultation".
- Old `#build` links point to `build.html`. `Build my plan?segment=premium` preselects a plan. `?consult=1` opens the free consultation dialog.
- Nav labels: Our Science, Our Story (page `about.html`), Plans, FAQ, and a Build my plan button. "Free consultation" is a secondary button.
- `site.js` holds the mobile menu, mobile footer accordions, the analytics consent bar and the privacy-safe tracking helper `window.ncTrack(name, params)`. Google Analytics 4 (`G-HNECPV6VMV`) loads in the `<head>` of every page with consent denied by default. No analytics is sent until the visitor presses "Accept analytics". The choice is stored in `localStorage` as `ncAnalyticsConsent` and can be changed from the privacy notice page. Events: `build_plan_click`, `plan_segment_selected`, `subscription_duration_selected`, `meal_combination_selected`, `trial_request_click`, `plan_request_click`, `order_request_click`, `consultation_click`, `whatsapp_click`, `faq_open`, `instagram_click`, `generate_lead`. Safe parameters only: `plan_segment`, `subscription_duration`, `meal_combination`, `button_location`, `page_name`, `enquiry_type`, `faq_id`. Never add form text, phone numbers, names or health details.
- The builder does not ask for health conditions. It asks only for ingredients to avoid, which go only in the plan message.
- The illustrative nutrition profile moved from the homepage to `science.html`.
