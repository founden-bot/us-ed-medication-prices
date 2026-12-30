"use strict";

const API_BASE = "https://edmedprices.com/api/v1/calculator";
const SOURCE_TAG = "github_pages";
const UTM_MEDIUM = "tool";

const STRENGTHS = {
  sildenafil: [100, 50, 25],
  tadalafil: [20, 10, 5],
  "daily-tadalafil": [5, 2.5],
  vardenafil: [20, 10],
  avanafil: [100, 200],
};

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","DC","FL","GA","HI","ID","IL","IN","IA","KS","KY","LA","ME",
  "MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ","NM","NY","NC","ND","OH","OK","OR","PA","RI",
  "SC","SD","TN","TX","UT","VT","VA","WA","WV","WI","WY"
];

const els = {
  med: document.getElementById("med"),
  strength: document.getElementById("strength"),
  quoteUsd: document.getElementById("quoteUsd"),
  doses: document.getElementById("doses"),
  visitMode: document.getElementById("visitMode"),
  customVisitWrap: document.getElementById("customVisitWrap"),
  customVisitUsd: document.getElementById("customVisitUsd"),
  viewMode: document.getElementById("viewMode"),
  fdaOnly: document.getElementById("fdaOnly"),
  usState: document.getElementById("usState"),
  checkedStamp: document.getElementById("checkedStamp"),
  verdictSummary: document.getElementById("verdictSummary"),
  pharmacyTotalVal: document.getElementById("pharmacyTotalVal"),
  pharmacyPerDoseVal: document.getElementById("pharmacyPerDoseVal"),
  clinicTotalVal: document.getElementById("clinicTotalVal"),
  clinicPerDoseVal: document.getElementById("clinicPerDoseVal"),
  mailTotalVal: document.getElementById("mailTotalVal"),
  mailPerDoseVal: document.getElementById("mailPerDoseVal"),
  clinicCount: document.getElementById("clinicCount"),
  pharmacyCount: document.getElementById("pharmacyCount"),
  clinicList: document.getElementById("clinicList"),
  pharmacyList: document.getElementById("pharmacyList"),
  fullCompareLink: document.getElementById("fullCompareLink"),
  refillsLink: document.getElementById("refillsLink"),
};

let fetchSeq = 0;
let lastData = null;

function fmtUsd(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "--";
  return "$" + value.toFixed(2);
}

function safeOfferUrl(rawUrl, fallbackPath) {
  try {
    const parsed = new URL(rawUrl || ("https://edmedprices.com" + fallbackPath));
    if (parsed.origin !== "https://edmedprices.com") {
      return "https://edmedprices.com" + fallbackPath;
    }
    parsed.searchParams.set("utm_source", SOURCE_TAG);
    parsed.searchParams.set("utm_medium", UTM_MEDIUM);
    return parsed.toString();
  } catch (_err) {
    return "https://edmedprices.com" + fallbackPath;
  }
}

function populateStates() {
  for (const code of US_STATES) {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = code;
    els.usState.appendChild(opt);
  }
}

function populateStrengths() {
  const med = els.med.value;
  const list = STRENGTHS[med] || [100];
  els.strength.textContent = "";
  for (const mg of list) {
    const opt = document.createElement("option");
    opt.value = String(mg);
    opt.textContent = mg + " mg";
    els.strength.appendChild(opt);
  }
  if (med === "daily-tadalafil") {
    els.doses.value = "30";
  }
}

function getVisitFee() {
  if (els.visitMode.value === "custom") {
    const n = Number(els.customVisitUsd.value);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }
  const n = Number(els.visitMode.value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function getEffectiveRate(offer, viewMode) {
  if (
    viewMode === "next-refill" &&
    typeof offer.next_refill_pack_total_usd === "number" &&
    typeof offer.next_refill_pack_doses === "number" &&
    offer.next_refill_pack_doses > 0
  ) {
    return offer.next_refill_pack_total_usd / offer.next_refill_pack_doses;
  }
  if (
    viewMode === "all-in" &&
    typeof offer.first_pack_total_with_known_fees_usd === "number" &&
    typeof offer.first_pack_doses === "number" &&
    offer.first_pack_doses > 0
  ) {
    return offer.first_pack_total_with_known_fees_usd / offer.first_pack_doses;
  }
  return typeof offer.price_per_dose_usd === "number" ? offer.price_per_dose_usd : null;
}

function packNote(offer, viewMode) {
  if (
    viewMode === "next-refill" &&
    typeof offer.next_refill_pack_total_usd === "number" &&
    typeof offer.next_refill_pack_doses === "number"
  ) {
    let text = "Next refill: " + fmtUsd(offer.next_refill_pack_total_usd) + " for " + offer.next_refill_pack_doses + " doses";
    if (typeof offer.next_refill_vs_first_usd === "number" && offer.next_refill_vs_first_usd > 0.01) {
      text += " (+" + fmtUsd(offer.next_refill_vs_first_usd) + " after intro)";
    }
    return text;
  }
  if (
    typeof offer.first_pack_total_with_known_fees_usd === "number" &&
    typeof offer.first_pack_doses === "number"
  ) {
    return "Order 1: " + fmtUsd(offer.first_pack_total_with_known_fees_usd) + " for " + offer.first_pack_doses + " doses";
  }
  return offer.advertised_price || "Verified cash rate";
}

function renderList(container, offers, doses, viewMode, visitFeeForPharmacy) {
  container.textContent = "";
  if (!offers.length) {
    const empty = document.createElement("p");
    empty.className = "stamp";
    empty.textContent = "No verified offers match this exact filter right now.";
    container.appendChild(empty);
    return;
  }

  for (const offer of offers) {
    const rate = getEffectiveRate(offer, viewMode);
    const estForN = rate !== null ? rate * doses + visitFeeForPharmacy : null;

    const row = document.createElement("div");
    row.className = "offer-row";

    const left = document.createElement("div");
    left.className = "offer-main";

    const name = document.createElement("div");
    name.className = "offer-name";
    name.textContent = offer.seller || "Verified seller";

    const meta = document.createElement("div");
    meta.className = "offer-meta";
    const parts = [offer.kind || "", packNote(offer, viewMode)];
    if (offer.checked_on) parts.push("checked " + offer.checked_on);
    meta.textContent = parts.filter(Boolean).join(" · ");

    left.appendChild(name);
    left.appendChild(meta);

    const right = document.createElement("div");
    right.className = "offer-right";

    const price = document.createElement("div");
    price.className = "offer-price mono";
    price.textContent = estForN !== null ? fmtUsd(estForN) + " est." : (rate !== null ? fmtUsd(rate) + "/dose" : "--");

    const sub = document.createElement("div");
    sub.className = "offer-meta mono";
    sub.textContent = rate !== null ? fmtUsd(rate) + "/dose" + (visitFeeForPharmacy > 0 ? " + " + fmtUsd(visitFeeForPharmacy) + " visit" : "") : "";

    const link = document.createElement("a");
    link.className = "offer-link";
    link.href = safeOfferUrl(offer.view_offer_page, "/prices/calculator");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View live offer on EDmedPrices";

    right.appendChild(price);
    if (sub.textContent) right.appendChild(sub);
    right.appendChild(link);

    row.appendChild(left);
    row.appendChild(right);
    container.appendChild(row);
  }
}

function renderComparison() {
  if (!lastData) return;

  const quoteUsd = Math.max(0, Number(els.quoteUsd.value) || 0);
  const doses = Math.max(1, Math.min(360, Math.round(Number(els.doses.value) || 30)));
  const visitFee = getVisitFee();
  const viewMode = els.viewMode.value;

  const pharmacyTotal = quoteUsd + visitFee;
  const pharmacyPerDose = pharmacyTotal / doses;

  els.pharmacyTotalVal.textContent = fmtUsd(pharmacyTotal);
  els.pharmacyPerDoseVal.textContent =
    fmtUsd(pharmacyPerDose) + "/dose" + (visitFee > 0 ? " (incl. " + fmtUsd(visitFee) + " visit)" : " (pills only)");

  const clinics = [...lastData.clinics].sort((a, b) => {
    const ra = getEffectiveRate(a, viewMode);
    const rb = getEffectiveRate(b, viewMode);
    return (ra === null ? 9999 : ra) - (rb === null ? 9999 : rb);
  });

  const pharmacies = [...lastData.pharmacies].sort((a, b) => {
    const ra = getEffectiveRate(a, viewMode);
    const rb = getEffectiveRate(b, viewMode);
    return (ra === null ? 9999 : ra) - (rb === null ? 9999 : rb);
  });

  const bestClinic = clinics[0] || null;
  const bestPharmacy = pharmacies[0] || null;

  if (bestPharmacy) {
    const pRate = getEffectiveRate(bestPharmacy, viewMode);
    const pEst = pRate !== null ? pRate * doses + visitFee : null;
    els.mailTotalVal.textContent = pEst !== null ? fmtUsd(pEst) + " est." : "--";
    els.mailPerDoseVal.textContent =
      (pRate !== null ? fmtUsd(pRate) + "/dose" : "--") + " · " + bestPharmacy.seller;
  } else {
    els.mailTotalVal.textContent = "--";
    els.mailPerDoseVal.textContent = "No cash mail-order row";
  }

  if (bestClinic) {
    const clinicRate = getEffectiveRate(bestClinic, viewMode);
    const clinicEstTotal = clinicRate !== null ? clinicRate * doses : null;
    els.clinicTotalVal.textContent = clinicEstTotal !== null ? fmtUsd(clinicEstTotal) + " est." : "--";
    els.clinicPerDoseVal.textContent =
      (clinicRate !== null ? fmtUsd(clinicRate) + "/dose" : "--") + " · " + bestClinic.seller;

    if (clinicEstTotal !== null) {
      const diff = pharmacyTotal - clinicEstTotal;
      const packInfo =
        typeof bestClinic.first_pack_total_with_known_fees_usd === "number" &&
        typeof bestClinic.first_pack_doses === "number"
          ? " (posted pack: " + fmtUsd(bestClinic.first_pack_total_with_known_fees_usd) + " for " + bestClinic.first_pack_doses + " doses)"
          : "";

      if (diff > 0.5) {
        els.verdictSummary.textContent =
          "An online service with Rx included (" + bestClinic.seller + ") runs about " +
          fmtUsd(diff) + " less for " + doses + " doses than your " + fmtUsd(pharmacyTotal) +
          " pharmacy total" + packInfo + ".";
      } else if (diff < -0.5) {
        let line =
          "Your " + fmtUsd(pharmacyTotal) + " pharmacy total is about " + fmtUsd(Math.abs(diff)) +
          " less for " + doses + " doses than the lowest online service (" + bestClinic.seller + " at " +
          fmtUsd(clinicRate) + "/dose)" + packInfo + ".";
        if (bestPharmacy) {
          const pRate = getEffectiveRate(bestPharmacy, viewMode);
          if (pRate !== null && pRate * doses + visitFee < pharmacyTotal - 1) {
            line += " Lower mail-order cash pharmacy option: " + bestPharmacy.seller + " (" + fmtUsd(pRate) + "/dose).";
          }
        }
        els.verdictSummary.textContent = line;
      } else {
        els.verdictSummary.textContent =
          "Your " + fmtUsd(pharmacyTotal) + " pharmacy total is nearly identical to " + bestClinic.seller +
          " (" + fmtUsd(clinicEstTotal) + " est. for " + doses + " doses, Rx included)" + packInfo + ".";
      }
    }
  } else {
    els.clinicTotalVal.textContent = "--";
    els.clinicPerDoseVal.textContent = "No clinic row for this filter";
    els.verdictSummary.textContent =
      "No online clinic currently posts a verified cash price for this exact strength and filter. Open the full comparison on EDmedPrices.com to see adjacent strengths.";
  }

  els.clinicCount.textContent = clinics.length ? "Showing " + Math.min(6, clinics.length) + " of " + clinics.length : "0";
  els.pharmacyCount.textContent = pharmacies.length ? "Showing " + Math.min(5, pharmacies.length) + " of " + pharmacies.length : "0";

  renderList(els.clinicList, clinics.slice(0, 6), doses, viewMode, 0);
  renderList(els.pharmacyList, pharmacies.slice(0, 5), doses, viewMode, visitFee);

  const calcHref = viewMode === "next-refill"
    ? (lastData.nextRefillPage || lastData.calcPage)
    : lastData.calcPage;
  els.fullCompareLink.href = safeOfferUrl(calcHref, "/prices/calculator");
  els.refillsLink.href = safeOfferUrl("https://edmedprices.com/prices/refills", "/prices/refills");
}

async function fetchLivePrices() {
  const seq = ++fetchSeq;
  const med = els.med.value;
  const strength = els.strength.value;
  const doses = Math.max(1, Math.min(360, Math.round(Number(els.doses.value) || 30)));
  const fda = els.fdaOnly.checked ? "true" : "false";
  const state = els.usState.value;

  els.checkedStamp.textContent = "Updating live prices...";

  const makeUrl = (channel, limit) => {
    const u = new URL(API_BASE);
    u.searchParams.set("medication", med);
    u.searchParams.set("strength_mg", strength);
    u.searchParams.set("doses_per_month", String(doses));
    u.searchParams.set("channel", channel);
    u.searchParams.set("fda_approved_only", fda);
    u.searchParams.set("limit", String(limit));
    u.searchParams.set("source", SOURCE_TAG);
    if (state) u.searchParams.set("state", state);
    return u.toString();
  };

  try {
    const [clinicRes, pharmRes] = await Promise.all([
      fetch(makeUrl("clinic", 8), { headers: { Accept: "application/json" } }),
      fetch(makeUrl("pharmacy", 5), { headers: { Accept: "application/json" } }),
    ]);

    if (seq !== fetchSeq) return;
    if (!clinicRes.ok && !pharmRes.ok) throw new Error("API HTTP " + clinicRes.status);

    const clinicJson = clinicRes.ok ? await clinicRes.json() : { estimates: [] };
    const pharmJson = pharmRes.ok ? await pharmRes.json() : { estimates: [] };

    const allDates = [
      ...(clinicJson.estimates || []).map((e) => e.checked_on),
      ...(pharmJson.estimates || []).map((e) => e.checked_on),
    ].filter(Boolean).sort();
    const latestDate = allDates.length ? allDates[allDates.length - 1] : "live";

    lastData = {
      clinics: Array.isArray(clinicJson.estimates) ? clinicJson.estimates : [],
      pharmacies: Array.isArray(pharmJson.estimates) ? pharmJson.estimates : [],
      calcPage: clinicJson.calculator_page || pharmJson.calculator_page || "",
      nextRefillPage: clinicJson.next_refill_calculator_page || pharmJson.next_refill_calculator_page || "",
    };

    els.checkedStamp.textContent = "Live EDmedPrices.com data · " + latestDate;
    renderComparison();
  } catch (_err) {
    if (seq !== fetchSeq) return;
    els.checkedStamp.textContent = "Offline";
    els.verdictSummary.textContent =
      "Could not reach EDmedPrices.com right now. Open EDmedPrices.com directly using the links below.";
  }
}

populateStates();
populateStrengths();

els.med.addEventListener("change", () => {
  populateStrengths();
  fetchLivePrices();
});
els.strength.addEventListener("change", fetchLivePrices);
els.fdaOnly.addEventListener("change", fetchLivePrices);
els.usState.addEventListener("change", fetchLivePrices);
els.viewMode.addEventListener("change", renderComparison);
els.quoteUsd.addEventListener("input", renderComparison);
els.doses.addEventListener("input", () => {
  renderComparison();
  fetchLivePrices();
});
els.visitMode.addEventListener("change", () => {
  els.customVisitWrap.hidden = els.visitMode.value !== "custom";
  renderComparison();
});
els.customVisitUsd.addEventListener("input", renderComparison);

for (const chip of document.querySelectorAll(".chip")) {
  chip.addEventListener("click", () => {
    els.quoteUsd.value = Number(chip.dataset.quote).toFixed(2);
    els.doses.value = chip.dataset.doses;
    renderComparison();
    fetchLivePrices();
  });
}

fetchLivePrices();
