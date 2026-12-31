# Privacy Guarantee: ED Telehealth Renewal & Clinic Switch Checker

- **Zero personal health data collected or transmitted.** Your current clinic selection, renewal dollar amount, pill count, next billing date, and US state remain strictly inside your browser memory.
- **Public pricing lookup only.** The page optionally fetches public, anonymous medication price lists from `https://edmedprices.com/api/v1/prices` using only the generic medication category (`sildenafil`, `tadalafil`, or `daily-tadalafil`).
- **Userscript scope.** The companion Greasy Fork userscript (`ed-telehealth-switch-check.user.js`) runs strictly on public pricing, FAQ, and cancellation help pages of major US ED telehealth sites and explicitly excludes `/checkout`, `/cart`, `/patient`, `/intake`, `/medical`, `/orders`, and `/account` URLs. It never reads form fields, cookies, or login state.
- **Source & license.** Maintained by EDmedPrices.com (O-mega Enterprise, Inc.). Public price data published under CC BY 4.0.
