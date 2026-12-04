// Layout probe: loads page.html in headless Chrome with a measuring script and prints every element
// whose text overflows its own box (clipped lines are the main visual fault this page can have).
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const HERE = resolve(new URL(".", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => existsSync(p));

const probe = `<script>
window.addEventListener('load', () => {
  const out = [];
  const sel = '.deck,.kicker,h3,.witem,.legend,.foot,.stat .small,.strap,.standfirst';
  for (const el of document.querySelectorAll(sel)) {
    const cs = getComputedStyle(el);
    const overY = el.scrollHeight - el.clientHeight;
    const overX = el.scrollWidth - el.clientWidth;
    if ((overY > 1 || overX > 1) && cs.overflow !== 'visible') {
      out.push({ cls: el.className, txt: (el.textContent || '').trim().slice(0, 70), overX, overY });
    }
  }
  const box = el => { const r = el.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; };
  const cards = [...document.querySelectorAll('.lead,.side,.card')].map(el => ({ cls: el.className, box: box(el) }));
  let maxBottom = 0, maxEl = '';
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.bottom > maxBottom) { maxBottom = r.bottom; maxEl = el.className || el.tagName; }
  }
  const doc = document.createElement('pre');
  doc.id = 'probe';
  doc.textContent = 'PROBE'+'BEGIN' + JSON.stringify({ overflows: out, cards, bodyH: document.body.scrollHeight, bodyW: document.body.scrollWidth, maxBottom, maxEl }) + 'PROBE'+'END';
  document.body.appendChild(doc);
});
<\/script>`;

const src = readFileSync(join(HERE, "page.html"), "utf8").replace("</body>", probe + "</body>");
writeFileSync(join(HERE, "page_probe.html"), src);
const dom = execFileSync(CHROME, [
  "--headless=new", "--disable-gpu", "--no-sandbox", "--virtual-time-budget=3000",
  "--dump-dom", `file:///${join(HERE, "page_probe.html").replace(/\\/g, "/")}`,
], { encoding: "utf8", maxBuffer: 40 * 1024 * 1024 });
const m = dom.match(/PROBEBEGIN([\s\S]*?)PROBEEND/);
if (!m) { console.log("no probe output"); process.exit(1); }
const r = JSON.parse(m[1]);
console.log("body", r.bodyW, "x", r.bodyH, "maxBottom", r.maxBottom, r.maxEl);
console.log("overflows:", r.overflows.length);
for (const o of r.overflows) console.log(` ${o.cls} [${o.overX}x${o.overY}] ${o.txt}`);
for (const c of r.cards) console.log(` ${c.cls} ${c.box.join(",")}`);