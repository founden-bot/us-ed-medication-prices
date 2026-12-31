// ==UserScript==
// @name         ED Telehealth Renewal & Clinic Switch Checker (Private, Zero-PHI)
// @namespace    https://edmedprices.com/
// @version      1.0.0
// @description  Shows verified cancellation notice windows and lower-cost $0-consult US ED telehealth alternatives on public pricing, FAQ, and cancel help pages (BlueChew, Hims, Ro, Rex MD, Friday Plans, RocketRX, GoodRx Care, Lemonaid, Strut Health, Rugiet). Zero health data collected or transmitted.
// @author       EDmedPrices.com
// @license      MIT
// @homepageURL  https://founden-bot.github.io/us-ed-medication-prices/telehealth-switch-check/
// @supportURL   https://edmedprices.com/prices/refills
// @match        https://bluechew.com/*
// @match        https://*.bluechew.com/*
// @match        https://www.hims.com/*
// @match        https://support.hims.com/*
// @match        https://ro.co/*
// @match        https://rexmd.com/*
// @match        https://www.rexmd.com/*
// @match        https://fridayplans.com/*
// @match        https://rocketrx.com/*
// @match        https://support.rocketrx.com/*
// @match        https://www.goodrx.com/care*
// @match        https://support.goodrx.com/*
// @match        https://www.lemonaidhealth.com/*
// @match        https://lemonaidhealthcare.zendesk.com/*
// @match        https://www.struthealth.com/*
// @match        https://www.rugiet.com/*
// @exclude      *://*/*checkout*
// @exclude      *://*/*cart*
// @exclude      *://*/*patient*
// @exclude      *://*/*intake*
// @exclude      *://*/*medical*
// @exclude      *://*/*orders*
// @exclude      *://*/*account*
// @exclude      *://*/*login*
// @exclude      *://*/*signin*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";

  const PATH = (location.pathname + " " + document.title).toLowerCase();
  const RELEVANT = /(cancel|subscri|price|pricing|plan|faq|erectile|sildenafil|tadalafil|viagra|cialis|ed|chew|bluechew|rex|rugiet|strut|refill|billing|discontinue)/i;
  if (!RELEVANT.test(PATH)) return;

  const UTM = "utm_source=greasyfork&utm_medium=userscript&utm_campaign=telehealth-clinic-switch-jan2027";
  const HOST = location.hostname.replace(/^www\./, "");

  const CLINIC_MAP = [
    { match: /bluechew\.com$/, slug: "bluechew", name: "BlueChew", cutoff: "Cancel via 'Put On Hold' or support@bluechew.com before next billing date (verified Dec 22, 2026).", cancelPath: "/providers/bluechew/cancel", altPath: "/providers/bluechew/alternatives" },
    { match: /hims\.com$/, slug: "hims", name: "Hims", cutoff: "Cancel at least 48 hours before next order date (Account > Discontinue plan; verified Dec 22, 2026).", cancelPath: "/providers/hims/cancel", altPath: "/providers/hims/alternatives" },
    { match: /ro\.co$/, slug: "ro", name: "Ro (Roman)", cutoff: "Cancel plan inside your Ro account before next renewal (verified Dec 15, 2026).", cancelPath: "/providers/ro/cancel", altPath: "/providers/ro/alternatives" },
    { match: /rexmd\.com$/, slug: "rexmd", name: "Rex MD", cutoff: "Cancel via portal or call 1-866-294-3772 before renewal (verified Dec 22, 2026).", cancelPath: "/providers/rexmd/cancel", altPath: "/providers/rexmd/alternatives" },
    { match: /fridayplans\.com$/, slug: "friday-plans", name: "Friday Plans", cutoff: "Call +1 (855) 962-5303 or email support@fridayplans.com before renewal (verified Dec 27, 2026).", cancelPath: "/providers/friday-plans/cancel", altPath: "/prices/sildenafil" },
    { match: /rocketrx\.com$/, slug: "rocketrx", name: "RocketRX", cutoff: "Cancel up to 48 hours before next scheduled shipment in Account > Subscription Settings (verified Dec 22, 2026).", cancelPath: "/providers/rocketrx/cancel", altPath: "/providers/rocketrx/alternatives" },
    { match: /goodrx\.com$/, slug: "goodrx-care", name: "GoodRx Care", cutoff: "Separate $39+ visit fee ($19 Gold). Cancel via Dashboard > ED subscription > Cancel plan (verified Dec 27, 2026).", cancelPath: "/providers/goodrx-care/cancel", altPath: "/prices/free-consultation" },
    { match: /(lemonaidhealth\.com|lemonaidhealthcare\.zendesk\.com)$/, slug: "lemonaid", name: "Lemonaid Health", cutoff: "Separate $25 consult fee. Cancel in account hub or call 888-536-2267 before next billing period (verified Dec 22, 2026).", cancelPath: "/providers/lemonaid/cancel", altPath: "/providers/lemonaid/alternatives" },
    { match: /struthealth\.com$/, slug: "strut-health", name: "Strut Health", cutoff: "Cancel or pause at least 48 hours before scheduled processing time (verified Dec 22, 2026).", cancelPath: "/providers/strut-health/cancel", altPath: "/providers/strut-health/alternatives" },
    { match: /rugiet\.com$/, slug: "rugiet", name: "Rugiet", cutoff: "Adjust or cancel anytime from your Rugiet account before renewal (verified Dec 22, 2026).", cancelPath: "/providers/rugiet/cancel", altPath: "/providers/rugiet/alternatives" }
  ];

  const clinic = CLINIC_MAP.find((c) => c.match.test(HOST));
  if (!clinic) return;

  const DISMISS_KEY = "edmp_switch_dismiss_" + clinic.slug;
  try { if (sessionStorage.getItem(DISMISS_KEY) === "1") return; } catch (_) {}

  const u = (p) => `https://edmedprices.com${p}${p.includes("?") ? "&" : "?"}${UTM}`;

  const host = document.createElement("div");
  host.id = "edmp-telehealth-switch-root";
  const shadow = host.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      .box { position: fixed; right: 16px; bottom: 16px; z-index: 2147483640; width: 320px; max-width: calc(100vw - 24px); background: #FFFFFF; color: #111827; border: 1px solid #D1D5DB; border-radius: 14px; box-shadow: 0 10px 28px rgba(17,24,39,0.16); font-family: -apple-system, BlinkMacSystemFont, 'IBM Plex Sans', sans-serif; font-size: 13px; line-height: 1.45; overflow: hidden; }
      .hd { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; background: #FAFAFA; border-bottom: 1px solid #E5E7EB; }
      .brand { font-weight: 700; color: #111827; display: flex; align-items: center; gap: 7px; font-size: 13px; }
      .x { border: none; background: transparent; color: #6B7280; cursor: pointer; font-size: 17px; line-height: 1; padding: 2px 5px; }
      .bd { padding: 12px; }
      .cut { background: #EFF6FF; color: #1E3A8A; border-radius: 8px; padding: 8px 10px; font-size: 12px; margin-bottom: 10px; }
      .row { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #F3F4F6; gap: 8px; }
      .row:last-of-type { border-bottom: none; }
      .price { font-family: ui-monospace, monospace; font-weight: 600; color: #1769E8; white-space: nowrap; }
      .btns { display: flex; gap: 8px; margin-top: 10px; }
      .btn { flex: 1; text-align: center; background: #1769E8; color: #FFFFFF; text-decoration: none; font-weight: 600; font-size: 12px; padding: 8px 10px; border-radius: 8px; }
      .btn.sec { background: #FAFAFA; color: #111827; border: 1px solid #D1D5DB; }
      .ft { font-size: 10.5px; color: #6B7280; margin-top: 8px; }
    </style>
    <div class="box" role="complementary" aria-label="EDmedPrices Clinic Switch Checker">
      <div class="hd">
        <span class="brand">EDmedPrices.com &middot; Switch Check</span>
        <button class="x" id="edmp-close" aria-label="Close">&times;</button>
      </div>
      <div class="bd">
        <div class="cut"><strong>${clinic.name} cancel timing:</strong> ${clinic.cutoff}</div>
        <div style="font-weight:600;margin-bottom:4px;">Lower-cost $0-consult alternatives (Dec 2026):</div>
        <div class="row"><span>Affinity Direct (FDA generic, 2-day)</span><span class="price">$2.27/dose</span></div>
        <div class="row"><span>Affinity Direct Daily Tadalafil 5mg</span><span class="price">$22.67/30d</span></div>
        <div class="row"><span>Helimeds (FDA sildenafil, $0 consult)</span><span class="price">$2.50/dose</span></div>
        <div class="row"><span>Wellorithm (FDA tadalafil, $0 consult)</span><span class="price">$2.63/dose</span></div>
        <div class="row"><span>HealthyMale (no auto-ship, $0 consult)</span><span class="price">$1.98/dose</span></div>
        <div class="btns">
          <a class="btn" href="${u(clinic.altPath)}" target="_blank" rel="noopener">Compare alternatives</a>
          <a class="btn sec" href="${u(clinic.cancelPath)}" target="_blank" rel="noopener">Cancel guide</a>
        </div>
        <div class="ft">Zero health data read or sent. Switch 7-10 days before renewal for zero gap. Some of the links are from our partners. We might earn a commission if you click one.</div>
      </div>
    </div>
  `;

  shadow.getElementById("edmp-close").addEventListener("click", () => {
    try { sessionStorage.setItem(DISMISS_KEY, "1"); } catch (_) {}
    host.remove();
  });

  document.body.appendChild(host);
})();
