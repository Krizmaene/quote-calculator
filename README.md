# Quote Calculator

A small web page where a salesperson picks products and quantities, sees a running total, and saves quotes to a list.

**Live link:** https://quote-calculator-liart.vercel.app/

## How to run

```
git clone https://github.com/Krizmaene/quote-calculator.git
cd quote-calculator
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173).

To run the tests for the discount rule:

```
node --test src/utils/pricing.test.js
```

## Features

- Pick quantities for each product and see line totals and a running total.
- Orders of 100 or more units of one product get 10% off that line.
- Save a quote and view saved quotes in a list (kept after refresh).

## Decisions I made

- **Discount is per line, not per order.** 60 notebooks plus 60 pens get no discount, because neither product reaches 100 on its own.
- **The rule lives in one function** (`getLineTotal` in `src/utils/pricing.js`) with named constants, so it is easy to read, test, and change.
- **Tests cover the edge:** 99 units (no discount) versus exactly 100 units (discount).
- **Totals are calculated during render**, not stored in state, so they cannot go out of sync with the quantities.
- **The input keeps the raw text**, and a helper turns it into a safe whole number. Negative, empty, or invalid input becomes 0.
- **Saved quotes store a snapshot** of names, prices, and totals, so changing a price later does not rewrite old quotes.
- **Save is disabled** when the quote is empty.
- **Products are a hardcoded list** (`src/data/products.js`) to keep the exercise simple.
- **Saved quotes use localStorage** through a small custom hook (`useLocalStorage`), so there is no backend to set up.

## What I would do next

- Move products and saved quotes to a real database (for example Supabase) so quotes are shared across devices and users.
- Add customer name and notes to each quote, plus delete and edit for saved quotes.
- Add component tests for the form and saved list, not only the pricing function.
- Show the discount amount separately, and let the business change the discount rule without editing code.
- Improve styling and accessibility (labels for inputs, keyboard focus).

## Where AI helped

- I used Claude to plan the structure, suggest the pricing function and tests, and draft the first version of the components.
- I ran the app myself and checked the rules by hand: 5 units, 99 vs. 100 units, negative input, and two products at 60 units each.