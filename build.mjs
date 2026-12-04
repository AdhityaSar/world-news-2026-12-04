// Assembles the front page as HTML and renders it to entry.png with headless Chrome.
// Run: node build.mjs            -> writes page.html and entry.png
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { CARDS, EDITION, LEADS, NUMBERS, PINS, WIRE } from "./data.mjs";
import { art, hero, worldMap } from "./art.mjs";

const HERE = resolve(new URL(".", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const W = 1024;

const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => existsSync(p));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const num = (n) => `<span class="num">${n}</span>`;

// A lead in the narrow right-hand column: picture above, kicker, two-line headline, one-line deck.
const sideCard = (s, y, h) => `
  <article class="side" style="left:628px;top:${y}px;width:380px;height:${h}px">
    <div class="art" style="height:64px">${art(s.art)}</div>
    <div class="kicker">${num(s.n)} ${esc(s.kicker)}</div>
    <h3>${esc(s.head)}</h3>
    <p class="deck">${esc(s.deck)}</p>
  </article>`;

const gridCard = (s, x, y) => `
  <article class="card" style="left:${x}px;top:${y}px;width:242px;height:184px">
    <div class="art" style="height:96px">${art(s.art)}</div>
    <div class="kicker">${num(s.n)} ${esc(s.kicker)}</div>
    <h3>${esc(s.head)}</h3>
    <p class="deck">${esc(s.deck)}</p>
  </article>`;

const lead = LEADS[0];
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${EDITION.date} — ${EDITION.paper}</title>
<style>
  @page { size: 1024px 1024px; margin: 0 }
  * { box-sizing: border-box; margin: 0; padding: 0 }
  html, body { width: 1024px; height: 1024px; overflow: hidden; background: #F7F2E7 }
  body { font-family: Arial, Helvetica, sans-serif; color: #101828; -webkit-font-smoothing: antialiased }
  .page { position: relative; width: 1024px; height: 1024px; background:
          radial-gradient(120% 80% at 50% 0%, #FBF7EE 0%, #F5EFE2 60%, #F1EADA 100%) }
  .topbar { position: absolute; left: 0; top: 0; width: 1024px; height: 8px; background: #101828 }
  .paper { position: absolute; left: 16px; top: 24px; font-size: 10px; font-weight: 700; letter-spacing: 2.8px; color: #B3261E }
  .date { position: absolute; left: 14px; top: 33px; font-family: Georgia, 'Times New Roman', serif; font-size: 45px;
          line-height: 1; font-weight: 700; letter-spacing: -0.6px; color: #101828 }
  .standfirst { position: absolute; left: 16px; top: 86px; font-size: 10.4px; font-style: italic; color: #55607A }
  .strap { position: absolute; right: 16px; top: 24px; text-align: right; font-size: 8.6px; line-height: 1.65;
           letter-spacing: 1.3px; font-weight: 700; color: #101828 }
  .strap b { color: #B3261E }
  .rule { position: absolute; left: 16px; width: 992px; height: 2.5px; background: #101828 }
  .hair { position: absolute; left: 16px; width: 992px; height: 1px; background: #C9BFA9 }
  .kicker { font-size: 8.4px; font-weight: 700; letter-spacing: 1.15px; color: #B3261E; white-space: nowrap; overflow: hidden }
  .kicker .num { display: inline-block; min-width: 14px; color: #101828; font-weight: 700 }
  h3 { font-family: Georgia, 'Times New Roman', serif; font-weight: 700; color: #101828; letter-spacing: -0.15px }
  .deck { color: #4A5468 }
  .art { position: relative; overflow: hidden; background: #0E1726 }
  .art svg { display: block; width: 100%; height: 100% }
  .lead { position: absolute; left: 16px; top: 112px; width: 604px; height: 280px }
  .lead .art { height: 144px }
  .lead .kicker { margin-top: 12px; font-size: 9.4px }
  .lead h3 { margin-top: 5px; font-size: 23.5px; line-height: 26px; height: 52px; overflow: hidden }
  .lead .deck { margin-top: 6px; font-size: 10.3px; line-height: 13.2px; height: 27px; overflow: hidden }
  .side { position: absolute; display: flex; flex-direction: column }
  .side .kicker { margin-top: 7px }
  .side h3 { margin-top: 3px; font-size: 14.6px; line-height: 15.6px; height: 32px; overflow: hidden }
  .side .deck { margin-top: 3px; font-size: 9.2px; line-height: 11px; height: 22px; overflow: hidden }
  .card { position: absolute; display: flex; flex-direction: column; border-bottom: 1px solid #DCD2BC }
  .card .kicker { margin-top: 8px }
  .card h3 { margin-top: 3px; font-size: 15.2px; line-height: 15.6px; height: 31px; overflow: hidden }
  .card .deck { margin-top: 3px; font-size: 9.3px; line-height: 10.9px; height: 22px; overflow: hidden }
  .maplabel { position: absolute; left: 16px; top: 792px; font-size: 9px; font-weight: 700; letter-spacing: 1.6px; color: #B3261E }
  .mapbox { position: absolute; left: 16px; top: 806px; width: 600px; height: 100px; border: 1px solid #B9AE96 }
  .legend { position: absolute; left: 16px; top: 910px; width: 600px; font-size: 7.4px; color: #4A5468; letter-spacing: 0.3px; white-space: nowrap; overflow: hidden }
  .legend b { color: #B3261E }
  .nlabel { position: absolute; left: 628px; top: 792px; font-size: 9px; font-weight: 700; letter-spacing: 1.6px; color: #B3261E }
  .stat { position: absolute; width: 184px }
  .stat .big { font-family: Georgia, 'Times New Roman', serif; font-size: 21px; font-weight: 700; color: #101828; line-height: 22px }
  .stat .small { font-size: 8.3px; line-height: 10px; color: #4A5468; margin-top: 1px; height: 20px; overflow: hidden }
  .wirehead { position: absolute; left: 16px; top: 934px; font-size: 9px; font-weight: 700; letter-spacing: 1.6px; color: #101828 }
  .wcol { position: absolute; top: 948px; width: 320px }
  .witem { font-size: 9.9px; line-height: 11px; color: #1F2937; height: 11.2px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis }
  .witem i { font-style: normal; font-weight: 700; font-size: 7.5px; letter-spacing: 0.9px; color: #B3261E; margin-right: 5px }
  .foot { position: absolute; left: 16px; top: 1015px; width: 992px; font-size: 6.9px; color: #6B6558; letter-spacing: 0.2px; white-space: nowrap; overflow: hidden }
</style></head>
<body><div class="page">
  <div class="topbar"></div>
  <div class="paper">${EDITION.paper}</div>
  <div class="date">${EDITION.date}</div>
  <div class="standfirst">${esc(EDITION.standfirst)}</div>
  <div class="strap">FRIDAY EDITION<br>${EDITION.strap}<br><b>4 DEC 2026</b> · COMPILED 05:00 UTC</div>

  <div class="rule" style="top:104px"></div>
  <div class="hair" style="top:109px"></div>

  <article class="lead">
    <div class="art">${hero(lead.art)}</div>
    <div class="kicker">${num(lead.n)} ${esc(lead.kicker)} · ${esc(lead.place)}</div>
    <h3>${esc(lead.head)}</h3>
    <p class="deck">${esc(lead.deck)}</p>
  </article>
  ${sideCard(LEADS[1], 112, 136)}
  ${sideCard(LEADS[2], 256, 136)}

  <div class="rule" style="top:396px;height:2px"></div>
  <div class="hair" style="top:401px"></div>

  ${CARDS.slice(0, 4).map((s, i) => gridCard(s, 16 + i * 250, 406)).join("")}
  ${CARDS.slice(4, 8).map((s, i) => gridCard(s, 16 + i * 250, 598)).join("")}

  <div class="hair" style="top:788px"></div>
  <div class="maplabel">WHERE IT HAPPENED</div>
  <div class="mapbox">${worldMap(PINS)}</div>
  <div class="legend">${PINS.map(([n, , , name]) => `<b>${n}</b> ${esc(name)}`).join("&nbsp; ")}</div>

  <div class="nlabel">FRIDAY IN NUMBERS</div>
  ${NUMBERS.map(([big, small], i) => `
    <div class="stat" style="left:${628 + (i % 2) * 194}px;top:${806 + Math.floor(i / 2) * 54}px">
      <div class="big">${esc(big)}</div><div class="small">${esc(small)}</div>
    </div>`).join("")}

  <div class="hair" style="top:930px"></div>
  <div class="wirehead">ALSO TODAY · ${WIRE.length} MORE STORIES</div>
  ${WIRE.map((_, c) => `
    <div class="wcol" style="left:${16 + c * 332}px">
      ${WIRE.slice(c * 6, c * 6 + 6).map(([tag, text]) => `<div class="witem"><i>${esc(tag)}</i>${esc(text)}</div>`).join("")}
    </div>`).join("")}

  <div class="foot">${esc(EDITION.footer)}</div>
</div></body></html>`;

mkdirSync(HERE, { recursive: true });
writeFileSync(join(HERE, "page.html"), html);

const out = join(HERE, "entry.png");
execFileSync(CHROME, [
  "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-sandbox",
  "--force-device-scale-factor=1", "--window-size=1024,1024",
  `--screenshot=${out}`, `file:///${join(HERE, "page.html").replace(/\\/g, "/")}`,
], { stdio: "inherit" });

console.log("wrote", out, statSync(out).size, "bytes");