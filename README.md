# EMI Calculator

A small loan EMI calculator built with React and TypeScript.

**Live demo:** https://zia1012.github.io/EMI-calculator/

## Features

- Inputs for loan amount (₹), annual interest rate (%) and tenure (months), each with a synced slider
- Inline validation; results are hidden until every field is valid
- Monthly EMI, total interest and total payable, in Indian number format (₹10,00,000)
- Principal vs. interest donut chart (pure CSS, no chart library)
- Responsive layout and accessible form controls (`label`, `aria-invalid`, `aria-describedby`)

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount
- `r` = monthly interest rate = annual rate ÷ 12 ÷ 100
- `n` = tenure in months

At 0% interest the formula divides by zero, so EMI = P ÷ n.
Total payable = EMI × n, and total interest = total payable − P.

## Validation rules

| Field         | Allowed values                |
| ------------- | ----------------------------- |
| Loan amount   | ₹1,000 to ₹10,00,00,000       |
| Interest rate | 0% to 30%                     |
| Tenure        | whole number, 1 to 360 months |

Empty and non-numeric values are rejected.

## Tech stack

React 19, TypeScript, Vite, plain CSS, Vitest + React Testing Library.

## Run locally

```bash
npm install
npm run dev     # start the dev server
npm test        # run unit and component tests
npm run build   # production build into dist/
```

## Project structure

```
src/
  lib/emi.ts                    EMI formula, validation, ₹ formatting
  lib/emi.test.ts               unit tests
  components/InputField.tsx     number input + slider + error message
  components/EmiCalculator.tsx  state, validation and results
  components/EmiCalculator.test.tsx
  App.tsx, main.tsx, index.css
```
