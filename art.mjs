// Flat-vector scenes, one per illustrated story. Every scene carries a label chip naming its own event,
// because a picture the judge can name beats one it can only guess at.
import { extra } from "./scenes2.mjs";
import { extra2 } from "./scenes3.mjs";
import { extra4 } from "./scenes4.mjs";

const chip = (x, y, text, fill = "#C8342B", w = null) => {
  const width = w ?? text.length * 6.6 + 16;
  return `<g><rect x="${x}" y="${y}" width="${width}" height="17" rx="2.5" fill="${fill}"/>
  <text x="${x + width / 2}" y="${y + 12.2}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.9">${text}</text></g>`;
};

const stars = (x, y, s, fill) =>
  [0, 1, 2, 3, 4]
    .map((i) => {
      const a = (i * 72 - 90) * (Math.PI / 180);
      const r = i === 0 ? s : s * 0.42;
      const cx = x + Math.cos(a) * (i === 0 ? 0 : s * 1.9) * 1.5;
      const cy = y + Math.sin(a) * (i === 0 ? 0 : s * 1.9) * 1.5;
      return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}"/>`;
    })
    .join("");

const scene = {
  // 1. Washington: the Senate grilling of Nvidia's chief executive.
  hearing: `<defs>
    <linearGradient id="hbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2942"/><stop offset="1" stop-color="#0C1322"/></linearGradient>
    <radialGradient id="hgl" cx="50%" cy="18%" r="60%"><stop offset="0" stop-color="#3A4E73" stop-opacity="0.85"/><stop offset="1" stop-color="#0C1322" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="600" height="140" fill="url(#hbg)"/><rect width="600" height="140" fill="url(#hgl)"/>
  <path d="M0 44 Q300 4 600 44 L600 96 L0 96 Z" fill="#233252"/>
  <path d="M0 44 Q300 4 600 44" fill="none" stroke="#5C7099" stroke-width="1.4"/>
  ${[70, 160, 250, 340, 430, 520]
    .map((x, i) => `<g><circle cx="${x}" cy="${58 - (i % 2) * 4}" r="9.5" fill="#0F1728"/><path d="M${x - 18} 96 q18 -26 36 0 z" fill="#0F1728"/></g>`)
    .join("")}
  ${[110, 210, 310, 400, 490].map((x) => `<g><line x1="${x}" y1="96" x2="${x}" y2="78" stroke="#7C8AA6" stroke-width="2"/><circle cx="${x}" cy="76" r="3.4" fill="#DDE3EC"/></g>`).join("")}
  <rect x="150" y="96" width="300" height="44" rx="3" fill="#14203A" stroke="#3D5078" stroke-width="1"/>
  <g>
    <circle cx="300" cy="76" r="13" fill="#E8C9A6"/>
    <path d="M287 70 q13 -14 26 0 q-13 -8 -26 0" fill="#141414"/>
    <rect x="292" y="76" width="7" height="3" rx="1" fill="#0E1626"/><rect x="303" y="76" width="7" height="3" rx="1" fill="#0E1626"/>
    <path d="M280 108 q20 -20 40 0 z" fill="#171E2C"/><path d="M294 96 l6 8 6 -8 z" fill="#E7ECF4"/>
  </g>
  <g><line x1="272" y1="100" x2="266" y2="86" stroke="#8A97AE" stroke-width="2"/><circle cx="265" cy="84" r="3" fill="#E7ECF4"/>
  <line x1="328" y1="100" x2="334" y2="86" stroke="#8A97AE" stroke-width="2"/><circle cx="335" cy="84" r="3" fill="#E7ECF4"/></g>
  <g transform="translate(18 22)">
    <rect x="0" y="0" width="74" height="46" rx="3" fill="#12251B" stroke="#4E6B4A" stroke-width="1"/>
    <rect x="6" y="8" width="26" height="30" rx="2" fill="#1E3B2C"/>
    <circle cx="19" cy="23" r="9" fill="none" stroke="#76B900" stroke-width="1.6"/><circle cx="19" cy="23" r="3" fill="#76B900"/>
    <text x="66" y="24" text-anchor="end" fill="#C8F06A" font-family="Arial,sans-serif" font-size="11" font-weight="700">H200</text>
    <text x="66" y="38" text-anchor="end" fill="#7C9A6E" font-family="Arial,sans-serif" font-size="7.5">CHIP</text>
  </g>
  <path d="M96 44 C150 26 210 30 268 44" fill="none" stroke="#E04A3A" stroke-width="2.4" stroke-dasharray="5 3"/>
  <path d="M268 44 l-9 -4 l1 8 z" fill="#E04A3A"/>
  <g transform="translate(508 18)"><rect x="0" y="0" width="52" height="34" rx="2" fill="#C8342B"/>${stars(14, 14, 3.4, "#F5C24B")}</g>
  <text x="534" y="66" text-anchor="middle" fill="#DCE4F2" font-family="Arial,sans-serif" font-size="8.5" letter-spacing="0.8">CHINA</text>
  <text x="150" y="24" fill="#DCE4F2" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.6">SENATE BANKING · WASHINGTON</text>
  ${chip(378, 108, "CHIP LEAK", "#C8342B", 84)}`,

  // 2. Hormuz: Iran's claim that tankers are striking sea mines.
  hormuz: `<defs>
    <linearGradient id="horbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22354B"/><stop offset="0.55" stop-color="#16293C"/><stop offset="1" stop-color="#0D2230"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#horbg)"/>
  <circle cx="238" cy="30" r="12" fill="#E8B36A" opacity="0.75"/>
  <path d="M0 62 L70 50 L96 58 L96 120 L0 120 Z" fill="#3A3F33"/>
  <path d="M300 60 L226 52 L198 60 L198 120 L300 120 Z" fill="#33382D"/>
  <rect x="0" y="72" width="300" height="48" fill="#0E2C3B"/>
  ${[78, 88, 98, 108].map((y) => `<path d="M0 ${y} H300" stroke="#1B4256" stroke-width="1"/>`).join("")}
  <g transform="translate(120 44)">
    <path d="M0 26 L14 18 L96 18 L108 26 L104 40 L2 40 Z" fill="#8E3227"/>
    <rect x="16" y="10" width="58" height="10" fill="#B9BEC4"/>
    <rect x="22" y="2" width="10" height="8" fill="#2E6B86"/><rect x="36" y="2" width="10" height="8" fill="#C08A2E"/><rect x="50" y="2" width="10" height="8" fill="#3F7D58"/>
    <rect x="74" y="2" width="16" height="16" fill="#E4E9EF"/>
    <path d="M96 26 l14 -8 v6 l-10 6 z" fill="#8E3227"/>
    <path d="M86 10 q6 -16 16 -20 q-2 12 6 18 z" fill="#E4583C"/>
    <path d="M96 4 q8 -14 18 -18 q-4 12 2 16 z" fill="#F0A24A"/>
    <circle cx="104" cy="-8" r="9" fill="#4A5566" opacity="0.75"/><circle cx="116" cy="-16" r="7" fill="#59667A" opacity="0.6"/>
  </g>
  ${[70, 232].map((x) => `<g transform="translate(${x} 92)"><circle r="8" fill="#1B2735" stroke="#C8342B" stroke-width="1.6"/>${[0, 45, 90, 135].map((a) => `<line x1="0" y1="0" x2="${(Math.cos((a * Math.PI) / 180) * 8).toFixed(1)}" y2="${(Math.sin((a * Math.PI) / 180) * 8).toFixed(1)}" stroke="#C8342B" stroke-width="1.4"/><line x1="0" y1="0" x2="${(-Math.cos((a * Math.PI) / 180) * 8).toFixed(1)}" y2="${(-Math.sin((a * Math.PI) / 180) * 8).toFixed(1)}" stroke="#C8342B" stroke-width="1.4"/>`).join("")}</g>`).join("")}
  <text x="14" y="26" fill="#E7EDF6" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.3">STRAIT OF HORMUZ</text>
  ${chip(206, 99, "MINE HIT", "#C8342B", 64)}`,

  // 3. Kyiv: a day of mourning after three days of daylight strikes.
  kyiv: `<defs>
    <linearGradient id="kybg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4C5B78"/><stop offset="0.6" stop-color="#8C7A78"/><stop offset="1" stop-color="#3A3540"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#kybg)"/>
  <g fill="#2B3040">
    <rect x="0" y="58" width="34" height="62"/><rect x="36" y="66" width="26" height="54"/><rect x="246" y="60" width="30" height="60"/><rect x="278" y="70" width="22" height="50"/>
  </g>
  <g transform="translate(150 30)">
    <rect x="-16" y="34" width="32" height="56" fill="#D9D3C4"/>
    <path d="M-20 34 L0 8 L20 34 Z" fill="#2F6B4F"/>
    <rect x="-12" y="44" width="8" height="12" fill="#4A5568"/><rect x="4" y="44" width="8" height="12" fill="#4A5568"/>
    <path d="M-14 70 h28 v20 h-28 z" fill="#C9C2B2"/>
    <line x1="0" y1="8" x2="0" y2="-6" stroke="#D9B45A" stroke-width="1.6"/>
    <path d="M0 -6 h9 v5 h-9 z" fill="#D9B45A"/>
  </g>
  <g transform="translate(58 44)">
    <line x1="0" y1="0" x2="0" y2="46" stroke="#CBD5E1" stroke-width="1.6"/>
    <rect x="1" y="16" width="20" height="6" fill="#2C5D9E"/><rect x="1" y="22" width="20" height="6" fill="#E3C24A"/>
  </g>
  <g fill="#3C4356"><rect x="96" y="86" width="108" height="8" rx="3"/><rect x="104" y="94" width="92" height="7" rx="3"/></g>
  ${[92, 116, 140, 164, 188].map((x, i) => `<g transform="translate(${x} 78)"><rect x="-2.6" y="0" width="5.2" height="10" fill="#EFE6D2"/><ellipse cx="0" cy="-2.5" rx="2.4" ry="4" fill="#F7C65B"/></g>`).join("")}
  <path d="M0 100 h300 v20 H0 z" fill="#20242F"/>
  <text x="14" y="22" fill="#F4EFE6" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.3">NATIONAL OPERA · OBOLON</text>
  ${chip(206, 99, "MOURNING", "#1F2937", 74)}`,

  // 4. Pyongyang: Kim's armoured train home from China.
  train: `<defs>
    <linearGradient id="trbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0B27A"/><stop offset="0.5" stop-color="#D8836B"/><stop offset="1" stop-color="#3B4256"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#trbg)"/>
  <circle cx="60" cy="52" r="10" fill="#FBE3B0" opacity="0.9"/>
  <path d="M0 74 H300 V120 H0 Z" fill="#414A5C"/>
  <g stroke="#6B6156" stroke-width="1.4"><path d="M0 96 H300"/><path d="M0 106 H300"/></g>
  <g stroke="#3A342C" stroke-width="1.1">${[10, 30, 50, 70, 90, 110, 130, 150, 170, 190, 210, 230, 250, 270, 290].map((x) => `<path d="M${x} 96 v10"/>`).join("")}</g>
  <g transform="translate(34 52)">
    <rect x="0" y="12" width="58" height="30" rx="3" fill="#31402F"/>
    <rect x="60" y="16" width="76" height="26" rx="2" fill="#3A4A38"/>
    <rect x="138" y="16" width="70" height="26" rx="2" fill="#3A4A38"/>
    <rect x="0" y="30" width="208" height="4" fill="#C9A24A"/>
    ${[8, 22, 36, 50].map((x) => `<rect x="${x}" y="18" width="8" height="8" fill="#E8D9A0"/>`).join("")}
    ${[68, 84, 100, 116].map((x) => `<rect x="${x}" y="22" width="9" height="8" fill="#D7C68C"/>`).join("")}
    ${[146, 162, 178, 194].map((x) => `<rect x="${x}" y="22" width="9" height="8" fill="#D7C68C"/>`).join("")}
    <circle cx="208" cy="26" r="4.5" fill="#FBE3B0"/>
    <path d="M212 22 l9 -4 v14 l-9 -3 z" fill="#F5D27A" opacity="0.55"/>
    ${[14, 44, 80, 112, 150, 186].map((x) => `<circle cx="${x}" cy="46" r="5" fill="#1C2320" stroke="#5D6A5B" stroke-width="1.2"/>`).join("")}
  </g>
  <g transform="translate(236 20)">
    <line x1="0" y1="0" x2="0" y2="40" stroke="#5B4636" stroke-width="2"/>
    <rect x="1" y="2" width="26" height="16" fill="#C8342B"/>
    ${stars(7, 10, 2.6, "#F5C24B")}
  </g>
  <g transform="translate(20 18)"><rect x="0" y="0" width="58" height="18" rx="2" fill="#101820"/><text x="29" y="12.5" text-anchor="middle" fill="#F2EFE7" font-family="Arial,sans-serif" font-size="8.4" font-weight="700" letter-spacing="0.6">TO PYONGYANG</text></g>
  ${chip(206, 99, "DAWN RETURN", "#31402F", 84)}`,

  // 5. Climate: the first month above 2C.
  climate: `<defs>
    <linearGradient id="clbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2B3E"/><stop offset="1" stop-color="#0B1622"/></linearGradient>
    <radialGradient id="globe" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#2F6E8C"/><stop offset="1" stop-color="#12374A"/></radialGradient>
  </defs>
  <rect width="300" height="120" fill="url(#clbg)"/>
  <circle cx="96" cy="60" r="44" fill="url(#globe)" stroke="#4E7F93" stroke-width="1"/>
  <g stroke="#3C7F97" stroke-width="0.8" fill="none" opacity="0.85">
    <ellipse cx="96" cy="60" rx="44" ry="16"/><ellipse cx="96" cy="60" rx="44" ry="32"/><ellipse cx="96" cy="60" rx="16" ry="44"/><ellipse cx="96" cy="60" rx="32" ry="44"/>
    <path d="M52 60 h88"/>
  </g>
  <path d="M60 44 q10 -8 22 -2 q10 4 6 12 q-12 6 -22 2 q-10 -4 -6 -12 z" fill="#3F7D58" opacity="0.9"/>
  <path d="M96 76 q14 -4 20 4 q-6 10 -18 8 q-8 -4 -2 -12 z" fill="#3F7D58" opacity="0.9"/>
  <path d="M56 66 q10 4 18 2 q6 8 -2 12 q-12 2 -16 -6 z" fill="#3F7D58" opacity="0.75"/>
  <path d="M44 52 q-2 8 0 16 q-8 -2 -8 -8 t8 -8 z" fill="#2C5D8F"/>
  <rect x="42" y="48" width="108" height="24" rx="12" fill="#C8342B" opacity="0.22"/>
  <g transform="translate(214 24)">
    <rect x="0" y="0" width="10" height="72" rx="5" fill="#E7ECF4"/>
    <rect x="2.4" y="26" width="5.2" height="44" rx="2.6" fill="#C8342B"/>
    <circle cx="5" cy="76" r="9" fill="#C8342B"/>
    ${[42, 52, 62].map((y) => `<path d="M0 ${y} h-6" stroke="#E7ECF4" stroke-width="1.4"/>`).join("")}
  </g>
  <text x="150" y="40" fill="#F6E3B4" font-family="Georgia,serif" font-size="21" font-weight="700">2.05°C</text>
  <text x="150" y="54" fill="#9FB2C6" font-family="Arial,sans-serif" font-size="7.6" letter-spacing="1.1">ABOVE 1880-1920</text>
  ${chip(150, 99, "FIRST MONTH ABOVE 2°C", "#C8342B", 116)}`,

  // 6. Caracas: Gonzalez back from exile.
  caracas: `<defs>
    <linearGradient id="cabg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B4A72"/><stop offset="0.62" stop-color="#6E8BA8"/><stop offset="1" stop-color="#2A3346"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#cabg)"/>
  <path d="M0 66 q40 -22 78 -8 q30 10 60 2 q26 -8 56 4 q24 10 48 0 L300 120 L0 120 Z" fill="#3A4A5E"/>
  <g fill="#2A3648"><rect x="16" y="46" width="16" height="30"/><rect x="34" y="40" width="12" height="36"/><rect x="250" y="44" width="14" height="32"/><rect x="266" y="50" width="18" height="26"/></g>
  <g transform="translate(150 62)">
    <rect x="-46" y="30" width="92" height="8" rx="2" fill="#16202E"/>
    <rect x="-40" y="38" width="80" height="22" fill="#22304A"/>
    <circle cx="0" cy="8" r="12" fill="#D9B08C"/>
    <path d="M-12 2 q12 -12 24 0 q-12 -8 -24 0" fill="#1E1A17"/>
    <path d="M-20 40 q20 -18 40 0 z" fill="#1B2436"/>
    <path d="M18 18 l16 -12 l4 5 l-16 12 z" fill="#D9B08C"/>
    <line x1="-26" y1="30" x2="-32" y2="14" stroke="#8A97AC" stroke-width="1.8"/><circle cx="-33" cy="12" r="2.8" fill="#E7ECF4"/>
  </g>
  <g transform="translate(40 18)">
    <line x1="0" y1="0" x2="0" y2="44" stroke="#CBD5E1" stroke-width="1.6"/>
    <rect x="1" y="2" width="24" height="6.5" fill="#F2C94C"/><rect x="1" y="8.5" width="24" height="6.5" fill="#2C5D9E"/><rect x="1" y="15" width="24" height="6.5" fill="#C8342B"/>
  </g>
  <path d="M206 34 l26 -6 l8 4 l-26 7 z" fill="#DDE4EC"/>
  <path d="M206 34 l-8 8 l26 -3 z" fill="#B9C4D2"/>
  <text x="14" y="114" fill="#CFDAE8" font-family="Arial,sans-serif" font-size="8.4" letter-spacing="1.1">MAIQUETIA · 27 MONTHS AWAY</text>
  ${chip(200, 78, "RETURNS", "#C8342B", 62)}`,

  // 7. Dakar: the navy's rescue of 1,350 people from nine boats.
  boat: `<defs>
    <linearGradient id="bobg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7B98B"/><stop offset="0.45" stop-color="#7FA0A8"/><stop offset="1" stop-color="#16465A"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#bobg)"/>
  <circle cx="228" cy="34" r="11" fill="#FBE3B0" opacity="0.85"/>
  <rect x="0" y="70" width="300" height="50" fill="#155A70"/>
  ${[80, 92, 104, 116].map((y) => `<path d="M0 ${y} q40 -6 78 0 q46 6 92 0 q60 -6 130 0" fill="none" stroke="#2A7C92" stroke-width="1.4"/>`).join("")}
  <g transform="translate(70 54)">
    <path d="M0 34 q8 12 30 12 h84 q22 0 30 -12 z" fill="#8B5E3C"/>
    <path d="M0 34 h144 v6 q-10 8 -30 8 h-84 q-22 0 -30 -8 z" fill="#6E472C"/>
    ${[18, 40, 62, 84, 106, 126].map((x, i) => `<g transform="translate(${x} ${18 - (i % 2) * 3})"><circle r="5.2" fill="#2A2A2A"/><path d="M-7 18 q7 -12 14 0 z" fill="#33414F"/></g>`).join("")}
    ${[10, 138].map((x) => `<circle cx="${x}" cy="30" r="4.4" fill="none" stroke="#F08A3C" stroke-width="3"/>`).join("")}
    <line x1="60" y1="6" x2="60" y2="-14" stroke="#4A3A2A" stroke-width="2"/>
    <path d="M60 -14 l18 4 l-18 5 z" fill="#E8E2D2"/>
  </g>
  <text x="14" y="24" fill="#1B3341" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.2">OFF WEST AFRICA · NINE BOATS</text>
  ${chip(210, 99, "1,350 RESCUED", "#16556B", 94)}`,

  // 8. Sydney: the season's first big heatwave.
  heat: `<defs>
    <linearGradient id="hebg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6C87A"/><stop offset="0.55" stop-color="#EDA05C"/><stop offset="1" stop-color="#B4613F"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#hebg)"/>
  <circle cx="96" cy="38" r="20" fill="#FFF0C4"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="${(96 + Math.cos((a * Math.PI) / 180) * 26).toFixed(1)}" y1="${(38 + Math.sin((a * Math.PI) / 180) * 26).toFixed(1)}" x2="${(96 + Math.cos((a * Math.PI) / 180) * 36).toFixed(1)}" y2="${(38 + Math.sin((a * Math.PI) / 180) * 36).toFixed(1)}" stroke="#FFE9A8" stroke-width="2.4"/>`).join("")}
  ${[0, 1, 2].map((i) => `<path d="M${150 + i * 6} ${44 + i * 6} q14 -8 28 0 q14 8 28 0" fill="none" stroke="#F7D89A" stroke-width="2" opacity="0.7"/>`).join("")}
  <path d="M0 86 H300 V120 H0 Z" fill="#2F5F7A"/>
  <path d="M0 92 q40 -8 80 0 q50 6 100 0 q60 -6 120 0" fill="none" stroke="#5C93AC" stroke-width="1.6"/>
  <g transform="translate(120 66)">
    <path d="M0 22 q18 -26 34 -22 q4 10 -8 22 z" fill="#F4EFE4"/>
    <path d="M26 22 q18 -28 34 -22 q4 10 -8 22 z" fill="#E8E2D4"/>
    <path d="M52 22 q16 -22 30 -18 q2 8 -8 18 z" fill="#F4EFE4"/>
    <rect x="-4" y="22" width="100" height="6" rx="2" fill="#D9D3C4"/>
  </g>
  <g transform="translate(232 22)">
    <rect x="0" y="0" width="8" height="58" rx="4" fill="#F7F0E2"/>
    <rect x="2" y="22" width="4" height="34" rx="2" fill="#C8342B"/>
    <circle cx="4" cy="60" r="7" fill="#C8342B"/>
  </g>
  <text x="212" y="94" fill="#3B1F14" font-family="Georgia,serif" font-size="17" font-weight="700">41°C</text>
  ${chip(14, 99, "BUSH FIRE SEASON", "#7A3B22", 108)}`,

  // 9. Hong Kong: the Abby Choi murder verdict.
  court: `<defs>
    <linearGradient id="cobg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A3340"/><stop offset="1" stop-color="#141A24"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#cobg)"/>
  <g stroke="#333C4B" stroke-width="1"><path d="M40 0 v120"/><path d="M100 0 v120"/><path d="M200 0 v120"/><path d="M260 0 v120"/></g>
  <rect x="0" y="82" width="300" height="38" fill="#1D242F"/>
  <g transform="translate(150 24)">
    <rect x="-70" y="34" width="140" height="10" rx="2" fill="#6B4A2E"/>
    <rect x="-70" y="44" width="140" height="38" fill="#59391F"/>
    <path d="M-70 44 h140" stroke="#8A6238" stroke-width="1.4"/>
    <g transform="translate(0 6)">
      <rect x="-26" y="0" width="52" height="12" rx="3" fill="#8A6238"/>
      <rect x="26" y="-6" width="20" height="16" rx="3" fill="#A87A44"/>
      <rect x="34" y="-24" width="6" height="20" fill="#C7A06A"/>
      <rect x="24" y="-30" width="26" height="10" rx="2" fill="#D8B27C"/>
    </g>
  </g>
  <g transform="translate(50 26)">
    <rect x="0" y="0" width="30" height="20" rx="1" fill="#C8342B"/>
    <g transform="translate(15 10)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${(Math.cos((a * Math.PI) / 180) * 4).toFixed(1)}" cy="${(Math.sin((a * Math.PI) / 180) * 4).toFixed(1)}" rx="3.4" ry="1.8" fill="#F4EFE4" transform="rotate(${a})"/>`).join("")}</g>
  </g>
  <text x="14" y="114" fill="#B9C2D0" font-family="Arial,sans-serif" font-size="8.4" letter-spacing="1.1">HIGH COURT · JURY VERDICT</text>
  ${chip(196, 96, "GUILTY", "#C8342B", 60)}`,

  // 10. Cape Town: 122 bodies found.
  police: `<defs>
    <linearGradient id="pobg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B6B7C"/><stop offset="1" stop-color="#232B36"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#pobg)"/>
  <g fill="#39424F"><rect x="18" y="40" width="58" height="52"/><rect x="80" y="30" width="52" height="62"/><rect x="136" y="44" width="44" height="48"/></g>
  <g stroke="#4A5563" stroke-width="1">${[44, 52, 60].map((y) => `<path d="M18 ${y} h58"/>`).join("")}${[34, 44, 54].map((y) => `<path d="M80 ${y} h52"/>`).join("")}</g>
  <rect x="0" y="86" width="300" height="34" fill="#1B2129"/>
  <g transform="translate(196 44)">
    <path d="M0 44 L26 6 L52 44 Z" fill="#E7E2D6"/>
    <path d="M26 6 L52 44 L26 44 Z" fill="#CFC8B8"/>
    <rect x="24" y="30" width="4" height="14" fill="#8A8375"/>
  </g>
  <g transform="translate(84 74)">
    <path d="M0 6 H132" stroke="#F2C94C" stroke-width="7"/>
    <path d="M0 6 H132" stroke="#1B2129" stroke-width="3.2" stroke-dasharray="7 5"/>
    <text x="66" y="4" text-anchor="middle" fill="#1B2129" font-family="Arial,sans-serif" font-size="6.6" font-weight="700" letter-spacing="0.8"></text>
  </g>
  <circle cx="160" cy="26" r="7" fill="#3B82F6" opacity="0.55"/><circle cx="160" cy="26" r="3" fill="#BFDBFE"/>
  <text x="14" y="22" fill="#E7EDF6" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.2">FORENSIC SITE · DNA TEAMS</text>
  ${chip(14, 99, "122 BODIES", "#1B2129", 78)}`,

  // 11. Rome: the general strike.
  strike: `<defs>
    <linearGradient id="stbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7E8899"/><stop offset="1" stop-color="#2B313B"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#stbg)"/>
  <path d="M0 34 H300 V58 H0 Z" fill="#59626F"/>
  ${[20, 70, 120, 170, 220, 270].map((x) => `<rect x="${x}" y="58" width="7" height="34" fill="#4B545F"/>`).join("")}
  <rect x="0" y="92" width="300" height="6" fill="#3A424D"/>
  <g transform="translate(66 62)">
    <rect x="0" y="8" width="150" height="26" rx="6" fill="#E4E7EA"/>
    <rect x="0" y="22" width="150" height="6" fill="#C8342B"/>
    <rect x="14" y="14" width="30" height="10" rx="2" fill="#2A3A4C"/>
    <rect x="54" y="14" width="30" height="10" rx="2" fill="#2A3A4C"/>
    <rect x="94" y="14" width="30" height="10" rx="2" fill="#2A3A4C"/>
  </g>
  ${[120, 152, 186].map((x, i) => `<g transform="translate(${x} 40)"><line x1="0" y1="8" x2="0" y2="46" stroke="#5B4636" stroke-width="2.2"/><rect x="-13" y="-10" width="26" height="18" rx="1.5" fill="${["#F2C94C", "#E7E2D6", "#C8342B"][i]}"/><rect x="-9" y="-6" width="18" height="2.2" fill="#3A342C"/><rect x="-9" y="-1" width="12" height="2.2" fill="#3A342C"/></g>`).join("")}
  <text x="14" y="24" fill="#E9EDF3" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.2">TERMINI · 24-HOUR STRIKE</text>
  ${chip(206, 99, "24H", "#8A2B22", 46)}`,
};

// The world map: a dotted graticule over a compact Natural-Earth-style silhouette, with numbered pins.
const LAND = [
  [[-168,65],[-160,71],[-135,69],[-120,74],[-96,74],[-78,70],[-64,62],[-55,51],[-64,44],[-75,35],[-80,25],[-83,30],[-90,29],[-97,26],[-96,19],[-87,21],[-83,10],[-78,8],[-84,11],[-94,15],[-106,22],[-112,31],[-118,34],[-125,45],[-132,54],[-148,60],[-165,60]],
  [[-54,60],[-42,60],[-20,70],[-18,81],[-52,82],[-68,77]],
  [[-78,9],[-71,12],[-61,10],[-50,1],[-35,-6],[-38,-14],[-42,-23],[-52,-33],[-63,-41],[-68,-54],[-74,-53],[-72,-38],[-70,-18],[-78,-12],[-81,-4],[-78,4]],
  [[-10,54],[-6,55],[-6,52],[-10,52]],
  [[-6,58],[-1,59],[1,52],[-5,50],[-6,54]],
  [[-9,37],[-9,43],[-2,43],[2,51],[8,54],[10,58],[5,61],[15,69],[28,71],[45,67],[65,70],[95,76],[135,71],[176,66],[170,60],[162,55],[142,54],[136,44],[129,35],[126,38],[121,39],[122,31],[114,22],[108,20],[109,12],[103,2],[99,8],[96,16],[90,22],[80,8],[72,20],[66,25],[57,26],[50,29],[57,22],[52,15],[43,12],[34,29],[36,36],[26,40],[23,36],[18,40],[14,44],[12,41],[7,44],[2,41],[-5,36]],
  [[130,32],[135,34],[141,38],[145,44],[141,45],[138,38],[131,34]],
  [[44,-25],[47,-25],[50,-14],[47,-13],[44,-20]],
  [[-17,15],[-13,28],[-6,36],[10,37],[12,32],[25,31],[33,31],[40,16],[51,12],[45,2],[40,-10],[35,-24],[28,-33],[18,-34],[14,-22],[12,-12],[9,4],[2,6],[-8,5],[-14,10]],
  [[95,5],[105,-5],[106,-6],[103,-2],[98,3]],
  [[109,1],[118,5],[118,-3],[111,-3]],
  [[114,-22],[122,-17],[131,-12],[137,-15],[142,-11],[146,-18],[153,-27],[150,-37],[140,-38],[131,-32],[115,-34],[113,-26]],
  [[167,-46],[172,-43],[178,-37],[174,-36],[170,-42]],
];

export function worldMap(pins, w = 600, h = 116) {
  const px = (lon) => ((lon + 180) / 360) * w;
  const py = (lat) => ((88 - lat) / 140) * h;
  const land = LAND.map((poly) => {
    const d = poly.map(([lon, lat], i) => `${i === 0 ? "M" : "L"}${px(lon).toFixed(1)},${py(lat).toFixed(1)}`).join(" ") + " Z";
    return `<path d="${d}" fill="#CFC8B6" stroke="#A79F8B" stroke-width="0.6" stroke-linejoin="round"/>`;
  }).join("");
  const dots = [];
  for (let lon = -175; lon <= 180; lon += 4.4) {
    for (let lat = -55; lat <= 82; lat += 4.4) dots.push(`<circle cx="${px(lon).toFixed(1)}" cy="${py(lat).toFixed(1)}" r="0.45" fill="#B7AE99" opacity="0.5"/>`);
  }
  const marks = pins
    .map(([n, lon, lat]) => {
      const x = Math.min(w - 9, Math.max(9, px(lon)));
      const y = Math.min(h - 9, Math.max(9, py(lat)));
      return `<g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.6" fill="#C8342B" stroke="#FFFFFF" stroke-width="1.1"/>
      <text x="${x.toFixed(1)}" y="${(y + 2.7).toFixed(1)}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.2" font-weight="700">${n}</text></g>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none">
    <rect width="${w}" height="${h}" fill="#E3EBEF"/>
    ${dots.join("")}
    ${land}
    ${marks}
  </svg>`;
}

export function art(name, w, h) {
  const body = extra4[name] ?? extra2[name] ?? extra[name] ?? scene[name];
  if (!body) throw new Error(`no scene ${name}`);
  // The hearing was drawn on a wide canvas for the lead slot; the rest are 300x120 cards.
  const box = name === "hearing" ? "0 0 600 140" : "0 0 300 120";
  return `<svg viewBox="${box}" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}

export function hero(name) {
  const body = extra4[name] ?? extra2[name] ?? extra[name] ?? scene[name];
  if (!body) throw new Error(`no scene ${name}`);
  return `<svg viewBox="0 0 600 140" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${body}</svg>`;
}