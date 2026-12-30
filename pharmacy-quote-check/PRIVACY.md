# Privacy Policy — ED Pharmacy Quote vs. Online Price Check

**Operator:** O-mega Enterprise, Inc. (EDmedPrices.com)
**Last updated:** December 30, 2026

## No Personal or Health Data Collected

**ED Pharmacy Quote vs. Online Price Check** (Firefox Add-on, browser userscript, and static web comparator) does **not** collect, store, sell, or transmit any personal data, health information, prescription numbers, pharmacy receipts, or browsing history.

### What stays strictly on your device
- Your quoted pharmacy dollar total
- Your pharmacy name or receipt details
- Whether you have active refills or need a prescription renewal visit
- Any tabs or pages you view in your browser

### What network request the tool makes
When you select a medication and strength (or click compare), the tool sends a read-only `GET` request to the public CC BY 4.0 cash-price endpoint `https://edmedprices.com/api/v1/calculator` containing only:
- Generic medication key (e.g., `sildenafil`, `tadalafil`, `daily-tadalafil`, `vardenafil`, `avanafil`)
- Strength in mg (e.g., `100`, `20`, `5`)
- Tablet count (e.g., `30`)
- FDA-approved generic filter (`true` / `false`)
- Optional 2-letter US state code (only if you choose one)

No cookies, user IDs, accounts, or analytics scripts are included in the extension or userscript.

### Contact
Questions about privacy or source verification: `hello@edmedprices.com` or https://edmedprices.com/contact
