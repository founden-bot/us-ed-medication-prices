# US Erectile Dysfunction Medication Cash Prices (Open Dataset, CC BY 4.0)

Verified US self-pay prices for prescription erectile dysfunction medications across **46 priced online telehealth clinics and cash pharmacies** (**326 verified quotes**, updated **December 14, 2026**), maintained by **[EDmedPrices.com](https://edmedprices.com/)**.

## Permanent DOI Archives (Zenodo, CC BY 4.0)
- **Latest Verified Dataset (Dec 14, 2026, 326 quotes, 46 sellers):** [doi:10.5281/zenodo.25198388](https://zenodo.org/records/25198388)
- **Full Verified Dataset (Dec 12, 2026, 317 quotes):** [doi:10.5281/zenodo.25139337](https://zenodo.org/records/25139337)
- **US Telehealth vs. Cash Pharmacy Benchmark Tables:** [doi:10.5281/zenodo.25139341](https://zenodo.org/records/25139341)
- **OpenAPI 3.1 & Remote MCP Server Specification (v1.14.0):** [doi:10.5281/zenodo.25139343](https://zenodo.org/records/25139343)
- **Initial December 2026 Release:** [doi:10.5281/zenodo.24855189](https://zenodo.org/records/24855189)
- **US ED Telehealth Seller Terms (Dec 14, 2026, 234 quotes, 51 sellers: cancellation, visit fees, shipping, states, HSA/FSA):** [doi:10.5281/zenodo.25199489](https://zenodo.org/records/25199489), live at [edmedprices.com/data](https://edmedprices.com/data)

## December 14, 2026 Price Benchmarks

| Medication | Online Clinic Low (Rx Included) | Clinic Median | Cash Pharmacy Low (Rx Required) | Live Comparison |
|---|---:|---:|---:|---|
| Sildenafil (generic Viagra) | $0.98/dose (RocketRX); $1.60/dose (Strut) | $5.00/dose | $0.06/dose (DiRx); $0.19/dose (Cost Plus Drugs) | [edmedprices.com/prices/sildenafil](https://edmedprices.com/prices/sildenafil) |
| Tadalafil As-Needed (generic Cialis) | $1.63/dose (RocketRX, Surna); $2.40/dose (Strut) | $6.38/dose | $0.22/dose (Cost Plus Drugs) | [edmedprices.com/prices/tadalafil](https://edmedprices.com/prices/tadalafil) |
| Daily Tadalafil 5 mg | $24.60/mo (RocketRX); $35/mo (Hank); $40/mo (Hims) | $62.00/mo | $3.00/mo (DiRx 5 mg); $5.83/mo (Cost Plus Drugs) | [edmedprices.com/prices/daily-tadalafil](https://edmedprices.com/prices/daily-tadalafil) |
| Vardenafil (generic Levitra) | $11.88/dose (Shed compounded) | $14.21/dose | $1.62/dose (Cost Plus Drugs) | [edmedprices.com/prices/vardenafil](https://edmedprices.com/prices/vardenafil) |
| Avanafil (generic Stendra) | $59.00/dose (HealthyMale Camber 200 mg) | $64.50/dose | N/A | [edmedprices.com/prices/avanafil](https://edmedprices.com/prices/avanafil) |
| Compounded ED Chews & Combos | $1.97/dose (Vital Step Epiq Chew) | $11.45/dose | N/A | [edmedprices.com/prices](https://edmedprices.com/prices) |

## Live Open Data, Public API & Remote MCP Server
- **Interactive Comparison & AI Search:** https://edmedprices.com/
- **Open Data Portal (CSV & JSON):** https://edmedprices.com/data
- **Keyless JSON API:** https://edmedprices.com/api/v1/prices
- **Remote HTTP MCP Server (`com.edmedprices/ed-prices`):** https://edmedprices.com/assistants
- **Python & TypeScript OpenAPI SDK:** https://github.com/founden-bot/edmedprices-openapi-sdk
- **HSA / FSA Clinic Eligibility:** https://edmedprices.com/prices/hsa-fsa
- **Sildenafil vs. Tadalafil Comparison:** https://edmedprices.com/compare/sildenafil-vs-tadalafil

## License & Citation
CC BY 4.0. Credit: *EDmedPrices.com (2026). US Erectile Dysfunction Medication Cash Prices Dataset. https://edmedprices.com/data*

## Permanent DOI Archives & Open-Data Citations (December 12, 2026)

All benchmark tables and medication cohorts are archived under **CC BY 4.0** with permanent DataCite DOIs on Zenodo and mirrored on Harvard Dataverse:

| Archive | Permanent DOI / URL | Scope |
|---|---|---|
| Full US ED Cash-Price Dataset | [doi:10.5281/zenodo.25139337](https://zenodo.org/records/25139337) | 317 quotes across 43 priced US clinics & cash pharmacies |
| Clinic vs. Cash Pharmacy Benchmarks | [doi:10.5281/zenodo.25139341](https://zenodo.org/records/25139341) | Median & low clinic vs. pharmacy per-dose & monthly tables |
| OpenAPI 3.1 & Remote MCP Schema | [doi:10.5281/zenodo.25139343](https://zenodo.org/records/25139343) | Keyless REST API & 17-tool Remote MCP specification |
| Generic Sildenafil (Viagra) Cohort | [doi:10.5281/zenodo.25139452](https://zenodo.org/records/25139452) | 94 quotes across 25 mg, 50 mg, and 100 mg strengths |
| Generic Tadalafil & Daily 5 mg Cohort | [doi:10.5281/zenodo.25139473](https://zenodo.org/records/25139473) | 96 quotes across daily monthly plans and as-needed doses |
| Vardenafil, Avanafil & Compounded Cohort | [doi:10.5281/zenodo.25139477](https://zenodo.org/records/25139477) | 117 quotes across second-line generics and compounded chews |
| US ED Sellers Directory (47 Sellers) | [doi:10.5281/zenodo.25139778](https://zenodo.org/records/25139778) | Telehealth clinics, compounders, cash pharmacies & makers |
| Shipping Speed & Promotions Archive | [doi:10.5281/zenodo.25139786](https://zenodo.org/records/25139786) | Same-day pickup, expedited shipping & verified promos |
| State Availability, Refills & Cancellations | [doi:10.5281/zenodo.25139870](https://zenodo.org/records/25139870) | State telehealth rules, Rx transfer & cancellation policies |
| FDA DailyMed Label & Pricing Index | [doi:10.5281/zenodo.25139872](https://zenodo.org/records/25139872) | DailyMed clinical reference paired with December 2026 cash prices |
| Harvard Dataverse Collection | [dataverse.harvard.edu/dataverse/edmedprices](https://dataverse.harvard.edu/dataverse/edmedprices) | Public Dataverse research collection |
| Python & TypeScript OpenAPI SDK | [github.com/founden-bot/edmedprices-openapi-sdk](https://github.com/founden-bot/edmedprices-openapi-sdk) | Zero-dependency client SDK & GitHub Pages docs |
| Open-Data Research Publications | [dev.to/edmedprices](https://dev.to/edmedprices) & [edmedprices.hashnode.dev](https://edmedprices.hashnode.dev) | Medication, HSA/FSA, shipping & refill benchmark studies |

## 2027 Cash-Price Benchmark Reports (16 Permanent DOI Editions)

Sixteen standalone 2027 ED cash-price benchmark reports (PDF + CSV + JSON, CC BY 4.0) with permanent Zenodo DOIs are indexed in **[benchmarks.md](https://founden-bot.github.io/us-ed-medication-prices/benchmarks.html)**, covering generic sildenafil, generic tadalafil, daily 5 mg tadalafil, brand Viagra and Cialis cash gaps, vardenafil/avanafil, telehealth visit fees, cash pharmacies vs. telehealth, 90-day bulk pricing, 50-state telehealth coverage, clinic coupons, cancellation policies, and Hims vs. Ro vs. BlueChew.

## Additional Verified Guides (December 14, 2026)

- [Websites That Compare ED Medication Prices](https://edmedprices.com/ed-price-comparison-sites)
- [Stendra & Generic Avanafil Cash Prices (Brand vs FDA-Approved Generic)](https://edmedprices.com/prices/avanafil)
- [Verified ED Promo Codes & Deals](https://edmedprices.com/prices/deals)
- [Strut Health Legitimacy Record & Verified ED Prices](https://edmedprices.com/providers/strut-health/legit)

> Some of the links on EDmedPrices.com are from our partners. We might earn a commission if you click one. Informational only, not medical advice.

## Verified Public Mirrors & December 14, 2026 Benchmarks

- **Internet Archive (CC BY 4.0 Mirror):** [edmedprices-2027-us-ed-prices-v1](https://archive.org/details/edmedprices-2027-us-ed-prices-v1)
- **December 14, 2026 Technical Benchmark (Dev.to):** [US Online ED Clinic Public Records & Generic Stendra (ANDA 209266) Cash-Price Dataset](https://dev.to/edmedprices/us-online-ed-clinic-public-records-generic-stendra-anda-209266-dec-14-2026-cash-price-dataset-474n)
- **HSA/FSA Eligible US ED Clinics (13 Verified Sellers, led by FDA-approved generic from $2.54/dose):** https://edmedprices.com/prices/hsa-fsa
- **Viagra vs Cialis Cash-Price & Label Comparison:** https://edmedprices.com/compare/sildenafil-vs-tadalafil
## New on EDmedPrices.com (December 14, 2026)

Each answer quotes the seller's own page with the day it was read:

- [How to cancel a Hims ED subscription](https://edmedprices.com/providers/hims/cancel): Hims's help page asks for action at least 48 hours before the next order date, through the account's Subscriptions tab.
- [How to cancel Lemonaid Health](https://edmedprices.com/providers/lemonaid/cancel): in the account hub or by phone, before the next billing period.
- [DirectMax vs Rugiet Ready](https://edmedprices.com/providers/compare/direct-meds-vs-rugiet): both are compounded sublinguals of sildenafil, tadalafil and apomorphine; price per dose at each.
- [Direct Meds DirectMax prices and ingredients](https://edmedprices.com/providers/direct-meds)
- [Seller terms open data (CSV)](https://edmedprices.com/data/ed-seller-terms.csv): every seller's own words on visit fees, cancellation, shipping, states served and HSA/FSA, one row per seller and topic.

## Live MCP Connector (Updated 2026-12-14)

[![EDmedPrices.com MCP connector](https://glama.ai/mcp/connectors/com.edmedprices/ed-prices/badges/score.svg)](https://glama.ai/mcp/connectors/com.edmedprices/ed-prices)

Query this dataset live from Claude, ChatGPT, Perplexity, or any MCP client via `https://edmedprices.com/api/mcp` (17 read-only tools, no API key required; listed on [Glama](https://glama.ai/mcp/connectors/com.edmedprices/ed-prices) and [tolkonepiu/best-of-mcp-servers](https://github.com/tolkonepiu/best-of-mcp-servers)).

## What the prices show

The [December 2026 study of clinic and pharmacy prices](https://founden-bot.github.io/us-ed-treatment-price-study-2027/) compares one lowest advertised dose price per seller. For generic sildenafil, the median at clinics was $2.25 versus $0.23 at pharmacies, a ratio of 9.8. For as-needed generic tadalafil, the corresponding figures were $2.54 and $0.43, a ratio of 5.9. Separate fees are excluded.

The [refill study](https://founden-bot.github.io/us-ed-refill-costs/) compares three monthly orders with one three-month agreement for the same product and dose count. Download the [matched data and verification script](https://github.com/founden-bot/us-ed-refill-costs) to recalculate the differences.
