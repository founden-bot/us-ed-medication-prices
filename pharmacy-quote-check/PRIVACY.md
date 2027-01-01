# Pharmacy price comparisons and privacy

O-mega Enterprise, Inc. operates EDmedPrices.com. Updated January 1, 2027.

## Printable sheet and userscript version 2

The [one-fill sheet](./handout/) requests the same full public price file from EDmedPrices.com for everyone on opening or reset. The userscript checks the page title and path locally to offer a comparison on relevant pages. It requests the full file only after you open the panel. It does not read accounts, form fields or receipts. Prices are compared on your device. If the file cannot be reached, only dated prices still within the review window can appear.

Use the separate sheet to enter a quote. There is no account, saving to browser storage or transmission of the amount. Changing the pack or resetting the page clears it. Printing the sheet leaves your quote out. Anyone who sees your screen, printout, saved file or QR code can learn which product you are comparing. Third-party pharmacy sites control their pages and can observe interactions there.

The browser draws the QR code locally. Scanning it or following a pack link opens EDmedPrices.com with a public product and price reference and the distribution channel. It carries no local quote, patient identifier or prescription status. The destination learns which pack you open. Hosting services receive ordinary web requests, including network addresses. Your browser may keep a history of visits. Clear shared screens and take your printout with you.

## Original web estimates, version 1 script and Firefox add-on

These versions use the public calculator API at EDmedPrices.com. They send selected product fields, including medicine, strength, tablet count, generic filter and any selected state, to look up listings. Your quoted price and renewal status stay local. Estimates based on per-dose rates can differ from the cost of ordering a full pack. For a comparison that keeps the selection local until you choose to open a listing, use the printable sheet.

Contact [EDmedPrices.com](https://edmedprices.com/contact) with questions.
