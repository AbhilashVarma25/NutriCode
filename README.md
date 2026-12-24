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

Prices are base rates per meal (2-day trial). The 15-day plan takes 5% off the meal total. The 28-day plan takes 10% off the meal total. The discount is rounded to the nearest rupee. Example: Premium veg lunch, 28 days: 379 × 28 = 10,612. 10% off is 1,061. Total = 9,551.

- Duration cards in the builder show the discounted meal total rounded to the nearest number that ends in 9, and the save line matches that total. Example, Standard veg lunch: 15 days shows 2,839 total and Save 146; 28 days shows 5,019 total and Save 553. The 2-day trial card shows the exact base price (no discount).
- The "Your plan" summary shows the exact numbers, not rounded: 199 × 28 = 5,572, save 557, total 5,015.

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

- Non-veg adds 40 per lunch or dinner. The plan discount applies to the full meal total.
- Daily extras are not discounted. They are added for every day of the plan.
- Delivery is free, subject to delivery-zone eligibility.
- Extra meals per day multiply the meal total.
- Health goal guides the plan. Additional portions and customisations may affect pricing.
- Advanced nutrition goals are available only for Premium and Organic Select.
- Cards show the 28-day breakfast rate, rounded down to a price that ends in 9: Standard from 89, Premium from 129, Organic Select from 149.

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
