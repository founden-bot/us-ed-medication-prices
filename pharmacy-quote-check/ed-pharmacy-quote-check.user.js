// ==UserScript==
// @name         ED Pharmacy Quote vs. Online Price Check (Private)
// @namespace    https://edmedprices.com/
// @version      1.0.0
// @description  Discreetly compare a quoted ED prescription pharmacy price (plus any refill visit) against live US online services and cash mail-order pharmacies. Runs locally; sends zero health details or pharmacy quotes.
// @author       EDmedPrices.com (O-mega Enterprise, Inc.)
// @license      MIT
// @homepageURL  https://edmedprices.com/prices/refills?utm_source=greasyfork&utm_medium=userscript
// @supportURL   https://edmedprices.com/contact?utm_source=greasyfork&utm_medium=userscript
// @match        https://www.goodrx.com/*
// @match        https://www.singlecare.com/*
// @match        https://www.costplusdrugs.com/*
// @match        https://costplusdrugs.com/*
// @match        https://pharmacy.amazon.com/*
// @match        https://rx.costco.com/*
// @match        https://www.blinkhealth.com/*
// @match        https://www.walgreens.com/*
// @match        https://www.cvs.com/*
// @match        https://www.walmart.com/*
// @connect      edmedprices.com
// @grant        GM_xmlhttpRequest
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";

  const API_BASE = "https://edmedprices.com/api/v1/calculator";
  const SOURCE_TAG = "greasyfork";
  const UTM_MEDIUM = "userscript";

  const STRENGTHS = {
    sildenafil: [100, 50, 25],
    tadalafil: [20, 10, 5],
    "daily-tadalafil": [5, 2.5],
    vardenafil: [20, 10],
    avanafil: [100, 200],
  };

  function detectPublicMedication() {
    // Reads ONLY the public URL path and document title to decide whether to show the toggle pill.
    // Never reads account details, patient names, prescription numbers, or page body forms.
    const text = (window.location.pathname + " " + (document.title || "")).toLowerCase();
    let med = null;
    if (/\b(sildenafil|viagra|revatio)\b/.test(text)) med = "sildenafil";
    else if (/\b(tadalafil|cialis)\b/.test(text)) {
      med = /\b(2\.5\s*mg|5\s*mg|daily)\b/.test(text) ? "daily-tadalafil" : "tadalafil";
    } else if (/\b(vardenafil|levitra)\b/.test(text)) med = "vardenafil";
    else if (/\b(avanafil|stendra)\b/.test(text)) med = "avanafil";
    if (!med) return null;

    let strength = STRENGTHS[med][0];
    const m = text.match(/\b(2\.5|5|10|20|25|50|100|200)\s*mg\b/);
    if (m) {
      const parsed = Number(m[1]);
      if (STRENGTHS[med].includes(parsed)) strength = parsed;
    }
    return { med, strength };
  }

  function fmtUsd(value) {
    if (typeof value !== "number" || !Number.isFinite(value)) return "--";
    return "$" + value.toFixed(2);
  }

  function safeOfferUrl(rawUrl, fallbackPath) {
    try {
      const parsed = new URL(rawUrl || "https://edmedprices.com" + fallbackPath);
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

  function fetchJson(url) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === "function") {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          headers: { Accept: "application/json" },
          onload: (res) => {
            if (res.status >= 200 && res.status < 300) {
              try {
                resolve(JSON.parse(res.responseText));
              } catch (err) {
                reject(err);
              }
            } else {
              reject(new Error("HTTP " + res.status));
            }
          },
          onerror: () => reject(new Error("Network error")),
        });
      } else {
        fetch(url, { headers: { Accept: "application/json" } })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))))
          .then(resolve, reject);
      }
    });
  }

  function mountWidget(detected) {
    if (document.getElementById("edmp-quote-check-host")) return;

    const host = document.createElement("div");
    host.id = "edmp-quote-check-host";
    host.style.position = "fixed";
    host.style.right = "16px";
    host.style.bottom = "16px";
    host.style.zIndex = "2147483640";
    document.body.appendChild(host);

    const shadow = host.attachShadow({ mode: "open" });

    const style = document.createElement("style");
    style.textContent = [
      ":host { all: initial; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; }",
      "* { box-sizing: border-box; }",
      ".pill { display: inline-flex; align-items: center; gap: 8px; background: #ffffff; color: #111827; border: 1px solid #cbd5e1; border-radius: 999px; padding: 8px 12px; font-size: 12.5px; font-weight: 600; box-shadow: 0 6px 20px rgba(17,24,39,0.12); cursor: pointer; }",
      ".pill:hover { border-color: #1769e8; }",
      ".dot { width: 9px; height: 9px; border-radius: 50%; background: #1769e8; flex-shrink: 0; }",
      ".close-pill { background: transparent; border: none; color: #6b7280; cursor: pointer; font-size: 15px; line-height: 1; padding: 0 2px; }",
      ".panel { width: 370px; max-width: calc(100vw - 24px); max-height: calc(100vh - 32px); overflow-y: auto; background: #fafafa; border: 1px solid #cbd5e1; border-radius: 12px; box-shadow: 0 12px 32px rgba(17,24,39,0.16); padding: 12px; font-size: 12.5px; line-height: 1.45; }",
      ".head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 8px; }",
      ".h-title { margin: 0; font-size: 14px; font-weight: 700; color: #111827; }",
      ".h-sub { margin: 2px 0 0; font-size: 11px; color: #4b5563; }",
      ".card { background: #ffffff; border: 1px solid #e5e7eb; border-radius: 9px; padding: 10px; margin-bottom: 8px; }",
      ".grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }",
      ".field { display: flex; flex-direction: column; gap: 2px; }",
      ".lbl { font-size: 11px; font-weight: 600; color: #4b5563; }",
      ".inp { width: 100%; min-height: 30px; padding: 4px 7px; border: 1px solid #d1d5db; border-radius: 6px; font-size: 12px; background: #ffffff; color: #111827; font-family: inherit; }",
      ".mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-variant-numeric: tabular-nums; }",
      ".verdict { font-size: 12px; color: #111827; margin: 0 0 8px; }",
      ".totals { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }",
      ".metric { background: #fafafa; border: 1px solid #e5e7eb; border-radius: 7px; padding: 7px; }",
      ".m-lbl { display: block; font-size: 10.5px; color: #4b5563; }",
      ".m-val { display: block; font-size: 15px; font-weight: 700; color: #111827; }",
      ".m-sub { display: block; font-size: 10.5px; color: #4b5563; }",
      ".row { display: flex; justify-content: space-between; gap: 8px; padding: 6px 0; border-top: 1px solid #f3f4f6; }",
      ".row:first-child { border-top: none; padding-top: 0; }",
      ".r-name { font-weight: 600; color: #111827; }",
      ".r-meta { font-size: 11px; color: #4b5563; }",
      ".r-right { text-align: right; flex-shrink: 0; }",
      ".lnk { color: #1769e8; font-weight: 600; font-size: 11px; text-decoration: none; }",
      ".lnk:hover { text-decoration: underline; }",
      ".ctas { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 6px; }",
      ".btn { display: inline-flex; justify-content: center; align-items: center; min-height: 32px; padding: 5px 8px; border-radius: 7px; font-size: 11.5px; font-weight: 600; text-decoration: none; text-align: center; }",
      ".btn.primary { background: #1769e8; color: #ffffff; }",
      ".btn.secondary { background: #ffffff; color: #111827; border: 1px solid #d1d5db; }",
      ".disc { margin: 6px 0 0; font-size: 10.5px; color: #4b5563; text-align: center; }",
    ].join("\n");
    shadow.appendChild(style);

    const pillWrap = document.createElement("div");
    pillWrap.className = "pill";

    const dot = document.createElement("span");
    dot.className = "dot";

    const pillLabel = document.createElement("span");
    pillLabel.textContent = "Compare quote vs. online ED services (Private)";

    const dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "close-pill";
    dismissBtn.setAttribute("aria-label", "Dismiss price check");
    dismissBtn.textContent = "×";
    dismissBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      host.remove();
    });

    pillWrap.appendChild(dot);
    pillWrap.appendChild(pillLabel);
    pillWrap.appendChild(dismissBtn);
    shadow.appendChild(pillWrap);

    const panel = document.createElement("section");
    panel.className = "panel";
    panel.hidden = true;
    shadow.appendChild(panel);

    let dataCache = null;
    let fetchSeq = 0;

    // Build panel DOM safely without innerHTML
    const head = document.createElement("div");
    head.className = "head";
    const headLeft = document.createElement("div");
    const hTitle = document.createElement("h2");
    hTitle.className = "h-title";
    hTitle.textContent = "Pharmacy Quote vs. Online ED Check";
    const hSub = document.createElement("p");
    hSub.className = "h-sub";
    hSub.textContent = "Local math only · Zero health details sent";
    headLeft.appendChild(hTitle);
    headLeft.appendChild(hSub);

    const hideBtn = document.createElement("button");
    hideBtn.type = "button";
    hideBtn.className = "close-pill";
    hideBtn.textContent = "×";
    hideBtn.setAttribute("aria-label", "Collapse");
    hideBtn.addEventListener("click", () => {
      panel.hidden = true;
      pillWrap.hidden = false;
    });

    head.appendChild(headLeft);
    head.appendChild(hideBtn);
    panel.appendChild(head);

    const inputCard = document.createElement("div");
    inputCard.className = "card";
    const grid = document.createElement("div");
    grid.className = "grid";

    function makeField(labelText, control) {
      const f = document.createElement("label");
      f.className = "field";
      const s = document.createElement("span");
      s.className = "lbl";
      s.textContent = labelText;
      f.appendChild(s);
      f.appendChild(control);
      return f;
    }

    const medSel = document.createElement("select");
    medSel.className = "inp";
    for (const [val, text] of [
      ["sildenafil", "Sildenafil (Viagra)"],
      ["tadalafil", "Tadalafil as needed"],
      ["daily-tadalafil", "Daily tadalafil"],
      ["vardenafil", "Vardenafil"],
      ["avanafil", "Avanafil"],
    ]) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = text;
      medSel.appendChild(o);
    }
    medSel.value = detected.med;

    const strSel = document.createElement("select");
    strSel.className = "inp";
    function fillStrengths(prefer) {
      strSel.textContent = "";
      const list = STRENGTHS[medSel.value] || [100];
      for (const mg of list) {
        const o = document.createElement("option");
        o.value = String(mg);
        o.textContent = mg + " mg";
        strSel.appendChild(o);
      }
      if (prefer && list.includes(prefer)) strSel.value = String(prefer);
    }
    fillStrengths(detected.strength);

    const quoteInp = document.createElement("input");
    quoteInp.type = "number";
    quoteInp.min = "0";
    quoteInp.step = "0.01";
    quoteInp.value = "32.00";
    quoteInp.className = "inp mono";

    const dosesInp = document.createElement("input");
    dosesInp.type = "number";
    dosesInp.min = "1";
    dosesInp.max = "360";
    dosesInp.step = "1";
    dosesInp.value = detected.med === "daily-tadalafil" ? "30" : "30";
    dosesInp.className = "inp mono";

    const visitSel = document.createElement("select");
    visitSel.className = "inp";
    for (const [val, text] of [
      ["0", "$0 (active refills)"],
      ["36", "+$36 refill visit"],
      ["39", "+$39 new Rx visit"],
    ]) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = text;
      visitSel.appendChild(o);
    }

    const viewSel = document.createElement("select");
    viewSel.className = "inp";
    for (const [val, text] of [
      ["next-refill", "Next refill (after promos)"],
      ["all-in", "Order 1 (all-in)"],
    ]) {
      const o = document.createElement("option");
      o.value = val;
      o.textContent = text;
      viewSel.appendChild(o);
    }

    grid.appendChild(makeField("Medication", medSel));
    grid.appendChild(makeField("Strength", strSel));
    grid.appendChild(makeField("Pharmacy quote ($)", quoteInp));
    grid.appendChild(makeField("Tablets", dosesInp));
    grid.appendChild(makeField("Rx renewal needed?", visitSel));
    grid.appendChild(makeField("View", viewSel));
    inputCard.appendChild(grid);
    panel.appendChild(inputCard);

    const verdictCard = document.createElement("div");
    verdictCard.className = "card";
    const verdictText = document.createElement("p");
    verdictText.className = "verdict";
    verdictText.textContent = "Loading live EDmedPrices.com rates...";

    const totals = document.createElement("div");
    totals.className = "totals";

    const m1 = document.createElement("div");
    m1.className = "metric";
    const m1l = document.createElement("span"); m1l.className = "m-lbl"; m1l.textContent = "Your pharmacy total";
    const m1v = document.createElement("strong"); m1v.className = "m-val mono"; m1v.textContent = "--";
    const m1s = document.createElement("span"); m1s.className = "m-sub mono"; m1s.textContent = "--";
    m1.append(m1l, m1v, m1s);

    const m2 = document.createElement("div");
    m2.className = "metric";
    const m2l = document.createElement("span"); m2l.className = "m-lbl"; m2l.textContent = "Lowest online (Rx incl.)";
    const m2v = document.createElement("strong"); m2v.className = "m-val mono"; m2v.textContent = "--";
    const m2s = document.createElement("span"); m2s.className = "m-sub mono"; m2s.textContent = "--";
    m2.append(m2l, m2v, m2s);

    totals.append(m1, m2);
    verdictCard.append(verdictText, totals);
    panel.appendChild(verdictCard);

    const listCard = document.createElement("div");
    listCard.className = "card";
    panel.appendChild(listCard);

    const ctas = document.createElement("div");
    ctas.className = "ctas";
    const fullLink = document.createElement("a");
    fullLink.className = "btn primary";
    fullLink.target = "_blank";
    fullLink.rel = "noopener noreferrer";
    fullLink.textContent = "Open full comparison";
    fullLink.href = safeOfferUrl("https://edmedprices.com/prices/calculator?view=next-refill&channel=all", "/prices/calculator");

    const refillLink = document.createElement("a");
    refillLink.className = "btn secondary";
    refillLink.target = "_blank";
    refillLink.rel = "noopener noreferrer";
    refillLink.textContent = "Refill & transfer fees";
    refillLink.href = safeOfferUrl("https://edmedprices.com/prices/refills", "/prices/refills");
    ctas.append(fullLink, refillLink);
    panel.appendChild(ctas);

    const disc = document.createElement("p");
    disc.className = "disc";
    disc.textContent = "Some of the links on EDmedPrices.com are from our partners. We might earn a commission if you click one.";
    panel.appendChild(disc);

    function render() {
      if (!dataCache) return;
      const quoteUsd = Math.max(0, Number(quoteInp.value) || 0);
      const doses = Math.max(1, Math.min(360, Math.round(Number(dosesInp.value) || 30)));
      const visitFee = Number(visitSel.value) || 0;
      const viewMode = viewSel.value;

      const pharmTotal = quoteUsd + visitFee;
      const pharmPerDose = pharmTotal / doses;
      m1v.textContent = fmtUsd(pharmTotal);
      m1s.textContent = fmtUsd(pharmPerDose) + "/dose" + (visitFee > 0 ? " incl. visit" : "");

      const clinics = [...dataCache.clinics].sort((a, b) => {
        const ra = getEffectiveRate(a, viewMode);
        const rb = getEffectiveRate(b, viewMode);
        return (ra === null ? 9999 : ra) - (rb === null ? 9999 : rb);
      });

      const best = clinics[0] || null;
      if (best) {
        const r = getEffectiveRate(best, viewMode);
        const est = r !== null ? r * doses : null;
        m2v.textContent = est !== null ? fmtUsd(est) + " est." : "--";
        m2s.textContent = (r !== null ? fmtUsd(r) + "/dose" : "--") + " · " + best.seller;
        if (est !== null) {
          const diff = pharmTotal - est;
          if (diff > 0.5) {
            verdictText.textContent =
              best.seller + " (Rx included) is about " + fmtUsd(diff) + " less for " + doses + " doses than your " + fmtUsd(pharmTotal) + " pharmacy total.";
          } else if (diff < -0.5) {
            verdictText.textContent =
              "Your " + fmtUsd(pharmTotal) + " pharmacy total is about " + fmtUsd(Math.abs(diff)) + " less than " + best.seller + " (" + fmtUsd(r) + "/dose) for " + doses + " doses.";
          } else {
            verdictText.textContent = "Your pharmacy total and " + best.seller + " (Rx included) are within $0.50 for " + doses + " doses.";
          }
        }
      } else {
        m2v.textContent = "--";
        m2s.textContent = "No clinic row";
        verdictText.textContent = "Open the full EDmedPrices.com comparison to see all strengths and cash pharmacies.";
      }

      listCard.textContent = "";
      for (const c of clinics.slice(0, 3)) {
        const r = getEffectiveRate(c, viewMode);
        const row = document.createElement("div");
        row.className = "row";
        const left = document.createElement("div");
        const rn = document.createElement("div"); rn.className = "r-name"; rn.textContent = c.seller;
        const rm = document.createElement("div"); rm.className = "r-meta";
        const packTxt = typeof c.next_refill_pack_total_usd === "number" && viewMode === "next-refill"
          ? "Refill " + fmtUsd(c.next_refill_pack_total_usd) + " / " + c.next_refill_pack_doses + " doses"
          : (typeof c.first_pack_total_with_known_fees_usd === "number"
            ? "Pack " + fmtUsd(c.first_pack_total_with_known_fees_usd) + " / " + c.first_pack_doses + " doses"
            : (c.advertised_price || "Verified cash price"));
        rm.textContent = packTxt + (c.checked_on ? " · " + c.checked_on : "");
        left.append(rn, rm);

        const right = document.createElement("div");
        right.className = "r-right";
        const rp = document.createElement("div"); rp.className = "r-name mono"; rp.textContent = r !== null ? fmtUsd(r * doses) + " est." : "--";
        const rl = document.createElement("a"); rl.className = "lnk"; rl.target = "_blank"; rl.rel = "noopener noreferrer";
        rl.href = safeOfferUrl(c.view_offer_page, "/prices/calculator");
        rl.textContent = "View";
        right.append(rp, rl);
        row.append(left, right);
        listCard.appendChild(row);
      }

      const targetCalc = viewMode === "next-refill" ? (dataCache.nextRefillPage || dataCache.calcPage) : dataCache.calcPage;
      fullLink.href = safeOfferUrl(targetCalc, "/prices/calculator");
    }

    async function load() {
      const seq = ++fetchSeq;
      const u = new URL(API_BASE);
      u.searchParams.set("medication", medSel.value);
      u.searchParams.set("strength_mg", strSel.value);
      u.searchParams.set("doses_per_month", String(Math.max(1, Math.round(Number(dosesInp.value) || 30))));
      u.searchParams.set("channel", "clinic");
      u.searchParams.set("fda_approved_only", "true");
      u.searchParams.set("limit", "6");
      u.searchParams.set("source", SOURCE_TAG);
      try {
        const res = await fetchJson(u.toString());
        if (seq !== fetchSeq) return;
        dataCache = {
          clinics: Array.isArray(res.estimates) ? res.estimates : [],
          calcPage: res.calculator_page || "",
          nextRefillPage: res.next_refill_calculator_page || "",
        };
        render();
      } catch (_err) {
        if (seq !== fetchSeq) return;
        verdictText.textContent = "Could not fetch live prices right now. Open EDmedPrices.com directly below.";
      }
    }

    pillWrap.addEventListener("click", () => {
      pillWrap.hidden = true;
      panel.hidden = false;
      if (!dataCache) load();
    });
    medSel.addEventListener("change", () => {
      fillStrengths(null);
      load();
    });
    strSel.addEventListener("change", load);
    quoteInp.addEventListener("input", render);
    dosesInp.addEventListener("input", () => { render(); load(); });
    visitSel.addEventListener("change", render);
    viewSel.addEventListener("change", render);
  }

  const detected = detectPublicMedication();
  if (detected) mountWidget(detected);
})();
