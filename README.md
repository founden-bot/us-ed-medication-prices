# US Erectile Dysfunction Medication Cash Prices Dataset (CC BY 4.0)

Open, source-dated US self-pay (cash) pricing dataset for **generic sildenafil (Viagra)**, **generic tadalafil (Cialis)**, **daily tadalafil 5 mg**, **brand Viagra & Cialis**, **vardenafil**, **avanafil (Stendra)**, and **compounded sublingual melts/chewables** across 38 US online telehealth clinics (prescription included) and retail cash pharmacies (bring your own prescription).

Published and maintained by **[EDmedPrices.com](https://edmedprices.com)** under **CC BY 4.0**. Latest catalog verification: **2026-12-11**.

## Files in This Repository

| File | Scope | Format |
|---|---|---|
| [`ed-cash-prices.csv`](./ed-cash-prices.csv) | Complete US ED medication cash price catalog (293 verified offers across 38 sellers) | CSV |
| [`ed-cash-prices.json`](./ed-cash-prices.json) | Complete US ED medication cash price catalog with source URLs and read dates | JSON |
| [`ed-2027-per-pill-prices.csv`](./ed-2027-per-pill-prices.csv) | US Generic Sildenafil, Tadalafil & Daily Tadalafil per-pill & monthly cash snapshot | CSV |
| [`ed-2027-per-pill-prices.json`](./ed-2027-per-pill-prices.json) | US Generic Sildenafil, Tadalafil & Daily Tadalafil per-pill & monthly cash snapshot | JSON |

## Headline Cash Benchmarks (Verified 2026-12-11)

| Medication | Lowest Online Clinic (Rx Included) | Lowest Cash Pharmacy (Own Rx) | Live Price Table |
|---|---|---|---|
| **Generic Sildenafil (Viagra)** | from $0.98 a dose (RocketRX); $1.60/dose (Strut Health) | about $0.19 a dose (Mark Cuban Cost Plus Drug Company) | [Sildenafil prices](https://edmedprices.com/prices/sildenafil) |
| **Generic Tadalafil (Cialis as needed)** | from $1.63 a dose (RocketRX); $2.54/dose (Wellorithm) | about $0.22 a dose (Mark Cuban Cost Plus Drug Company) | [Tadalafil prices](https://edmedprices.com/prices/tadalafil) |
| **Daily Tadalafil 5 mg (Daily Cialis)** | from $35/month (Hank); $40/month (Hims) | $5.83 a month (Mark Cuban Cost Plus Drug Company) | [Daily tadalafil prices](https://edmedprices.com/prices/daily-tadalafil) |

## Live API, Remote MCP Server & Open Data

- **AI Price Search & Interactive Comparison Board:** https://edmedprices.com/
- **Remote Streamable HTTP MCP Server (v1.14.0, 17 read-only tools, keyless):** `https://edmedprices.com/api/mcp` (Official MCP Registry: `com.edmedprices/ed-prices`; setup guide: https://edmedprices.com/assistants)
- **Public REST API (OpenAPI 3.1, keyless):** https://edmedprices.com/openapi.json (`/api/v1/prices`, `/api/v1/sellers`, `/api/v1/medications`, `/api/v1/calculator`)
- **Full LLM Handbook:** https://edmedprices.com/llms-full.txt (compact index: https://edmedprices.com/llms.txt)
- **Bulk CSV/JSON Downloads & Embeddable Widget:** https://edmedprices.com/data
- **Zenodo Archival DOI:** `10.5281/zenodo.24855189`

## Current Canonical Comparison & Buyer Pages

- [Viagra vs Cialis Price & Timing](https://edmedprices.com/compare/sildenafil-vs-tadalafil)
- [Cialis Price Without Insurance](https://edmedprices.com/prices/cialis)
- [Viagra Price Without Insurance](https://edmedprices.com/prices/viagra)
- [Sildenafil 100 mg Price](https://edmedprices.com/prices/sildenafil/100-mg) | [Tadalafil 5 mg Price](https://edmedprices.com/prices/tadalafil/5-mg) | [Tadalafil 20 mg Price](https://edmedprices.com/prices/tadalafil/20-mg)
- [HSA, FSA & Insurance Rules for ED Meds & BlueChew](https://edmedprices.com/prices/hsa-fsa)
- [ED Prescription Refills & Pharmacy Transfers](https://edmedprices.com/prices/refills)
- [All 38 Online ED Clinics & Pharmacies](https://edmedprices.com/providers)
- [ED Promo Codes & Verified Discounts](https://edmedprices.com/prices/deals)

## Sellers in This Dataset

Each seller below links to its live price page on EDmedPrices.com, which lists every one of its offers in the dataset with the day it was read on the seller's own site.

| Seller | What it is | Medicines priced |
|---|---|---|
| [Amazon Pharmacy](https://edmedprices.com/providers/amazon-pharmacy) | Cash pharmacy (bring your own prescription) | sildenafil, tadalafil, daily tadalafil |
| [ARSYNL Rx](https://edmedprices.com/providers/arsynl-rx) | Online clinic (prescription included) | sildenafil, daily tadalafil, tadalafil |
| [BiltRx](https://edmedprices.com/providers/biltrx) | Online clinic (prescription included) | sildenafil, tadalafil |
| [Blink Health](https://edmedprices.com/providers/blink-health) | Cash pharmacy (bring your own prescription) | sildenafil, tadalafil, daily tadalafil, vardenafil |
| [BlueChew](https://edmedprices.com/providers/bluechew) | Online clinic (prescription included) | combination products, sildenafil, daily tadalafil |
| [Bodybuilding.com Health+](https://edmedprices.com/providers/bbhealthplus) | Online clinic (prescription included) | combination products |
| [BraveRX](https://edmedprices.com/providers/braverx) | Online clinic (prescription included) | combination products |
| [CoreAge Rx](https://edmedprices.com/providers/coreage-rx) | Online clinic (prescription included) | combination products |
| [Costco Pharmacy (Member Value Pricing)](https://edmedprices.com/providers/costco-pharmacy) | Cash pharmacy (bring your own prescription) | sildenafil, vardenafil, tadalafil, daily tadalafil |
| [Direct Meds](https://edmedprices.com/providers/direct-meds) | Online clinic (prescription included) | combination products |
| [DudeMeds](https://edmedprices.com/providers/dudemeds) | Online clinic (prescription included) | combination products, sildenafil, tadalafil |
| [Eroxon (Futura Medical)](https://edmedprices.com/providers/eroxon) | Sold without a prescription | ED gel |
| [Gala Health](https://edmedprices.com/providers/gala-health) | Online clinic (prescription included) | combination products, daily tadalafil |
| [GoodRx Care](https://edmedprices.com/providers/goodrx-care) | Online clinic (prescription included) | sildenafil, tadalafil |
| [Hank (MyDrHank)](https://edmedprices.com/providers/mydrhank) | Online clinic (prescription included) | daily tadalafil, sildenafil, tadalafil, combination products |
| [HealthRX](https://edmedprices.com/providers/healthrx) | Online clinic (prescription included) | sildenafil, tadalafil, daily tadalafil, combination products |
| [HealthyMale](https://edmedprices.com/providers/healthymale) | Online clinic (prescription included) | sildenafil, combination products, sertraline (for premature ejaculation), vardenafil, avanafil, tadalafil |
| [Helimeds](https://edmedprices.com/providers/helimeds) | Online clinic (prescription included) | sildenafil, daily tadalafil |
| [Henry Meds](https://edmedprices.com/providers/henry-meds) | Online clinic (prescription included) | sildenafil, tadalafil, combination products |
| [Hims](https://edmedprices.com/providers/hims) | Online clinic (prescription included) | sildenafil, daily tadalafil, tadalafil, combination products |
| [Hone Health](https://edmedprices.com/providers/hone-health) | Online clinic (prescription included) | tadalafil, sildenafil |
| [Lemonaid Health](https://edmedprices.com/providers/lemonaid) | Online clinic (prescription included) | sildenafil |
| [MangoRx](https://edmedprices.com/providers/mangorx) | Online clinic (prescription included) | sildenafil, tadalafil, combination products |
| [Mark Cuban Cost Plus Drug Company](https://edmedprices.com/providers/cost-plus-drugs) | Cash pharmacy (bring your own prescription) | sildenafil, vardenafil, tadalafil, daily tadalafil |
| [Maximus](https://edmedprices.com/providers/maximus) | Online clinic (prescription included) | combination products, sildenafil, tadalafil, vardenafil |
| [MEDVi](https://edmedprices.com/providers/medvi) | Online clinic (prescription included) | combination products |
| [Oak](https://edmedprices.com/providers/oak-health) | Online clinic (prescription included) | combination products, sildenafil, tadalafil, daily tadalafil |
| [PeterMD](https://edmedprices.com/providers/petermd) | Online clinic (prescription included) | sildenafil, tadalafil |
| [Pill Pals](https://edmedprices.com/providers/pill-pals) | Cash pharmacy (bring your own prescription) | sildenafil, daily tadalafil, tadalafil |
| [Promescent](https://edmedprices.com/providers/promescent) | Sold without a prescription | lidocaine delay spray |
| [ProvnRx](https://edmedprices.com/providers/provnrx) | Online clinic (prescription included) | combination products, tadalafil, sildenafil |
| [Rex MD](https://edmedprices.com/providers/rexmd) | Online clinic (prescription included) | sildenafil, tadalafil, daily tadalafil |
| [Ro](https://edmedprices.com/providers/ro) | Online clinic (prescription included) | daily tadalafil, sildenafil, combination products, tadalafil |
| [RocketRX](https://edmedprices.com/providers/rocketrx) | Online clinic (prescription included) | sildenafil, tadalafil, combination products, daily tadalafil |
| [Rodeo Meds](https://edmedprices.com/providers/rodeo-meds) | Online clinic (prescription included) | combination products |
| [Rugiet](https://edmedprices.com/providers/rugiet) | Online clinic (prescription included) | combination products |
| [RxSpan MD](https://edmedprices.com/providers/rxspanmd) | Online clinic (prescription included) | sildenafil, combination products |
| [Shed](https://edmedprices.com/providers/shed) | Online clinic (prescription included) | vardenafil |
| [Strut Health](https://edmedprices.com/providers/strut-health) | Online clinic (prescription included) | tadalafil, paroxetine (for premature ejaculation), sildenafil, combination products |
| [Surna Health](https://edmedprices.com/providers/surna-health) | Online clinic (prescription included) | combination products, sildenafil, tadalafil, daily tadalafil |
| [Taurus Meds](https://edmedprices.com/providers/taurus-meds) | Online clinic (prescription included) | combination products |
| [Vital Step](https://edmedprices.com/providers/vital-step) | Online clinic (prescription included) | combination products, daily tadalafil, sildenafil, tadalafil |
| [Wellorithm](https://edmedprices.com/providers/wellorithm) | Online clinic (prescription included) | tadalafil |

## Methodology & License

Every row is read directly from the seller's own public website and stamped with its source URL, read date, and FDA approval status (brand, FDA-approved generic, compounded, or OTC). Published under **CC BY 4.0** by O-mega Enterprise, Inc. (EDmedPrices.com).
