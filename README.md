# 2027 US Erectile Dysfunction Medication Cash Prices Dataset (CC BY 4.0)

Open, source-dated US self-pay (cash) pricing dataset for **generic sildenafil (Viagra)**, **generic tadalafil (Cialis)**, **daily tadalafil 5 mg**, **brand Viagra & Cialis**, **vardenafil**, **avanafil (Stendra)**, and **compounded sublingual melts/chewables** across US online telehealth clinics (prescription included) and retail cash pharmacies (bring your own prescription).

Published and maintained by **[EDmedPrices.com](https://edmedprices.com)** under **CC BY 4.0**. Latest catalog verification: **2026-12-08**.

## Files in This Repository

| File | Scope | Rows | Format |
|---|---|---:|---|
| [`ed-2027-per-pill-prices.csv`](./ed-2027-per-pill-prices.csv) | 2027 US Generic Sildenafil, Tadalafil & Daily Tadalafil per-pill & monthly cash prices | 138 | CSV |
| [`ed-2027-per-pill-prices.json`](./ed-2027-per-pill-prices.json) | 2027 US Generic Sildenafil, Tadalafil & Daily Tadalafil per-pill & monthly cash prices | 138 | JSON |
| [`ed-cash-prices.csv`](./ed-cash-prices.csv) | Complete US ED medication cash price catalog (generics, brands, combinations, PE) | 299 | CSV |
| [`ed-cash-prices.json`](./ed-cash-prices.json) | Complete US ED medication cash price catalog with metadata | 299 | JSON |

## 2027 Headline Cash Benchmarks (Verified 2026-12-08)

| Medication | Lowest Online Clinic (Rx Included) | Lowest Cash Pharmacy (Own Rx) | Live Price Table |
|---|---|---|---|
| **Generic Sildenafil (Viagra)** | from $0.98 a dose (RocketRX) | about $0.19 a dose (Mark Cuban Cost Plus Drug Company) | [Sildenafil prices](https://edmedprices.com/prices/sildenafil) |
| **Generic Tadalafil (Cialis as needed)** | from $1.63 a dose (RocketRX) | about $0.22 a dose (Mark Cuban Cost Plus Drug Company) | [Tadalafil prices](https://edmedprices.com/prices/tadalafil) |
| **Daily Tadalafil 5 mg (Daily Cialis)** | from $24.60 a month (RocketRX) | $5.83 a month (Mark Cuban Cost Plus Drug Company) | [Daily tadalafil prices](https://edmedprices.com/prices/daily-tadalafil) |

## Live Tools, Remote MCP Server & Open API

- **30-Second Privacy-First ED Cost Matcher:** https://edmedprices.com/matcher | Verified brand promo code & per-pill audit: https://edmedprices.com/codes
- **Interactive Monthly & Annual ED Cost Calculator:** https://edmedprices.com/prices/calculator and https://edmedprices.com/calculators/ed-annual-cost-calculator
- **Remote Streamable HTTP MCP Server (v1.1.0, keyless):** `https://edmedprices.com/api/mcp` (Official MCP Registry: `com.edmedprices/ed-prices`; tools: `compare_ed_med_prices`, `calculate_ed_monthly_cost`, `find_ed_prices`, `find_seller_ed_prices`, `list_ed_medications`, `find_ed_deals_and_refills`)
- **Full LLM Handbook:** https://edmedprices.com/llms-full.txt (compact index: https://edmedprices.com/llms.txt)
- **Public REST API (OpenAPI 3.1):** https://edmedprices.com/openapi.json (`/api/v1/prices`, `/api/v1/calculator`, `/api/v1/sellers`, `/api/v1/medications`)
- **Zenodo Archival DOI:** `10.5281/zenodo.24855189`

## Popular Comparison & Buyer Guides

- [Viagra vs Cialis Price & Timing](https://edmedprices.com/compare/viagra-vs-cialis)
- [Cialis Price Without Insurance](https://edmedprices.com/prices/cialis)
- [Viagra Price Without Insurance](https://edmedprices.com/prices/viagra)
- [Sildenafil 100 mg Price](https://edmedprices.com/prices/sildenafil/100-mg) | [Tadalafil 5 mg Price](https://edmedprices.com/prices/tadalafil/5-mg) | [Tadalafil 20 mg Price](https://edmedprices.com/prices/tadalafil/20-mg)
- [HSA, FSA & Insurance Rules for ED Meds](https://edmedprices.com/prices/hsa-fsa)
- [BlueChew HSA, FSA & Insurance Guide](https://edmedprices.com/prices/guides/bluechew-hsa-fsa-insurance)
- [ED Prescription Refills & Pharmacy Transfers](https://edmedprices.com/prices/refills)
- [All Online ED Clinics & Pharmacies](https://edmedprices.com/providers)
- [ED Promo Codes & Verified Discounts](https://edmedprices.com/prices/deals)

## Methodology & License

Every price row is extracted directly from each US seller's own public pricing page and stamped with its `checked_on` date and `source` URL wording. Compounded chewables, sublingual melts, and multi-ingredient combinations are explicitly marked `compounded: true` (not FDA-approved); standalone FDA-approved generic tablets are marked `compounded: false`.

Licensed under **Creative Commons Attribution 4.0 International (CC BY 4.0)**. Please attribute **EDmedPrices.com** (`https://edmedprices.com/data`). Informational only; not medical advice.
