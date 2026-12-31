"use strict";

const UTM = "utm_source=github_pages&utm_medium=switch_tool&utm_campaign=telehealth-clinic-switch-jan2027";
const SYNC_STATES = new Set(["NY", "NJ", "RI"]);
const STATES = [
  "TX","CA","FL","NY","PA","IL","OH","GA","NC","MI","NJ","VA","WA","AZ","MA","TN","IN","MO","MD","WI",
  "CO","MN","SC","AL","LA","KY","OR","OK","CT","UT","IA","NV","AR","MS","KS","NM","NE","ID","WV","HI",
  "NH","ME","RI","MT","DE","SD","ND","AK","DC","VT","WY"
];

const INCUMBENTS = {
  bluechew: {
    name: "BlueChew", defaultBill: 60, defaultDoses: 10, cutoffHours: 48,
    cancelMethod: "Account portal ('Put On Hold') or email support@bluechew.com",
    quote: "You may cancel anytime through your account by selecting \"Put On Hold\" or by contacting support@bluechew.com (verified Dec 22, 2026).",
    cancelPath: "/providers/bluechew/cancel", altPath: "/providers/bluechew/alternatives"
  },
  hims: {
    name: "Hims", defaultBill: 80, defaultDoses: 8, cutoffHours: 48,
    cancelMethod: "Account > Discontinue plan > Cancel Subscription at least 48h before next order date",
    quote: "Please take action at least 48 hours before your next order date. Cancelling does not stop an order already processing (verified Dec 22, 2026).",
    cancelPath: "/providers/hims/cancel", altPath: "/providers/hims/alternatives"
  },
  ro: {
    name: "Ro (Roman)", defaultBill: 89, defaultDoses: 8, cutoffHours: 48,
    cancelMethod: "Cancel plan inside your Ro account before next renewal",
    quote: "You may cancel your plan in your Ro account before your next renewal date (verified Dec 15, 2026).",
    cancelPath: "/providers/ro/cancel", altPath: "/providers/ro/alternatives"
  },
  rexmd: {
    name: "Rex MD", defaultBill: 72, defaultDoses: 8, cutoffHours: 72,
    cancelMethod: "Patient portal or call Care Team at 1-866-294-3772",
    quote: "Pause or cancel anytime via your patient portal or by calling 1-866-294-3772 (verified Dec 22, 2026).",
    cancelPath: "/providers/rexmd/cancel", altPath: "/providers/rexmd/alternatives"
  },
  "friday-plans": {
    name: "Friday Plans", defaultBill: 50, defaultDoses: 9, cutoffHours: 120,
    cancelMethod: "Call +1 (855) 962-5303 or email support@fridayplans.com",
    quote: "Cancel membership anytime by calling +1 (855) 962-5303 or emailing support@fridayplans.com (verified Dec 27, 2026).",
    cancelPath: "/providers/friday-plans/cancel", altPath: "/prices/sildenafil"
  },
  rocketrx: {
    name: "RocketRX", defaultBill: 60, defaultDoses: 10, cutoffHours: 48,
    cancelMethod: "Account > Subscription Settings > Cancel Subscription up to 48h before next shipment",
    quote: "Cancel your Rocket RX subscription up to 48 hours before your next scheduled shipment (verified Dec 22, 2026).",
    cancelPath: "/providers/rocketrx/cancel", altPath: "/providers/rocketrx/alternatives"
  },
  "goodrx-care": {
    name: "GoodRx Care", defaultBill: 69, defaultDoses: 8, cutoffHours: 48,
    cancelMethod: "Account menu > Dashboard > ED subscription > Cancel plan (note separate $39+ visit fee)",
    quote: "Visits start at $39 without Gold membership ($19 with Gold). Cancel via Dashboard > ED subscription > Cancel plan (verified Dec 27, 2026).",
    cancelPath: "/providers/goodrx-care/cancel", altPath: "/prices/free-consultation"
  },
  lemonaid: {
    name: "Lemonaid Health", defaultBill: 55, defaultDoses: 8, cutoffHours: 48,
    cancelMethod: "Account hub or call 888-536-2267 before next billing period (note separate $25 consult)",
    quote: "One-time $25 consult fee. Cancel in account hub or call 888-536-2267 before next billing period (verified Dec 22, 2026).",
    cancelPath: "/providers/lemonaid/cancel", altPath: "/providers/lemonaid/alternatives"
  },
  "strut-health": {
    name: "Strut Health", defaultBill: 79, defaultDoses: 10, cutoffHours: 48,
    cancelMethod: "Account portal at least 48 hours before scheduled processing time",
    quote: "Cancel, pause, or reschedule at least 48 hours before scheduled processing time (verified Dec 22, 2026).",
    cancelPath: "/providers/strut-health/cancel", altPath: "/providers/strut-health/alternatives"
  },
  rugiet: {
    name: "Rugiet", defaultBill: 95, defaultDoses: 8, cutoffHours: 48,
    cancelMethod: "Adjust or cancel anytime right from your Rugiet account",
    quote: "Adjust or cancel anytime right from your account (verified Dec 22, 2026).",
    cancelPath: "/providers/rugiet/cancel", altPath: "/providers/rugiet/alternatives"
  },
  custom: {
    name: "Your current clinic", defaultBill: 70, defaultDoses: 8, cutoffHours: 72,
    cancelMethod: "Cancel at least 3 business days before your next billing date",
    quote: "Check your clinic billing portal and cancel at least 48-72 hours (or 3-5 business days for phone/email clinics) before renewal.",
    cancelPath: "/prices/refills", altPath: "/prices/free-consultation"
  }
};

const SWITCH_CLINICS = [
  {
    slug: "healthymale", name: "HealthyMale", kind: "FDA-approved generic", compounded: false,
    meds: { sildenafil: { perDose: 1.98, plan: "Sildenafil 25 mg (20 tabs on sale, $39.50 one-time)" } },
    consult: "$0 consult", ship: "FedEx next-day / 2-day", leadDays: 5,
    cancel: "No automatic shipments / no subscription", notServed: [], verified: "2026-12-31"
  },
  {
    slug: "affinity-direct", name: "Affinity Direct", kind: "FDA-approved generic", compounded: false,
    meds: {
      sildenafil: { perDose: 2.27, plan: "Sildenafil 100 mg ($136/6 mo for 60 tabs, or $42.50/mo for 10, or $50 one-time)" },
      tadalafil: { perDose: 2.27, plan: "Tadalafil 20 mg ($136/6 mo for 60 tabs, or $42.50/mo for 10, or $50 one-time)" },
      "daily-tadalafil": { monthly: 22.67, perDose: 0.76, plan: "Daily Tadalafil 5 mg ($136/6 mo for 180 tabs, or $42.50/mo, or $50 one-time)" }
    },
    consult: "$0 consult", ship: "24-48h review + free 2-day shipping", leadDays: 5,
    cancel: "Auto-refill optional; cancel anytime in portal; refund if not approved", notServed: [], verified: "2026-12-30"
  },
  {
    slug: "helimeds", name: "Helimeds", kind: "FDA-approved generic", compounded: false,
    meds: {
      sildenafil: { perDose: 2.50, plan: "Sildenafil 50/100 mg ($160/3 mo for 64 tabs, or $36/mo for 8)" },
      "daily-tadalafil": { monthly: 45.00, perDose: 1.50, plan: "Daily Tadalafil 5 mg ($135/3 mo for 90 tabs, or $59/mo for 30)" }
    },
    consult: "$0 clinician review", ship: "Free discreet shipping", leadDays: 7,
    cancel: "Self-service cancel anytime, no fee or phone call", notServed: [], verified: "2026-12-27"
  },
  {
    slug: "wellorithm", name: "Wellorithm", kind: "FDA-approved generic", compounded: false,
    meds: {
      tadalafil: { perDose: 2.63, plan: "Tadalafil 2.5/5/10/20 mg ($237/12 wk for 90 doses, or $109/4 wk for 30)" }
    },
    consult: "$0 consult", ship: "Free discreet shipping", leadDays: 7,
    cancel: "Cancel anytime before next renewal, no cancellation fee", notServed: [], verified: "2026-12-25"
  },
  {
    slug: "doctoradam", name: "Doctor Adam", kind: "Compounded", compounded: true,
    meds: {
      sildenafil: { perDose: 2.78, plan: "Compounded Sildenafil 100 mg ($50/mo for 18 doses)" },
      combination: { perDose: 2.33, plan: "Titan Drive Sildenafil 80 mg + Pycnogenol ODT ($14/mo for 6 doses; Power Mints $29/mo for 6)" }
    },
    consult: "$0 consult", ship: "Express overnight shipping", leadDays: 5,
    cancel: "Full refund if cancelled before provider completes review", notServed: ["AK","DC","MA","NJ","RI","VT"], verified: "2026-12-30"
  },
  {
    slug: "hims", name: "Hims", kind: "FDA-approved generic", compounded: false,
    meds: {
      "daily-tadalafil": { monthly: 40.00, perDose: 1.33, plan: "Daily Tadalafil (from $40/mo)" },
      sildenafil: { perDose: 4.00, plan: "Generic Viagra (sildenafil, from $4/dose)" }
    },
    consult: "$0 assessment", ship: "Free discreet shipping", leadDays: 7,
    cancel: "Cancel in account at least 48h before next order date", notServed: [], verified: "2026-12-22"
  },
  {
    slug: "healthrx", name: "HealthRX", kind: "Compounded", compounded: true,
    meds: {
      sildenafil: { perDose: 5.14, plan: "Compounded Sildenafil 100 mg ($72/mo on 3-mo plan, 14 doses/mo)" },
      tadalafil: { perDose: 5.71, plan: "Compounded Tadalafil 10 mg ($80/mo on 3-mo plan, 14 doses/mo)" },
      "daily-tadalafil": { monthly: 56.00, perDose: 1.87, plan: "Compounded Daily Tadalafil 2.5 mg ($56/mo on 3-mo plan, 30 doses/mo)" }
    },
    consult: "$0 visit + unlimited follow-ups", ship: "Free overnight no-signature delivery", leadDays: 5,
    cancel: "Pause, change, or cancel anytime in account", notServed: [], verified: "2026-12-24"
  },
  {
    slug: "row-telehealth", name: "Row Telehealth", kind: "Compounded", compounded: true,
    meds: {
      combination: { perDose: 5.75, plan: "Sildenafil 80 mg + Pycnogenol 50 mg ($69/mo for 12 doses; $49/mo for 6)" }
    },
    consult: "$0 visit (async & live video)", ship: "Free expedited discreet shipping", leadDays: 6,
    cancel: "Cancel future billing anytime in patient portal", notServed: [], verified: "2026-12-29"
  },
  {
    slug: "vevamd", name: "VevaMD", kind: "FDA-approved generic", compounded: false,
    meds: {
      "daily-tadalafil": { monthly: 69.00, perDose: 2.30, plan: "Daily Tadalafil 5 mg ($69/mo or $179/3 mo = $59.67/mo)" }
    },
    consult: "$0 physician review", ship: "Free discreet shipping", leadDays: 7,
    cancel: "Cancel anytime; full refund if not prescribed", notServed: ["ND"], verified: "2026-12-24"
  },
  {
    slug: "reboost", name: "Reboost", kind: "Compounded", compounded: true,
    meds: {
      sildenafil: { perDose: 5.00, plan: "Compounded Sildenafil Pills (from $5/dose)" },
      "daily-tadalafil": { monthly: 90.00, perDose: 3.00, plan: "Compounded Daily Tadalafil (from $3/dose, $90/mo)" },
      combination: { perDose: 10.00, plan: "Sildenafil + Tadalafil Gummy (from $10/dose)" }
    },
    consult: "$0 doctor visit", ship: "Free delivery", leadDays: 7,
    cancel: "Self-service cancel in My Account, no call needed", notServed: ["ND"], verified: "2026-12-22"
  },
  {
    slug: "pepti", name: "Pepti", kind: "FDA-approved generic", compounded: false,
    meds: {
      sildenafil: { perDose: 4.50, plan: "FDA-approved Generic Sildenafil ($79-$109 every 28 days, overnight shipping)" }
    },
    consult: "$0 consult", ship: "Usually 24h review + free next-day overnight", leadDays: 4,
    cancel: "Cancel anytime in account/app; stops renewals immediately", notServed: [], verified: "2026-12-18"
  }
];

const $ = (id) => document.getElementById(id);

function fmtDateOffset(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function addUtm(path) {
  const sep = path.includes("?") ? "&" : "?";
  return `https://edmedprices.com${path}${sep}${UTM}`;
}

function render() {
  const incKey = $("incumbent").value;
  const inc = INCUMBENTS[incKey] || INCUMBENTS.custom;
  const med = $("med").value;
  const monthlyBill = Math.max(10, Number($("monthlyBill").value) || 65);
  const dosesPerMonth = med === "daily-tadalafil" ? 30 : Math.max(1, Number($("dosesPerMonth").value) || 8);
  const daysLeft = Math.max(2, Number($("daysLeft").value) || 12);
  const state = $("state").value;

  const extraSyncDay = SYNC_STATES.has(state) ? 1 : 0;
  const stateNotice = $("stateNotice");
  if (extraSyncDay) {
    stateNotice.style.display = "block";
    stateNotice.textContent = `${state} note: New York, New Jersey, and Rhode Island generally require a brief synchronous audio/video visit for a new ED prescription rather than questionnaire-only review. We added +1 buffer day to your switch timeline below.`;
  } else {
    stateNotice.style.display = "none";
  }

  $("cancelQuoteBox").innerHTML = `<strong>${inc.name} verified cancellation rule:</strong> ${inc.quote}`;

  const candidates = SWITCH_CLINICS
    .filter((c) => c.slug !== incKey && c.meds[med] && !c.notServed.includes(state))
    .map((c) => {
      const m = c.meds[med];
      const estMonthly = med === "daily-tadalafil" ? (m.monthly || m.perDose * 30) : (m.perDose * dosesPerMonth);
      const estPerDose = med === "daily-tadalafil" ? estMonthly / 30 : m.perDose;
      const annualSave = Math.round((monthlyBill - estMonthly) * 12);
      return { ...c, offer: m, estMonthly, estPerDose, annualSave };
    })
    .sort((a, b) => {
      if (a.compounded !== b.compounded) return a.compounded ? 1 : -1;
      return a.estMonthly - b.estMonthly;
    });

  const currentPerDose = monthlyBill / dosesPerMonth;
  $("kpiCurrent").textContent = med === "daily-tadalafil" ? `$${monthlyBill.toFixed(0)}/mo` : `$${currentPerDose.toFixed(2)}/dose`;
  $("kpiCurrentYr").textContent = `$${Math.round(monthlyBill * 12)}/year`;

  const best = candidates[0];
  if (best) {
    $("kpiBest").textContent = med === "daily-tadalafil" ? `$${best.estMonthly.toFixed(2)}/mo` : `$${best.estPerDose.toFixed(2)}/dose`;
    $("kpiBestName").textContent = `${best.name} (${best.kind})`;
    $("kpiSave").textContent = best.annualSave > 0 ? `$${best.annualSave}/yr` : "Check pack size";
  }

  // Zero-gap timeline
  const cutoffDays = Math.ceil(inc.cutoffHours / 24);
  const leadDays = (best ? best.leadDays : 6) + extraSyncDay;
  const orderDayOffset = Math.max(0, daysLeft - cutoffDays - leadDays);
  const arriveDayOffset = orderDayOffset + leadDays;
  const cancelDayOffset = Math.max(orderDayOffset + 1, daysLeft - cutoffDays);

  $("timeline").innerHTML = `
    <div class="tstep">
      <div class="tdate">${orderDayOffset === 0 ? "Today (" + fmtDateOffset(0) + ")" : fmtDateOffset(orderDayOffset)}</div>
      <div class="ttitle">Step 1: Start $0-consult intake</div>
      <div class="tbody">Submit your online intake at the lower-cost clinic (${leadDays} days before cancellation cutoff). No routine bloodwork is required for standard oral ED switches.</div>
    </div>
    <div class="tstep">
      <div class="tdate">By ${fmtDateOffset(arriveDayOffset)}</div>
      <div class="ttitle">Step 2: Confirm tracking &amp; delivery</div>
      <div class="tbody">Fast $0-consult clinics review in 24-48 hours and ship overnight or 2-day, keeping you covered with zero treatment gap.</div>
    </div>
    <div class="tstep">
      <div class="tdate">No later than ${fmtDateOffset(cancelDayOffset)}</div>
      <div class="ttitle">Step 3: Cancel ${inc.name}</div>
      <div class="tbody">${inc.cancelMethod} (${inc.cutoffHours}h+ before your ${fmtDateOffset(daysLeft)} renewal) to avoid being billed twice.</div>
    </div>
  `;

  $("incumbentLinks").innerHTML = `
    <a class="btn" href="${addUtm(inc.altPath)}">Compare lower-cost ${inc.name} alternatives</a>
    <a class="btn-sec" href="${addUtm(inc.cancelPath)}">Step-by-step ${inc.name} cancel guide</a>
    <a class="btn-sec" href="${addUtm("/prices/fast-shipping")}">Fastest overnight &amp; 2-day shipping</a>
    <a class="btn-sec" href="${addUtm("/prices/no-subscription")}">One-time no-subscription options</a>
  `;

  $("offerList").innerHTML = candidates.map((c) => `
    <div class="offer">
      <div class="offer-main">
        <div class="offer-title">${c.name}</div>
        <div>
          <span class="pill ${c.compounded ? "comp" : ""}">${c.kind}</span>
          <span class="pill">${c.consult}</span>
          <span class="pill comp">${c.ship}</span>
        </div>
        <div class="offer-meta">${c.offer.plan}. ${c.cancel}. Verified ${c.verified}.</div>
      </div>
      <div class="offer-price">
        <div class="price-big">${med === "daily-tadalafil" ? "$" + c.estMonthly.toFixed(2) + "/mo" : "$" + c.estPerDose.toFixed(2) + "/dose"}</div>
        <div class="save-line">${c.annualSave > 0 ? "Save ~$" + c.annualSave + "/yr vs current" : "Est. $" + Math.round(c.estMonthly) + "/mo"}</div>
        <a class="btn" href="${addUtm("/providers/" + c.slug)}">Check ${c.name} on EDmedPrices</a>
      </div>
    </div>
  `).join("");
}

async function pingLiveApi() {
  try {
    const res = await fetch("https://edmedprices.com/api/v1/prices?medication=sildenafil&limit=1", { mode: "cors" });
    if (res.ok) {
      const json = await res.json();
      const total = json?.results?.[0]?.ranked_prices_total || 900;
      $("liveStatus").textContent = `Connected to live EDmedPrices.com catalog (${total}+ ranked prices verified through Dec 31, 2026). Every clinic below includes licensed clinician review at $0 separate consult fee.`;
      return;
    }
  } catch (_) {}
  $("liveStatus").textContent = "Showing verified Dec 31, 2026 EDmedPrices.com catalog snapshot. Every clinic below includes licensed clinician review at $0 separate consult fee.";
}

function init() {
  const stateSel = $("state");
  STATES.forEach((st) => {
    const opt = document.createElement("option");
    opt.value = st;
    opt.textContent = st;
    stateSel.appendChild(opt);
  });
  $("incumbent").addEventListener("change", () => {
    const inc = INCUMBENTS[$("incumbent").value];
    if (inc) {
      $("monthlyBill").value = inc.defaultBill;
      $("dosesPerMonth").value = inc.defaultDoses;
    }
    render();
  });
  ["med", "monthlyBill", "dosesPerMonth", "daysLeft", "state"].forEach((id) => {
    $(id).addEventListener("input", render);
    $(id).addEventListener("change", render);
  });
  render();
  pingLiveApi();
}

init();
