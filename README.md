# US erectile dysfunction (ED) medication cash prices

What US online clinics, cash pharmacies and makers charge for erectile dysfunction medicine: generic sildenafil (Viagra) and tadalafil (Cialis, as needed and daily), vardenafil (Levitra), avanafil (Stendra), brand Viagra and Cialis, and the compounded chews and combinations clinics sell. Every price is read on the seller's own page, quoted in its own words and dated, and worked out per dose (per month for daily tadalafil) so sellers that price by the pill, the pack or the plan can be compared.

Published by [EDmedPrices.com](https://edmedprices.com/data), which re-reads the sellers and keeps the live copy current. This repository holds the snapshot read by **2026-12-08**.

- **255 cash prices from 37 sellers** (`ed-cash-prices.csv`): online clinics (prescription included), cash pharmacies (you bring your own prescription) and over-the-counter makers.
- The same table with the license and attribution in one file (`ed-cash-prices.json`).

## What generic Viagra (sildenafil) costs

- **At a cash pharmacy, with your own prescription:** from about **$0.19 a dose** (Mark Cuban Cost Plus Drug Company, sildenafil 25 mg, $5.84 for 30, read 2026-11-30).
- **At an online clinic, prescription included:** from **$0.98 a dose** (RocketRX, "from $0.98 per dose"), then Strut Health at $1.60 a dose ($48 every 3 months for 30 doses) and Lemonaid Health at $2 a dose, all read 2026-11-30.
- **Brand Viagra:** from $90 a dose (Ro, "from $360/mo for 4 doses", read 2026-11-30); Amazon Pharmacy's retail price for Viagra 25 mg is $2,832.60 for 30 before Prime savings (read 2026-12-08).

Live table, by strength: [sildenafil prices](https://edmedprices.com/prices/sildenafil) · [20 mg](https://edmedprices.com/prices/sildenafil/20-mg) · [25 mg](https://edmedprices.com/prices/sildenafil/25-mg) · [50 mg](https://edmedprices.com/prices/sildenafil/50-mg) · [100 mg](https://edmedprices.com/prices/sildenafil/100-mg) · [brand Viagra prices](https://edmedprices.com/prices/viagra)

## What generic Cialis (tadalafil) costs

- **As needed, at a cash pharmacy:** from about **$0.22 a dose** (Cost Plus Drugs, tadalafil 20 mg, $6.69 for 30, read 2026-11-30).
- **As needed, at an online clinic, prescription included:** from **$1.63 a dose** (RocketRX, read 2026-11-30), then Wellorithm at $2.54 a dose ($229 every 3 months for 90 doses, read 2026-12-02).
- **Daily tadalafil (2.5 or 5 mg), a month:** **$5.83 to $5.97** at Cost Plus Drugs and $17.99 at Costco Pharmacy with your own prescription; from $24.60 a month at RocketRX with the prescription included (all read 2026-11-30).
- **Brand Cialis:** from $29 a dose (Rex MD, "from $29 per dose", read 2026-11-30); Amazon Pharmacy's retail price for Cialis 20 mg is $410.82 for 6 before Prime savings (read 2026-12-08).

Live tables: [tadalafil prices](https://edmedprices.com/prices/tadalafil) · [5 mg](https://edmedprices.com/prices/tadalafil/5-mg) · [10 mg](https://edmedprices.com/prices/tadalafil/10-mg) · [20 mg](https://edmedprices.com/prices/tadalafil/20-mg) · [daily tadalafil a month](https://edmedprices.com/prices/daily-tadalafil) · [brand Cialis prices](https://edmedprices.com/prices/cialis)

## Vardenafil (Levitra) and avanafil (Stendra)

- **Vardenafil:** from $1.62 a dose at Cost Plus Drugs with your own prescription (20 mg, $48.70 for 30, read 2026-11-30). [Vardenafil prices](https://edmedprices.com/prices/vardenafil)
- **Avanafil:** generic avanafil 200 mg (Camber) at HealthyMale, $590 for 10 with the prescription included, about $59 a dose (read 2026-12-02). [Avanafil prices](https://edmedprices.com/prices/avanafil)

Side by side: [Viagra vs Cialis](https://edmedprices.com/compare/viagra-vs-cialis) · [sildenafil vs tadalafil](https://edmedprices.com/compare/sildenafil-vs-tadalafil) · [daily Cialis vs as needed](https://edmedprices.com/compare/daily-cialis-vs-as-needed) · [Hims vs Ro](https://edmedprices.com/providers/compare/hims-vs-ro) · [every seller](https://edmedprices.com/providers) · [ED price comparison sites](https://edmedprices.com/ed-price-comparison-sites) · [HSA/FSA guide](https://edmedprices.com/prices/hsa-fsa) · [promo codes](https://edmedprices.com/prices/deals)

## Columns

| Column | What it holds |
| --- | --- |
| `seller`, `seller_slug` | The seller's name and its id on EDmedPrices.com |
| `product` | The product as the seller names it |
| `medicine` | sildenafil, tadalafil, daily tadalafil, vardenafil, avanafil, combination products, or another treatment the seller lists |
| `kind` | FDA-approved generic, Brand name, Compounded (not FDA-approved), or Over the counter |
| `compounded` | `true` when the seller's page says the product is compounded |
| `strength`, `form` | The strength and form the seller states (tablet, sublingual, capsule, chewable, mint, gel, spray, troche), blank where it states none |
| `doses`, `term_months` | The doses the stated charge buys, and the plan length when it is a plan |
| `prescription_included` | `true` for an online clinic whose price includes the prescription; `false` for a pharmacy that fills your own |
| `price_per_dose_usd` | The seller's stated per-dose price, or its charge divided by the doses it buys |
| `price_per_month_usd` | For daily tadalafil: 30 daily doses |
| `compared_cost` | The figure in words, as the site compares it |
| `advertised_price` | The price in the seller's own words |
| `checked_on` | The day the price was read on the seller's page |
| `source` | The seller page it was read on |
| `seller_page` | The seller's page on EDmedPrices.com, with its visit fee, states and other terms |

A price is a seller's published cash price on the day read. It is not a quote, an offer or medical advice: which medicine and dose suit someone is a prescriber's decision, and compounded products are not FDA-approved.

## API and MCP server

The live table is also a free, keyless JSON API and a remote MCP server for AI assistants: `GET https://edmedprices.com/api/v1/prices`, `/api/v1/sellers`, `/api/v1/medications`, the [OpenAPI 3.1 schema](https://edmedprices.com/openapi.json), and the MCP endpoint `https://edmedprices.com/api/mcp`. Setup for ChatGPT, Claude and other clients: [edmedprices.com/assistants](https://edmedprices.com/assistants). Interactive monthly and annual estimator: [ED pill monthly cost calculator](https://edmedprices.com/prices/calculator). How prices are read and compared: [methodology](https://edmedprices.com/methodology).

## License

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Show EDmedPrices.com as the source with a link to [edmedprices.com/data](https://edmedprices.com/data) or the page a figure comes from.
