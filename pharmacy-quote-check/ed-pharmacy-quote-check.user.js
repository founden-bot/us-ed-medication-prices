// ==UserScript==
// @name         ED Pharmacy Quote vs. Online Price Check (Private)
// @namespace    https://edmedprices.com/
// @version      2.0.0
// @description  Compare exact US generic tablet packs with delivery and a separate visit. Scan a local QR code for the same pack or open a printable sheet to compare your own quote.
// @antifeature  tracking Links to EDmedPrices.com identify Greasy Fork as the source. Price selections are local until you open a link.
// @require      https://cdn.jsdelivr.net/npm/qrcode-generator@2.0.4/dist/qrcode.js#sha256=79ec86f82856005b1c887905cfccfcfbec3821ca61c7fd5a952faa5f778f791c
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
// @noframes
// @run-at       document-idle
// ==/UserScript==

(function () {
  "use strict";
  const embedded = true;
  const endpoint = "https://edmedprices.com/data/ed-visit-packs.json";
  const handout = "https://founden-bot.github.io/us-ed-medication-prices/pharmacy-quote-check/handout/";
  const originTag = embedded ? "utm_source=greasyfork&utm_medium=userscript" : "utm_source=github_pages&utm_medium=handout";
  const meds = {sildenafil:"Sildenafil",tadalafil:"Tadalafil","daily-tadalafil":"Daily tadalafil",vardenafil:"Vardenafil",avanafil:"Avanafil"};
  const icon = "<svg width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n  \n  <rect width=\"64\" height=\"64\" rx=\"15\" fill=\"#1769E8\" fill-opacity=\"0.1\"/>\n  <path fill=\"#1769E8\" d=\"M12 46.23L20.52 12.13L32.33 14.1L30.36 21.31L26.21 21.31L26.21 36.83L28.39 36.83C31.67 30.49 39.32 26.99 45.44 28.74C53.22 30.96 54.62 44.04 46.75 48.85C40.78 52.5 24.24 54.1 12 46.23Z\"/>\n</svg>\n";
  const styles = `:host{all:initial;color-scheme:light}
*{box-sizing:border-box}
.sheet,.open-check{font:400 16px/1.43 "IBM Plex Sans",system-ui,sans-serif;letter-spacing:normal;color:#181818;text-align:left;background:#fff;--line:#dedede;--blue:#1769e8;--soft:#f6f6f6;--ink:#181818;overflow-wrap:anywhere;white-space:normal}
.sheet{max-width:640px;margin:auto;padding:26px 20px}
.open-check,.sheet.pop{position:fixed;bottom:14px;right:14px;z-index:2147483647;box-shadow:0 6px 36px #0002;border:1px solid var(--line);border-radius:18px}
.sheet.pop{width:min(430px,calc(100vw - 28px));max-height:calc(100dvh - 28px);overflow-y:auto;overscroll-behavior:contain;padding:18px;font-size:15px}
.sheet [hidden],.open-check[hidden],.sheet[hidden]{display:none!important}
.sheet h1,.sheet h2,.sheet p,.sheet fieldset,.sheet legend,.sheet dl,.sheet dd{margin:0;padding:0;border:0}
.sheet h1,.sheet h2{font-family:Fraunces,Georgia,serif;letter-spacing:-.025em;font-weight:600;line-height:1.13}
.sheet h1{font-size:clamp(28px,6vw,36px);margin:18px 0 6px}
.sheet.pop h1{font-size:25px;margin-top:12px}
.sheet h2{font-size:24px}
.sheet .brand,.sheet .row,.sheet .spread,.sheet .take{display:flex;align-items:center;gap:8px}
.sheet .spread,.sheet .row{justify-content:space-between}
.sheet .brand{font-weight:650;font-size:16px;letter-spacing:-.035em}
.sheet .brand svg{width:29px;height:29px}
.sheet .muted,.sheet small{font-size:14px;color:#505050;line-height:1.37}
.sheet small{display:block}
.sheet fieldset{margin-top:14px;min-width:0}
.sheet legend,.sheet label{font-size:14px;display:block;font-weight:600;margin-bottom:6px}
.sheet .group{display:flex;flex-flow:row wrap;gap:6px}
.sheet button,.open-check,.sheet input,.sheet a.main{font:inherit;line-height:1.2;font-size:15px;font-weight:500;cursor:pointer;min-height:40px;padding:9px 13px;border:1px solid #d5d5d5;background:#fff;color:#161616;border-radius:12px;text-align:center}
.sheet button:hover,.open-check:hover,.sheet button[aria-pressed=true]{background:#f1f1f1;border-color:#333}
.sheet button[aria-pressed=true]{box-shadow:inset 0 0 0 1px #222;font-weight:600}
.sheet button:focus-visible,.sheet input:focus-visible,.sheet a:focus-visible,.open-check:focus-visible{outline:2px solid #151515;outline-offset:3px}
.sheet button.plain{border:0;text-decoration:underline;font-size:14px;padding:6px 3px;background:transparent}
.sheet .panel{border:1px solid var(--line);border-radius:18px;padding:18px;margin-top:18px;break-inside:avoid}
.sheet .heading{font-weight:600;margin:12px 0 6px}
.sheet .row{margin:5px 0;align-items:baseline;font-variant-numeric:tabular-nums}
.sheet dd{text-align:right;font-weight:500;white-space:nowrap}
.sheet .sum{border-top:1px solid var(--line);margin:10px 0 4px;padding-top:10px;font-weight:600;font-size:17px}
.sheet .sum dd{font-weight:650}
.sheet .take{gap:15px;margin-top:14px;padding:12px;background:var(--soft);border-radius:14px;flex-wrap:wrap}
.sheet .take>div{flex:1;min-width:145px}
.sheet canvas{width:152px;height:152px;display:block;max-width:100%;object-fit:contain;image-rendering:pixelated}
.sheet a{color:inherit;text-underline-offset:3px}
.sheet a.main{display:block;margin-top:9px;padding:12px 10px;color:#fff;text-decoration:none;background:var(--blue);border:0;font-weight:600}
.sheet .notice{margin:12px 0 0}
.sheet .option{margin-top:16px;border-top:1px solid var(--line);padding-top:12px;break-inside:avoid}
.sheet .option .row{font-weight:600}
.sheet .quote{margin:16px 0 0}
.sheet input{cursor:text;font-weight:400;text-align:left;max-width:100%;font-size:16px}
.sheet .print{width:100%;margin-top:14px}
.sheet .foot{margin-top:20px;border-top:1px solid var(--line);padding-top:12px}
.sheet .foot p+p{margin-top:7px}
@media(max-width:440px){
  .sheet,.sheet.pop{padding:14px}
  .sheet button{padding:8px 10px;font-size:14px}
  .sheet .panel{padding:12px}
  .sheet .take{justify-content:center;gap:7px}
  .sheet .take>div{min-width:124px}
  .sheet canvas{width:134px;height:134px}
}
@media print{
  @page{size:letter;margin:.55in}
  .sheet{font-size:12pt;padding:0;max-width:none}
  .sheet .no-print,.sheet button,.sheet a.main{display:none!important}
  .sheet .panel{margin-top:12pt}
  .sheet .take{background:#fff;margin-top:8px;padding:0}
  .sheet canvas{width:1.65in;height:1.65in}
  .sheet .foot{margin-top:10pt}
  .sheet .take a.main{display:inline!important;background:#fff;color:#111;text-decoration:underline;text-align:left;padding:0}
}
`;
  // The dated catalogue is used only if the public file is unreachable.
  const snapshot = {"source":"EDmedPrices.com","license":"CC BY 4.0","unit":"US cents before tax","reviewDays":21,"visit":{"name":"Sesame","initial":3900,"checked":"2026-12-22","renewal":3600,"renewalChecked":"2026-12-22"},"packs":[{"medicine":"daily-tadalafil","mg":2.5,"count":28,"seller":"Pepti","pharmacy":false,"checked":"2026-12-18","feeChecked":"2026-12-18","tablets":12900,"shipping":0,"total":12900,"withVisit":null,"repeat":{"total":12900,"cadence":"every 28 days"},"path":"/providers/pepti?offer=u1d0xc&quote=dJh_Z3E8NwD6DcDJBTky"},{"medicine":"daily-tadalafil","mg":2.5,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":583,"shipping":525,"total":1108,"withVisit":5008,"repeat":null,"path":"/providers/cost-plus-drugs?offer=140cqg6&quote=Q2QkcQ6kBtjuvkCoayre"},{"medicine":"daily-tadalafil","mg":2.5,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":5700,"shipping":0,"total":5700,"withVisit":null,"repeat":{"total":5700,"cadence":"a month"},"path":"/providers/us-quick-health?offer=tuxcxn&quote=KywG6JebUGXP705evUPz"},{"medicine":"daily-tadalafil","mg":2.5,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":7700,"shipping":0,"total":7700,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=zwwmh&quote=V6UURj7Y9dsfPMMIGu80"},{"medicine":"daily-tadalafil","mg":2.5,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":666,"shipping":525,"total":1191,"withVisit":5091,"repeat":null,"path":"/providers/cost-plus-drugs?offer=6nxrn2&quote=7aa68bA4pGjs6iBe1RR9"},{"medicine":"daily-tadalafil","mg":2.5,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":748,"shipping":525,"total":1273,"withVisit":5173,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1ic9wyw&quote=d1cjH8HlpKweRrM_LISy"},{"medicine":"daily-tadalafil","mg":5,"count":28,"seller":"RespondWell","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-27","tablets":6000,"shipping":0,"total":6000,"withVisit":null,"repeat":{"total":6000,"cadence":"a month"},"path":"/providers/respondwell?offer=19w27ym&quote=ALM79B4i8Ffwa8ra4O2f"},{"medicine":"daily-tadalafil","mg":5,"count":28,"seller":"Pepti","pharmacy":false,"checked":"2026-12-18","feeChecked":"2026-12-18","tablets":13900,"shipping":0,"total":13900,"withVisit":null,"repeat":{"total":13900,"cadence":"every 28 days"},"path":"/providers/pepti?offer=gzi9i4&quote=pqMEEbyz8C_aj0bMoByY"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":597,"shipping":525,"total":1122,"withVisit":5022,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1x1ny0c&quote=mkSJyQIyyg3A59ttZIfn"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":4250,"shipping":0,"total":4250,"withVisit":null,"repeat":{"total":4250,"cadence":"a month"},"path":"/providers/affinity-direct?offer=1sjh1te&quote=8LUucjRfPCN4WrwLxSJN"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"PlexusDx","pharmacy":false,"checked":"2026-12-26","feeChecked":"2026-12-25","tablets":4900,"shipping":0,"total":4900,"withVisit":null,"repeat":{"total":4900,"cadence":"a month"},"path":"/providers/plexusdx?offer=1yx469r&quote=ppDF8FtdUDda7kLDXQXU"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":5000,"shipping":0,"total":5000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=1mw9qzp&quote=ftsER31gZ9VokwMQVsmT"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"Helimeds","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":5900,"shipping":0,"total":5900,"withVisit":null,"repeat":{"total":5900,"cadence":"a month"},"path":"/providers/helimeds?offer=4fif00&quote=BY15OPFyLvOdOKGmsi5N"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":5900,"shipping":0,"total":5900,"withVisit":null,"repeat":{"total":5900,"cadence":"a month"},"path":"/providers/us-quick-health?offer=1qe6nj9&quote=smuz8d5lwb3WwROectp1"},{"medicine":"daily-tadalafil","mg":5,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":7900,"shipping":0,"total":7900,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=hht911&quote=9Mqs4N4A_-ujqp2id6rV"},{"medicine":"daily-tadalafil","mg":5,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":693,"shipping":525,"total":1218,"withVisit":5118,"repeat":null,"path":"/providers/cost-plus-drugs?offer=y3cysq&quote=ODrVjZgG1o_QYIJaHWf_"},{"medicine":"daily-tadalafil","mg":5,"count":60,"seller":"Helimeds","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":12000,"shipping":0,"total":12000,"withVisit":null,"repeat":{"total":12000,"cadence":"every 2 months"},"path":"/providers/helimeds?offer=rppj0t&quote=FYgSSscBjffXdRfkuoSH"},{"medicine":"daily-tadalafil","mg":5,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":790,"shipping":525,"total":1315,"withVisit":5215,"repeat":null,"path":"/providers/cost-plus-drugs?offer=18xa4om&quote=3RoUZ9z7qopKiwujhMT_"},{"medicine":"daily-tadalafil","mg":5,"count":90,"seller":"PlexusDx","pharmacy":false,"checked":"2026-12-26","feeChecked":"2026-12-25","tablets":8700,"shipping":0,"total":8700,"withVisit":null,"repeat":{"total":8700,"cadence":"every 3 months"},"path":"/providers/plexusdx?offer=14qu907&quote=9HERLE7dfPNj5jO1U5WK"},{"medicine":"daily-tadalafil","mg":5,"count":90,"seller":"RespondWell","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-27","tablets":9000,"shipping":0,"total":9000,"withVisit":null,"repeat":{"total":9000,"cadence":"every 3 months"},"path":"/providers/respondwell?offer=rtw5uw&quote=J04XRawRxkoLX3me2y18"},{"medicine":"daily-tadalafil","mg":5,"count":90,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":10200,"shipping":0,"total":10200,"withVisit":null,"repeat":{"total":10200,"cadence":"every 3 months"},"path":"/providers/affinity-direct?offer=1b8vjxc&quote=jxiMbZ-0sws4GUk5HcD9"},{"medicine":"daily-tadalafil","mg":5,"count":90,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":12000,"shipping":0,"total":12000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=7zjn6n&quote=pUhE7OwyK6aClz-S7NdF"},{"medicine":"daily-tadalafil","mg":5,"count":90,"seller":"Helimeds","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":13500,"shipping":0,"total":13500,"withVisit":null,"repeat":{"total":13500,"cadence":"every 3 months"},"path":"/providers/helimeds?offer=1ku2jav&quote=Pp08rF2NAZe-Q-JO9CUX"},{"medicine":"daily-tadalafil","mg":5,"count":180,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":13600,"shipping":0,"total":13600,"withVisit":null,"repeat":{"total":13600,"cadence":"every 6 months"},"path":"/providers/affinity-direct?offer=ld29lg&quote=YHN2yn-dpHYZRt44ls_a"},{"medicine":"daily-tadalafil","mg":5,"count":180,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":16000,"shipping":0,"total":16000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=4x1rwl&quote=jNIu6xxLsXIKBRl-J96V"},{"medicine":"daily-tadalafil","mg":5,"count":360,"seller":"RespondWell","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-27","tablets":27000,"shipping":0,"total":27000,"withVisit":null,"repeat":{"total":27000,"cadence":"every 12 months"},"path":"/providers/respondwell?offer=120pjo7&quote=Qo_rQfJp-4tZtURv5stB"},{"medicine":"daily-tadalafil","mg":5,"count":360,"seller":"Telean Rx","pharmacy":false,"checked":"2026-12-27","feeChecked":"2026-12-27","tablets":64800,"shipping":0,"total":64800,"withVisit":null,"repeat":{"total":64800,"cadence":"every 12 months"},"path":"/providers/telean-rx?offer=rfykry&quote=_vfkbWrhoSKk_uCv67tA"},{"medicine":"sildenafil","mg":25,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":4200,"shipping":0,"total":4200,"withVisit":null,"repeat":{"total":4200,"cadence":"a month"},"path":"/providers/us-quick-health?offer=t0npnw&quote=OEkpQI1q0-Tsyhm6yTAy"},{"medicine":"sildenafil","mg":25,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6200,"shipping":0,"total":6200,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=11i1njs&quote=51yTEpjvte6yjBZBuXjA"},{"medicine":"sildenafil","mg":25,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":584,"shipping":525,"total":1109,"withVisit":5009,"repeat":null,"path":"/providers/cost-plus-drugs?offer=dkrps0&quote=Wn8RBUNjR366MnRRPYpx"},{"medicine":"sildenafil","mg":25,"count":30,"seller":"Strut Health","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":4800,"shipping":0,"total":4800,"withVisit":null,"repeat":{"total":4800,"cadence":"every 3 months"},"path":"/providers/strut-health?offer=1wtaf66&quote=CfS7Mxtf1feuJJz9FXne"},{"medicine":"sildenafil","mg":25,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":5900,"shipping":0,"total":5900,"withVisit":null,"repeat":{"total":5900,"cadence":"a month"},"path":"/providers/us-quick-health?offer=q30dy6&quote=aotBIguStE4G1C7ChaCN"},{"medicine":"sildenafil","mg":25,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":7900,"shipping":0,"total":7900,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=jz44n2&quote=HBRbz6O6L5Vm-GLyaSw9"},{"medicine":"sildenafil","mg":25,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":668,"shipping":525,"total":1193,"withVisit":5093,"repeat":null,"path":"/providers/cost-plus-drugs?offer=14fvorm&quote=oB2rWcxXdaXU1Xv_NDdw"},{"medicine":"sildenafil","mg":25,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":752,"shipping":525,"total":1277,"withVisit":5177,"repeat":null,"path":"/providers/cost-plus-drugs?offer=girs3a&quote=TK8PiE6b8M76Nc3yvKPw"},{"medicine":"sildenafil","mg":50,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":4500,"shipping":0,"total":4500,"withVisit":null,"repeat":{"total":4500,"cadence":"a month"},"path":"/providers/us-quick-health?offer=a99qd7&quote=x-SX__Na0GPJ6vNEalWG"},{"medicine":"sildenafil","mg":50,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6500,"shipping":0,"total":6500,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=10colto&quote=Jpaia2z1O-kCHNERoqzI"},{"medicine":"sildenafil","mg":50,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":636,"shipping":525,"total":1161,"withVisit":5061,"repeat":null,"path":"/providers/cost-plus-drugs?offer=16n498w&quote=N_CHssKafTPQsqWWHCZU"},{"medicine":"sildenafil","mg":50,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6400,"shipping":0,"total":6400,"withVisit":null,"repeat":{"total":6400,"cadence":"a month"},"path":"/providers/us-quick-health?offer=1u3dvga&quote=7zwlgaI0ZPdhj_EbEkak"},{"medicine":"sildenafil","mg":50,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":8400,"shipping":0,"total":8400,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=7zd7q6&quote=pn8QQ0mPdTPLwToDUibw"},{"medicine":"sildenafil","mg":50,"count":30,"seller":"Strut Health","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":9600,"shipping":0,"total":9600,"withVisit":null,"repeat":{"total":9600,"cadence":"every 3 months"},"path":"/providers/strut-health?offer=13du7iq&quote=BH1yTNHEXRnQjW1FfCKf"},{"medicine":"sildenafil","mg":50,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":773,"shipping":525,"total":1298,"withVisit":5198,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1x9oz38&quote=p80AtjDfNU31j_CXJtrI"},{"medicine":"sildenafil","mg":50,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":909,"shipping":525,"total":1434,"withVisit":5334,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1ewz9hm&quote=2Tlp8LTG7Bz5l38fy1rH"},{"medicine":"sildenafil","mg":100,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":4900,"shipping":0,"total":4900,"withVisit":null,"repeat":{"total":4900,"cadence":"a month"},"path":"/providers/us-quick-health?offer=1h61h13&quote=2J7OsWG0FaE1rV3N1456"},{"medicine":"sildenafil","mg":100,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6900,"shipping":0,"total":6900,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=9fuaug&quote=vAByDz87lpiSWrc7Pm0C"},{"medicine":"sildenafil","mg":100,"count":10,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":4250,"shipping":0,"total":4250,"withVisit":null,"repeat":{"total":4250,"cadence":"a month"},"path":"/providers/affinity-direct?offer=1m2ql7x&quote=jpCL1dV1PkzRLxYuw6Td"},{"medicine":"sildenafil","mg":100,"count":10,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":5000,"shipping":0,"total":5000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=anjrqg&quote=uNpVSDgZonybQbR34rwn"},{"medicine":"sildenafil","mg":100,"count":16,"seller":"Vyta.co","pharmacy":false,"checked":"2026-12-31","feeChecked":"2026-12-31","tablets":4400,"shipping":0,"total":4400,"withVisit":null,"repeat":null,"path":"/providers/vyta?offer=zl80oa&quote=6vBNaML3yvpRMXC98S5B"},{"medicine":"sildenafil","mg":100,"count":24,"seller":"Vyta.co","pharmacy":false,"checked":"2026-12-31","feeChecked":"2026-12-31","tablets":6000,"shipping":0,"total":6000,"withVisit":null,"repeat":null,"path":"/providers/vyta?offer=qj3d6h&quote=Mrc5iRFViTBlDaeaoG5C"},{"medicine":"sildenafil","mg":100,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":669,"shipping":525,"total":1194,"withVisit":5094,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1byf7f2&quote=SqffRrvmXPhap4k4E1oE"},{"medicine":"sildenafil","mg":100,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6900,"shipping":0,"total":6900,"withVisit":null,"repeat":{"total":6900,"cadence":"a month"},"path":"/providers/us-quick-health?offer=11qm71&quote=TDfhYEVxOIGjhINwr141"},{"medicine":"sildenafil","mg":100,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":8900,"shipping":0,"total":8900,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=15qns64&quote=bMy-Pc-AAxt5-QFv6OJj"},{"medicine":"sildenafil","mg":100,"count":30,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":10200,"shipping":0,"total":10200,"withVisit":null,"repeat":{"total":10200,"cadence":"every 3 months"},"path":"/providers/affinity-direct?offer=1no29xd&quote=4T5JhScR_dYf6T12hPMj"},{"medicine":"sildenafil","mg":100,"count":30,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":12000,"shipping":0,"total":12000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=4chuda&quote=zwy3ofoQ3LJgqPaaROfV"},{"medicine":"sildenafil","mg":100,"count":30,"seller":"Strut Health","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":14400,"shipping":0,"total":14400,"withVisit":null,"repeat":{"total":14400,"cadence":"every 3 months"},"path":"/providers/strut-health?offer=1wnyk8p&quote=ekMjfimh2CWiCP5akdmN"},{"medicine":"sildenafil","mg":100,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":838,"shipping":525,"total":1363,"withVisit":5263,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1qplrem&quote=tCJUH1L1BRgQ0angY8yq"},{"medicine":"sildenafil","mg":100,"count":60,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":13600,"shipping":0,"total":13600,"withVisit":null,"repeat":{"total":13600,"cadence":"every 6 months"},"path":"/providers/affinity-direct?offer=p8acc&quote=ZPebjw7nvEmhgoy04l-U"},{"medicine":"sildenafil","mg":100,"count":60,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":16000,"shipping":0,"total":16000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=ho96nh&quote=qPJaAi-B6PDZ46j-ybvh"},{"medicine":"sildenafil","mg":100,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":1007,"shipping":525,"total":1532,"withVisit":5432,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1u57ewu&quote=Yun5R_sXoovpvSwmSXU-"},{"medicine":"tadalafil","mg":5,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":4200,"shipping":0,"total":4200,"withVisit":null,"repeat":{"total":4200,"cadence":"a month"},"path":"/providers/us-quick-health?offer=1p9kacz&quote=L622WjhYHPJHMLYYuYj8"},{"medicine":"tadalafil","mg":5,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6200,"shipping":0,"total":6200,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=1getfg7&quote=q55MIDnfVyO5zLIxKKtF"},{"medicine":"tadalafil","mg":5,"count":10,"seller":"Strut Health","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":3000,"shipping":0,"total":3000,"withVisit":null,"repeat":{"total":3000,"cadence":"a month"},"path":"/providers/strut-health?offer=1v4x8nr&quote=7wFqHdXxXkRWXKxtm7l3"},{"medicine":"tadalafil","mg":5,"count":30,"seller":"Strut Health","pharmacy":false,"checked":"2026-12-22","feeChecked":"2026-12-22","tablets":7200,"shipping":0,"total":7200,"withVisit":null,"repeat":{"total":7200,"cadence":"every 3 months"},"path":"/providers/strut-health?offer=1kn6741&quote=fOe61yeMzZuh_4ssfqVm"},{"medicine":"tadalafil","mg":10,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":4600,"shipping":0,"total":4600,"withVisit":null,"repeat":{"total":4600,"cadence":"a month"},"path":"/providers/us-quick-health?offer=c6ialh&quote=LwKoK7Ph3EjpjAFk4rmi"},{"medicine":"tadalafil","mg":10,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6600,"shipping":0,"total":6600,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=qnicch&quote=aeoLsthOns50vNLukmhK"},{"medicine":"tadalafil","mg":10,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":686,"shipping":525,"total":1211,"withVisit":5111,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1w30ddl&quote=NL1Dn9y4WnF2Of4T_Hja"},{"medicine":"tadalafil","mg":10,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6400,"shipping":0,"total":6400,"withVisit":null,"repeat":{"total":6400,"cadence":"a month"},"path":"/providers/us-quick-health?offer=1y6ldyr&quote=jjcHdpjhKEM4FfqsLzlA"},{"medicine":"tadalafil","mg":10,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":8400,"shipping":0,"total":8400,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=2ma9v7&quote=-2HzcNHFneHu0dIdJNMB"},{"medicine":"tadalafil","mg":10,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":873,"shipping":525,"total":1398,"withVisit":5298,"repeat":null,"path":"/providers/cost-plus-drugs?offer=zuxd6l&quote=ttXZfXLMuhy_ugYmvvO6"},{"medicine":"tadalafil","mg":10,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":1059,"shipping":525,"total":1584,"withVisit":5484,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1c2f3hb&quote=lRvottUPD7PD2oT-I6Nc"},{"medicine":"tadalafil","mg":20,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":5300,"shipping":0,"total":5300,"withVisit":null,"repeat":{"total":5300,"cadence":"a month"},"path":"/providers/us-quick-health?offer=17hwcgq&quote=O2n6jAhPJw9Zw7b2vK3n"},{"medicine":"tadalafil","mg":20,"count":4,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":7300,"shipping":0,"total":7300,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=hhjcdc&quote=kvUDC7OvUKPnja_ENdqn"},{"medicine":"tadalafil","mg":20,"count":10,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":4250,"shipping":0,"total":4250,"withVisit":null,"repeat":{"total":4250,"cadence":"a month"},"path":"/providers/affinity-direct?offer=giyt6w&quote=Xw5JdsiIHB0ei1cHNQyB"},{"medicine":"tadalafil","mg":20,"count":10,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":5000,"shipping":0,"total":5000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=1rw9stn&quote=2qN2s6GX8KaehD0gM8ah"},{"medicine":"tadalafil","mg":20,"count":16,"seller":"Vyta.co","pharmacy":false,"checked":"2026-12-31","feeChecked":"2026-12-31","tablets":6400,"shipping":0,"total":6400,"withVisit":null,"repeat":null,"path":"/providers/vyta?offer=ki3sac&quote=_Ww-brPwnQlOrXp10ihg"},{"medicine":"tadalafil","mg":20,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":669,"shipping":525,"total":1194,"withVisit":5094,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1hmykip&quote=xwgPdhfPBtWlk2Cu-RDR"},{"medicine":"tadalafil","mg":20,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":6900,"shipping":0,"total":6900,"withVisit":null,"repeat":{"total":6900,"cadence":"a month"},"path":"/providers/us-quick-health?offer=8dw00h&quote=2MKh8gA9X2IvxnDi5KHh"},{"medicine":"tadalafil","mg":20,"count":30,"seller":"US Quick Health","pharmacy":false,"checked":"2026-12-28","feeChecked":"2026-12-28","tablets":8900,"shipping":0,"total":8900,"withVisit":null,"repeat":null,"path":"/providers/us-quick-health?offer=49th8&quote=-Qy07HPqXw0-sXLu80ds"},{"medicine":"tadalafil","mg":20,"count":30,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":10200,"shipping":0,"total":10200,"withVisit":null,"repeat":{"total":10200,"cadence":"every 3 months"},"path":"/providers/affinity-direct?offer=1g2amf2&quote=CalUX5h8c5cfVBPPN03-"},{"medicine":"tadalafil","mg":20,"count":30,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":12000,"shipping":0,"total":12000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=14rrs95&quote=VDnlOSV7m4E8nJL0XnCJ"},{"medicine":"tadalafil","mg":20,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":838,"shipping":525,"total":1363,"withVisit":5263,"repeat":null,"path":"/providers/cost-plus-drugs?offer=18a4yqd&quote=X2LazScIaI3vTgd9Btiq"},{"medicine":"tadalafil","mg":20,"count":60,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":13600,"shipping":0,"total":13600,"withVisit":null,"repeat":{"total":13600,"cadence":"every 6 months"},"path":"/providers/affinity-direct?offer=1v9rh0x&quote=i1BJJB5XdgovNxC3U3qy"},{"medicine":"tadalafil","mg":20,"count":60,"seller":"Affinity Direct","pharmacy":false,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":16000,"shipping":0,"total":16000,"withVisit":null,"repeat":null,"path":"/providers/affinity-direct?offer=2pjwsg&quote=1cFkEc_xKJFnt5EFgb3P"},{"medicine":"tadalafil","mg":20,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":1007,"shipping":525,"total":1532,"withVisit":5432,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1bgebnp&quote=hsnbWHztvPAlNLiRpPWa"},{"medicine":"vardenafil","mg":5,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":8683,"shipping":525,"total":9208,"withVisit":13108,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1v4o6ly&quote=jxptXdsi5aiB2vW1Nzx8"},{"medicine":"vardenafil","mg":5,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":16867,"shipping":525,"total":17392,"withVisit":21292,"repeat":null,"path":"/providers/cost-plus-drugs?offer=11axig&quote=27Jlza1pcw-O4B7jEJaD"},{"medicine":"vardenafil","mg":5,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":25050,"shipping":525,"total":25575,"withVisit":29475,"repeat":null,"path":"/providers/cost-plus-drugs?offer=14th9a0&quote=4ykT9nO8nLbQGvdDm46V"},{"medicine":"vardenafil","mg":10,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":5428,"shipping":525,"total":5953,"withVisit":9853,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1ip8tsk&quote=ojl_w3jRsmzPl4gKw8wm"},{"medicine":"vardenafil","mg":10,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":10355,"shipping":525,"total":10880,"withVisit":14780,"repeat":null,"path":"/providers/cost-plus-drugs?offer=sooat6&quote=Ek-3a2NYPXI5iTzatQO-"},{"medicine":"vardenafil","mg":10,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":15283,"shipping":525,"total":15808,"withVisit":19708,"repeat":null,"path":"/providers/cost-plus-drugs?offer=q8y38g&quote=QjBioKgCVQEK8zdDx9lu"},{"medicine":"vardenafil","mg":20,"count":30,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":4870,"shipping":525,"total":5395,"withVisit":9295,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1gp3pe6&quote=fmgv1Yp0ZdlbiQRlTSN8"},{"medicine":"vardenafil","mg":20,"count":60,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":9240,"shipping":525,"total":9765,"withVisit":13665,"repeat":null,"path":"/providers/cost-plus-drugs?offer=dzajc8&quote=pV9LqOM5f0TpGP6vRd21"},{"medicine":"vardenafil","mg":20,"count":90,"seller":"Cost Plus Drugs","pharmacy":true,"checked":"2026-12-30","feeChecked":"2026-12-30","tablets":13610,"shipping":525,"total":14135,"withVisit":18035,"repeat":null,"path":"/providers/cost-plus-drugs?offer=1rkn3ty&quote=w8fwiyB6cjDOWkB5tdgm"}]};
  const usd = n => "$" + (n/100).toFixed(2);
  const pretty = day => new Date(day+"T00:00:00Z").toLocaleDateString("en-US",{timeZone:"UTC",year:"numeric",month:"short",day:"numeric"});
  const amount = n => Number.isSafeInteger(n) && n >= 0;
  let root, launch, data, selected, isSnapshot, sequence=0;
  const publicDrug = () => {
    const title = location.pathname + " " + document.title;
    if (/sildenafil|viagra/i.test(title)) return "sildenafil";
    if (/tadalafil|cialis/i.test(title)) return /daily/i.test(title) ? "daily-tadalafil" : "tadalafil";
    if (/vardenafil|levitra/i.test(title)) return "vardenafil";
    if (/avanafil|stendra/i.test(title)) return "avanafil";
    return "";
  };
  if (embedded) {
    if (self !== top || !publicDrug()) return;
    const host = document.createElement("div");
    const box = host.attachShadow({mode:"closed"});
    const css = document.createElement("style");
    css.textContent=styles;
    box.append(css);
    launch = add(box,"button","Compare a fill","open-check");
    root = add(box,"section","","sheet pop");
    root.setAttribute("role","dialog");
    root.setAttribute("aria-label","EDmedPrices.com price comparison");
    root.hidden=true;
    document.body.append(host);
    launch.onclick=show;
    root.addEventListener("keydown",event=>{ if(event.key==="Escape") close(); });
  } else {
    root=document.getElementById("fill-sheet");
    show();
  }
  window.addEventListener("pagehide",close);
  window.addEventListener("pageshow",e=>{ if(e.persisted&&!embedded)show(); });
  function close() {
    sequence++;
    root.replaceChildren();
    selected=data=null;
    if(launch){root.hidden=true;launch.hidden=false;launch.focus({preventScroll:true});}
  }
  function add(parent,tag,value="",cls=""){
    const node=document.createElement(tag);
    if(value) node.textContent=value;
    if(cls) node.className=cls;
    parent.append(node);
    return node;
  }
  function button(parent,txt,fn,cls=""){
    const b=add(parent,"button",txt,cls);
    b.type="button"; b.onclick=fn;
    return b;
  }
  function link(parent,txt,href,cls="") {
    const a=add(parent,"a",txt,cls);
    a.href=href; a.target="_blank"; a.rel="noopener noreferrer";a.referrerPolicy="no-referrer";
    return a;
  }
  function getAll() {
    if(embedded) return new Promise((resolve,reject)=>{
      GM_xmlhttpRequest({url:endpoint,method:"GET",anonymous:true,timeout:8500,
        headers:{"Accept":"application/json","Referer":""},
        onload:r=>{try{if(r.status!==200)throw Error(); resolve(JSON.parse(r.responseText));}catch{reject();}},
        onabort:reject,ontimeout:reject,onerror:reject});
    });
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),8500);
    return fetch(endpoint,{credentials:"omit",referrerPolicy:"no-referrer",signal:ctrl.signal})
      .then(r=>{if(!r.ok)throw Error();return r.json();}).finally(()=>clearTimeout(timer));
  }
  function checked(day) {
    const ms=Date.parse(day+"T00:00:00Z");
    const age=Math.floor((Date.now()-ms)/86400000);
    return Number.isInteger(data.reviewDays) && age>=0 && age<=Math.min(data.reviewDays,21);
  }
  function valid(p){
    const v=data.visit;
    return p && Object.hasOwn(meds,p.medicine) && Number.isFinite(p.mg) && p.mg>0 &&
      Number.isInteger(p.count) && p.count>0 && checked(p.checked) && checked(p.feeChecked) &&
      amount(p.tablets) && amount(p.shipping) && amount(p.total) && p.total===p.tablets+p.shipping &&
      /^\/providers\/[a-z0-9-]+\?offer=[a-z0-9]+&quote=[\w-]{20}$/.test(p.path) &&
      (p.pharmacy===true ? v && checked(v.checked) && amount(v.initial) && p.withVisit===p.total+v.initial :
        p.pharmacy===false && p.withVisit===null && (!p.repeat || amount(p.repeat.total)));
  }
  async function show() {
    const ticket=++sequence;
    if(launch){launch.hidden=true;root.hidden=false;}
    root.replaceChildren();
    const head=add(root,"div","","spread");
    const brand=add(head,"div","","brand");
    brand.append(new DOMParser().parseFromString(icon,"image/svg+xml").documentElement);
    add(brand,"span","EDmedPrices.com");
    if(embedded)button(head,"Close",close,"plain").focus();
    else button(head,"Reset",()=>show(),"plain no-print");
    add(root,"h1","What will one fill cost?");
    add(root,"p","Match the generic medicine, strength and number of tablets on the prescription. US cash prices before tax.","muted");
    const status=add(root,"p","Loading the full price list…","notice muted no-print");
    status.setAttribute("role","status");
    let list=null;
    try{list=await getAll();}catch{}
    if(ticket!==sequence)return;
    isSnapshot=!list;
    data=list||snapshot;
    if(!Array.isArray(data.packs)||!data.packs.some(valid)){
      status.textContent="No current pack prices are available. Check the latest listings before comparing.";
      link(root,"See current prices","https://edmedprices.com/prices?"+originTag+"&utm_campaign=visit_pack");
      return;
    }
    status.textContent=isSnapshot?"Using the saved price list. Check the dates below and confirm today’s price before paying.":"";
    if(!isSnapshot)status.hidden=true;
    const controls=add(root,"div","","no-print");
    const results=add(root,"div");
    results.setAttribute("aria-live","polite");
    const foot=add(root,"div","","foot muted");
    add(foot,"p","A clinician decides whether to prescribe and how many tablets. A visit can cost more than the starting fee, even without a prescription. Availability varies by state.");
    add(foot,"p","Source: EDmedPrices.com · CC BY 4.0. Prices come from sellers’ published terms.");
    const note=add(foot,"p",embedded?"Selections stay in this panel. The page can see interactions. Open the separate sheet to enter a quote or print.":"Your quote stays in memory on this page and is left off printouts. Links and QR codes identify a public pack. Opening one shares that choice with EDmedPrices.com and may leave it in browser history.","no-print");
    if(embedded)link(note," Open printable sheet",handout);
    else add(foot,"p","Some of the links are from our partners. We might earn a commission if you click one.");
    function reset(suggest){
      selected={medicine:suggest?publicDrug():"",mg:null,count:null};
      draw();
    }
    function choices(key,title,values,format){
      const group=add(controls,"fieldset");
      add(group,"legend",title);
      const buttons=add(group,"div","","group");
      for(const value of values){
        const b=button(buttons,format(value),()=>{
          if(selected[key]===value)return;
          selected[key]=value;
          if(key==="medicine")selected.mg=null;
          if(key!=="count")selected.count=null;
          draw();
          const focus=[...controls.querySelectorAll("button")].find(node=>node.dataset.id===key+":"+value);
          focus?.focus({preventScroll:true});
        });
        b.dataset.id=key+":"+value;
        b.setAttribute("aria-pressed",String(selected[key]===value));
      }
    }
    function draw(){
      controls.replaceChildren();results.replaceChildren();
      const rows=data.packs.filter(valid);
      const unique=(list,key)=>[...new Set(list.map(p=>p[key]))].sort((a,b)=>a-b);
      choices("medicine","Generic medicine",Object.keys(meds).filter(m=>rows.some(p=>p.medicine===m)||m===selected.medicine),m=>meds[m]);
      if(!selected.medicine)return;
      const a=rows.filter(p=>p.medicine===selected.medicine);
      if(!a.length){add(results,"p","No verified pack with delivery and visit costs for this medicine.","notice");return;}
      choices("mg","Strength per tablet",unique(a,"mg"),v=>v+" mg");
      if(!selected.mg)return;
      const b=a.filter(p=>p.mg===selected.mg);
      choices("count","Tablets in one order",unique(b,"count"),String);
      if(!selected.count){
        add(results,"p","Only priced quantities appear. If yours is missing, ask for a quote for that exact count.","muted notice no-print");
        return;
      }
      const c=b.filter(p=>p.count===selected.count);
      if(!c.length){add(results,"p","This pack needs a new price check. Reset to compare again.");return;}
      const cash=c.find(p=>p.pharmacy);
      const clinics=c.filter(p=>!p.pharmacy);
      const pack=cash||clinics[0];
      const panel=add(results,"section","","panel");
      const title=meds[pack.medicine]+" "+pack.mg+" mg";
      add(panel,"h2",title+" · "+pack.count+" tablets");
      add(panel,"p",pack.seller+(cash?" · Mail delivery":" · Online clinic"),"heading");
      const dl=add(panel,"dl");
      function line(name,price,sum=false){
        const r=add(dl,"div","",sum?"row sum":"row");
        add(r,"dt",name);add(r,"dd",price);
      }
      if(cash){
        const v=data.visit;
        line("Tablets",usd(pack.tablets));
        line("Standard shipping",usd(pack.shipping));
        line("With a prescription",usd(pack.total),true);
        line(v.name+" ED visit","From "+usd(v.initial));
        line("With that visit","From "+usd(pack.withVisit),true);
        add(panel,"small","Pay the visit and pharmacy separately. No visit fee is added to an authorized refill.","notice");
        if(amount(v.renewal)&&checked(v.renewalChecked))add(panel,"small","If a renewal visit is needed, "+v.name+" lists general refill visits from "+usd(v.renewal)+". Confirm eligibility and the ED fee first.","notice");
        add(panel,"small","Pack and shipping checked "+pretty(pack.feeChecked)+". ED visit checked "+pretty(v.checked)+"."+(amount(v.renewal)&&checked(v.renewalChecked)?" Renewal checked "+pretty(v.renewalChecked)+".":""),"notice");
      }else{
        line("First order",usd(pack.total),true);
        add(panel,"small","Visit and shipping included. "+commitment(pack));
        add(panel,"small","Price checked "+pretty(pack.checked)+". Fees checked "+pretty(pack.feeChecked)+".","notice");
      }
      const take=add(panel,"div","","take");
      const dest=href(pack);
      const label=title+", "+pack.count+" tablets from "+pack.seller;
      if(typeof qrcode==="function")drawCode(take,dest,label);
      const open=add(take,"div");
      add(open,"strong","Check this pack on your phone");
      add(open,"small","The link identifies this pack. Anyone with the code can see it.");
      link(open,"Open current price",dest,"main").setAttribute("aria-label","Open current price for "+label);
      if(!embedded){
        button(panel,"Print or save this pack",()=>window.print(),"print no-print");
        const holder=add(results,"div","","quote no-print");
        const lab=add(holder,"label","Your quote for this order, including fees (optional)");
        lab.htmlFor="local-price";
        const input=add(holder,"input");
        input.id=lab.htmlFor;input.inputMode="decimal";input.autocomplete="off";
        input.placeholder="US dollars";input.maxLength=10;input.spellcheck=false;
        const out=add(holder,"small","","notice");
        out.setAttribute("role","status");
        input.oninput=()=>{
          const s=input.value.trim().replace(/^\$/,"");
          if(!s){out.textContent="";return;}
          if(!/^\d{1,6}(?:\.\d{1,2})?$/.test(s)){
            out.textContent="Enter a dollar amount, for example 24.50.";return;
          }
          const q=Math.round(Number(s)*100);
          const diff=price=>q===price?"the same as":usd(Math.abs(q-price))+(q>price?" above":" below");
          out.textContent="Your quote is "+diff(pack.total)+(cash?" the delivered price with a prescription and "+diff(pack.withVisit)+" the starting total with a visit.":" this clinic’s first order.");
        };
      }
      const others=c.filter(p=>p!==pack);
      if(others.length){
        const options=add(results,"section","","option no-print");
        add(options,"strong","Same strength and count at online clinics");
        add(options,"small","Visit and shipping included. Check the renewal terms.");
        for (const p of others){
          const opt=add(options,"div","","option");
          const row=add(opt,"div","","row");
          link(row,p.seller,href(p));
          add(row,"span",usd(p.total));
          add(opt,"small",commitment(p)+" Price checked "+pretty(p.checked)+". Fees checked "+pretty(p.feeChecked)+".");
        }
      }
    }
    reset(embedded);
  }
  function commitment(p){
    return p.repeat?"Renews at "+usd(p.repeat.total)+" "+p.repeat.cadence+".":"One-time order.";
  }
  function href(p){
    return "https://edmedprices.com"+p.path+"&"+originTag+"&utm_campaign=visit_pack";
  }
  function drawCode(parent,dest,label){
    const qr=qrcode(0,"M");qr.addData(dest);qr.make();
    const n=qr.getModuleCount(),scale=6;
    const canvas=add(parent,"canvas");
    canvas.setAttribute("role","img");
    canvas.setAttribute("aria-label","QR code for "+label);
    canvas.width=canvas.height=(n+8)*scale;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#000";
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)
      if(qr.isDark(i,j))ctx.fillRect((j+4)*scale,(i+4)*scale,scale,scale);
  }
})();
