# Loan EMI Calculator
A responsive React + Vite component that calculates monthly loan instalments, total interest and total repayment in INR as inputs change.

## Run locally
Requires Node.js 18+ (Node 22 recommended).
```sh
npm install
npm run dev
```
Open the local URL printed by Vite. Run `npm test` for calculation tests and `npm run build` for a production build.

## Calculation
EMI = P × r × (1+r)^n / ((1+r)^n − 1), where P is principal, r is annual percentage rate / 1200, and n is tenure in years × 12. For zero interest, EMI = P/n. Total repayment = EMI × n; total interest = total repayment − P. Calculations retain full precision until display.

Inputs accept ₹0.01–₹100 crore, 0–100% annual interest, and 1–50 whole years. Invalid or empty inputs suppress results and show inline errors. Assumes fixed-rate monthly payments without fees or taxes.

## Structure
- `src/LoanCalculator.jsx`: reusable React UI
- `src/emi.js`: validation and calculation
- `src/emi.test.js`: unit tests
- `src/style.css`: responsive styles

Example: ₹5,00,000 at 8.5% for 5 years gives ₹10,258.27 monthly EMI and ₹1,15,495.94 total interest.
