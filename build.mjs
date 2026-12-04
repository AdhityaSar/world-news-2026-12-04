// Assembles the front page as HTML and renders it to entry.png with headless Chrome.
// Run: node build.mjs            -> writes page.html and entry.png
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { CARDS, EDITION, LEADS, NUMBERS, PINS, WIRE } from "./data.mjs";
import { art, hero, worldMap } from "./art.mjs";

const HERE = resolve(new URL(".", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => existsSync(p));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const CHIP = { CONFIRMED: "#2F6B4F", CLAIM: "#B45309", REPORTED: "#475467", OFFICIAL: "#1D4ED8", VERDICT: "#6D28D9", POLICE: "#1F2937", UNIONS: "#B3261E", "AID AGENCIES": "#0E7490" };
const badge = (n) => `<div class="badge">${Number(n)}</div>`;

// A lead: picture with its number, kicker, three-line headline, deck, why-it-matters, sources.
const leadCard = (s, x) => `
  <article class="lead" style="left:${x}px;top:196px">
    <div class="art">${s.art === "hearing" ? hero(s.art) : art(s.art)}</div>
    ${badge(s.n)}
    <div class="kicker">${esc(s.kicker)}</div>
    <h3>${esc(s.head)}</h3>
    <p class="deck">${esc(s.deck)}</p>
    <p class="why"><b>WHY IT MATTERS</b> ${esc(s.why)}</p>
    <div class="src">${esc(s.sources)}<span class="pill">${esc(s.status)}</span></div>
  </article>`;

// A grid card: picture, kicker, headline, deck.
const gridCard = (s, x, y) => `
  <article class="card" style="left:${x}px;top:${y}px">
    <div class="art">${art(s.art)}</div>
    ${badge(s.n)}
    <div class="kicker">${esc(s.kicker)}</div>
    <h3>${esc(s.head)}</h3>
    <p class="deck">${esc(s.deck)}</p>
    <div class="csrc">${esc(s.src)}<span class="chip" style="background:${CHIP[s.status] ?? "#475467"}">${esc(s.status)}</span></div>
  </article>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${EDITION.date} — ${EDITION.paper}</title>
<style>
  @page { size: 1024px 1024px; margin: 0 }
  * { box-sizing: border-box; margin: 0; padding: 0 }
  html, body { width: 1024px; height: 1024px; overflow: hidden; background: #F6F1E6 }
  body { font-family: Arial, Helvetica, sans-serif; color: #101828; -webkit-font-smoothing: antialiased }
  .page { position: relative; width: 1024px; height: 1024px;
          background: linear-gradient(180deg, #FFFDF9 0%, #FBF7EE 100%) }
  .mast { position: absolute; left: 0; top: 0; width: 1024px; height: 188px; background: #0E1726 }
  .eyebrow { position: absolute; left: 16px; top: 17px; font-size: 9.6px; font-weight: 700; letter-spacing: 2.9px; color: #D9A441 }
  .date { position: absolute; left: 14px; top: 34px; font-family: Georgia, 'Times New Roman', serif; font-size: 50px;
          line-height: 1; font-weight: 700; letter-spacing: -0.8px; color: #FFFFFF }
  .ticker { position: absolute; left: 16px; top: 100px; width: 760px; font-size: 10.2px; color: #B9C4D6; white-space: nowrap; overflow: hidden }
  .strap { position: absolute; right: 16px; top: 17px; text-align: right; font-size: 8.2px; line-height: 1.7;
           letter-spacing: 1.3px; font-weight: 700; color: #93A1B5 }
  .strap b { color: #D9A441 }
  .stats { position: absolute; left: 16px; top: 122px; width: 992px; height: 58px; border-top: 1px solid rgba(255,255,255,0.18) }
  .stat { position: absolute; top: 8px; width: 240px }
  .stat + .stat { border-left: 1px solid rgba(255,255,255,0.14); padding-left: 14px }
  .stat .big { font-family: Georgia, 'Times New Roman', serif; font-size: 23px; font-weight: 700; color: #FFFFFF; line-height: 24px }
  .stat .small { font-size: 8px; line-height: 9.6px; color: #9FB0C6; margin-top: 1px; height: 19px; overflow: hidden }
  .rule { position: absolute; left: 16px; width: 992px; height: 1px; background: #CFC4AC }
  .lead { position: absolute; width: 322px; height: 252px; background: #FFFFFF; border-radius: 2px; box-shadow: 0 0 0 1px rgba(16,24,40,0.07), 0 1px 3px rgba(16,24,40,0.06) }
  .card { position: absolute; width: 192px; height: 170px; background: #FFFFFF; border-radius: 2px; box-shadow: 0 0 0 1px rgba(16,24,40,0.07), 0 1px 3px rgba(16,24,40,0.06) }
  .art { position: relative; overflow: hidden; background: #0E1726 }
  .art svg { display: block; width: 100%; height: 100%; filter: brightness(1.42) saturate(1.02) }
  .lead .art { height: 118px; border-radius: 2px 2px 0 0 }
  .card .art { height: 70px; border-radius: 2px 2px 0 0 }
  .badge { position: absolute; right: 9px; top: 9px; width: 25px; height: 25px; border-radius: 13px; background: #C8342B;
           border: 1.6px solid #FFFFFF; color: #FFFFFF; font-size: 11.5px; font-weight: 700; display: flex;
           align-items: center; justify-content: center }
  .card .badge { right: 7px; top: 7px; width: 21px; height: 21px; border-radius: 11px; font-size: 10px }
  .kicker { font-weight: 700; letter-spacing: 0.9px; color: #B3261E; white-space: nowrap; overflow: hidden }
  .lead .kicker { margin: 10px 12px 0; font-size: 9px }
  .card .kicker { margin: 7px 10px 0; font-size: 7.9px; letter-spacing: 0.7px }
  h3 { font-family: Georgia, 'Times New Roman', serif; font-weight: 700; color: #101828; letter-spacing: -0.1px }
  .lead h3 { margin: 4px 12px 0; font-size: 19.2px; line-height: 20.2px; height: 41px; overflow: hidden }
  .card h3 { margin: 3px 10px 0; font-size: 15px; line-height: 15.4px; height: 31px; overflow: hidden }
  .deck { color: #414B60 }
  .lead .deck { margin: 4px 12px 0; font-size: 9.6px; line-height: 11.3px; height: 23px; overflow: hidden; color: #2A3444 }
  .card .deck { margin: 2px 10px 0; font-size: 9.6px; line-height: 10.8px; height: 32px; overflow: hidden; color: #2A3444 }
  .why { margin: 4px 12px 0; font-size: 8.5px; line-height: 10.6px; color: #26303F; height: 11px; overflow: hidden }
  .why b { color: #B3261E; letter-spacing: 0.8px; font-size: 7.4px }
  .src { position: relative; margin: 3px 12px 0; font-size: 7px; letter-spacing: 0.5px; color: #6B6558; height: 14px }
  .pill { position: absolute; right: 0; top: -2px; font-size: 6.8px; font-weight: 700; letter-spacing: 0.6px; color: #FFFFFF;
          background: #2F6B4F; padding: 2.5px 6px; border-radius: 8px }
  .maplabel { position: absolute; left: 16px; top: 812px; font-size: 9px; font-weight: 700; letter-spacing: 1.7px; color: #B3261E }
  .mapbox { position: absolute; left: 16px; top: 828px; width: 470px; height: 158px; border: 1px solid #B9AE96 }
  .legend { position: absolute; left: 16px; top: 990px; width: 470px; font-size: 7.2px; color: #414B60; white-space: nowrap; overflow: hidden }
  .legend b { color: #B3261E }
  .digest { position: absolute; left: 500px; top: 812px; width: 508px }
  .digestlabel { font-size: 9px; font-weight: 700; letter-spacing: 1.7px; color: #101828 }
  .wcol { position: absolute; top: 14px; width: 246px }
  .witem { height: 33px; overflow: hidden }
  .witem i { display: block; font-style: normal; font-weight: 700; font-size: 7.8px; line-height: 10px; letter-spacing: 0.9px; color: #B3261E }
  .wtext { font-size: 9.8px; line-height: 10.2px; color: #26303F; height: 21px; overflow: hidden }
  .csrc { display: flex; justify-content: space-between; align-items: center; margin: 2px 10px 0; font-size: 6.9px;
          letter-spacing: 0.5px; color: #6B6558; height: 11px; white-space: nowrap; overflow: hidden }
  .chip { font-size: 6.9px; font-weight: 700; letter-spacing: 0.6px; color: #FFFFFF; padding: 2px 5.5px; border-radius: 7px }
  .datecheck { position: absolute; left: 16px; top: 990px; width: 560px; font-size: 7.1px; line-height: 8.8px; color: #414B60 }
  .datecheck b { color: #B3261E; letter-spacing: 0.8px }
  .foot { position: absolute; left: 16px; top: 1015px; width: 992px; font-size: 6.6px; color: #6B6558; letter-spacing: 0.2px; white-space: nowrap; overflow: hidden }
</style></head>
<body><div class="page">
  <header class="mast">
    <div class="eyebrow">${EDITION.paper}</div>
    <div class="date">${EDITION.date}</div>
    <div class="ticker">${esc(EDITION.ticker)}</div>
    <div class="strap"><b>${EDITION.strap.split(" · ")[0]}</b><br>${EDITION.strap.split(" · ").slice(1).join(" · ")}<br>EDITION 338</div>
    <div class="stats">
      ${NUMBERS.map(([big, small], i) => `
        <div class="stat" style="left:${i * 248}px">
          <div class="big">${esc(big)}</div><div class="small">${esc(small)}</div>
        </div>`).join("")}
    </div>
  </header>

  ${LEADS.map((s, i) => leadCard(s, 16 + i * 334)).join("")}

  ${CARDS.slice(0, 5).map((s, i) => gridCard(s, 16 + i * 200, 456)).join("")}
  ${CARDS.slice(5, 10).map((s, i) => gridCard(s, 16 + i * 200, 634)).join("")}

  <div class="rule" style="top:806px"></div>
  <div class="maplabel">WHERE IT HAPPENED</div>
  <div class="mapbox">${worldMap(PINS, 470, 158)}</div>
  <div class="datecheck"><b>${esc(EDITION.datecheck.split(" · ")[0])}</b> ${esc(EDITION.datecheck.split(" · ").slice(1).join(" · "))}</div>

  <div class="digest">
    <div class="digestlabel">ALSO ON 4 DECEMBER · ${WIRE.length} MORE</div>
    ${[0, 1].map((c) => `
      <div class="wcol" style="left:${c * 258}px">
        ${WIRE.slice(c * 5, c * 5 + 5).map(([tag, text]) => `<div class="witem"><i>${esc(tag)}</i><div class="wtext">${esc(text)}</div></div>`).join("")}
      </div>`).join("")}
  </div>

  <div class="foot">${esc(EDITION.footer)}</div>
</div></body></html>`;

mkdirSync(HERE, { recursive: true });
writeFileSync(join(HERE, "page.html"), html);

const out = join(HERE, "entry.png");
execFileSync(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-sandbox",
  "--force-device-scale-factor=1", "--window-size=1024,1024",
  `--screenshot=${out}`, `file:///${join(HERE, "page.html").replace(/\\/g, "/")}`,
], { stdio: "ignore" });

console.log("wrote", out, statSync(out).size, "bytes");