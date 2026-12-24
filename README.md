# NutriCode

Personalised nutrition and lifestyle. **Decode Your Food.**

NutriCode connects nutrition science, expert guidance and everyday meals in one place. This repository holds the public website prototype. It is static: HTML, CSS and JavaScript only. It runs on GitHub Pages for demonstration and pilot enquiries.

## What is in this repository

```
NutriCode/
├── index.html        Homepage and plan builder
├── science.html      Our science page
├── programme.html    NutriCode 90 programme, commitment and rewards
├── about.html        About us page
├── styles.css        All styles (green and cream brand, responsive)
├── app.js            Plan builder logic, pricing, dialogs
├── privacy.html      Privacy notice
├── terms.html        Subscription terms, NutriCode 90 Commitment, rewards
├── assets/
│   ├── hero.jpg      Hero image
│   └── favicon.svg   Site icon
└── README.md
```

## What the site does

- Shows three nutrition plans: Standard, Premium and Organic Select.
- Shows our meals and nutrition, including an example Meal DNA card.
- Shows how it works: a simple Standard journey and a Premium and Organic Select journey.
- Presents the NutriCode 90 flagship program on a separate programme page, with its structure, the NutriCode 90 Commitment and NutriCode Rewards.
- Explains the NutriCode vision, mission and approach on a separate science page.
- Lets a customer build a meal plan with a live price: plan, duration, meal time, food preference, carb base, health goal, allergies and exclusions, extras.
- Books a free 15-min dietitian consultation and a meal plan through a dialog with "Copy message" (and WhatsApp send when a number is set).

## Plans and pricing (per meal, veg)

Prices are base rates (2-day trial). The 15-day plan takes 5% off every meal. The 28-day plan takes 10% off every meal. Each meal price is rounded to the nearest number that ends in 9 (for example 134 becomes 129 and 155 becomes 159). If a price is equally near to two such numbers, it rounds down.

| Meal | Plan | Base (2 days) | 15 days (−5%) | 28 days (−10%) |
| --- | --- | --- | --- | --- |
| Breakfast | Standard | 99 | 89 | 89 |
| Lunch | Standard | 199 | 189 | 179 |
| Dinner | Standard | 199 | 189 | 179 |
| Breakfast | Premium | 149 | 139 | 129 |
| Lunch | Premium | 379 | 359 | 339 |
| Dinner | Premium | 369 | 349 | 329 |
| Breakfast | Organic Select | 169 | 159 | 149 |
| Lunch | Organic Select | 429 | 409 | 389 |
| Dinner | Organic Select | 419 | 399 | 379 |

- Non-veg adds 40 per lunch or dinner (no discount on the 40).
- Delivery is free, subject to delivery-zone eligibility.
- Extra meals per day multiply the meal price.
- Daily extras are added for every day of the plan.
- Health goal guides the plan. Additional portions and customisations may affect pricing.
- Advanced nutrition goals are available only for Premium and Organic Select.
- Cards show the 28-day breakfast price: Standard from 89, Premium from 129, Organic Select from 149.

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

- Allergies are treated as a safety rule. The builder collects allergy and exclusion notes, and the kitchen must check them before confirmation. The site does not promise allergen-free meals.
- Meal DNA numbers are illustrative examples, not real nutrition data.
- Do not put customer health records, lab reports or secrets in this public repository.

## Limitations

GitHub Pages is static hosting. It is fine for this demo. Do not use it for real orders, payments or health records. Move to commercial hosting before launch. Real personalisation, accounts, reports, dashboards and dynamic ingredient pricing need a backend (for example PostgreSQL + Python, or Next.js) and are planned for later phases.
