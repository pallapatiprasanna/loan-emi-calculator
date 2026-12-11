# Loan EMI Calculator

A responsive React calculator for monthly loan instalments, total interest, and total payment. It runs entirely in the browser.

## Technologies

React, JavaScript, CSS, and Vite.

## Features

- Controlled inputs for loan amount, annual interest rate, and tenure in months
- Validation for required, finite, positive, and whole-month values
- Reducing-balance EMI calculation, including 0% interest
- Indian rupee formatting and a responsive summary
- Reset clears inputs, errors, and results

## Formula

For principal `P`, monthly rate `R = annual rate / 1200`, and tenure `N` months:

`EMI = P × R / (1 − (1 + R)^−N)`

`Total payment = EMI × N`; `Total interest = total payment − P`.

At 0% interest, `EMI = P / N`. Calculations retain full precision until display.

## Run locally

Install Node.js 20.19+ (or 22.12+), then run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Use `npm run build` to create a production build.

## Author

Add your name and contact details before submitting.
