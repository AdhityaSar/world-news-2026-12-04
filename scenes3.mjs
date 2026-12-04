// Redrawn card panels: the hearing at card width, a simpler Cape Town forensic site, a clearer rescue boat.
export const extra2 = {
  // The Senate hearing, drawn for a 192px card: bench, witness, one chip, one arrow to China.
  hearingCard: `<defs>
    <linearGradient id="hcbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2942"/><stop offset="1" stop-color="#0C1322"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#hcbg)"/>
  <path d="M0 34 Q150 2 300 34 L300 76 L0 76 Z" fill="#233252"/>
  <path d="M0 34 Q150 2 300 34" fill="none" stroke="#5C7099" stroke-width="1.6"/>
  ${[46, 108, 170, 232].map((x, i) => `<g><circle cx="${x}" cy="${46 - (i % 2) * 3}" r="8" fill="#0F1728"/><path d="M${x - 16} 76 q16 -24 32 0 z" fill="#0F1728"/></g>`).join("")}
  ${[76, 140, 204].map((x) => `<g><line x1="${x}" y1="76" x2="${x}" y2="60" stroke="#7C8AA6" stroke-width="2"/><circle cx="${x}" cy="58" r="3.2" fill="#DDE3EC"/></g>`).join("")}
  <rect x="76" y="76" width="148" height="30" rx="2" fill="#14203A" stroke="#3D5078" stroke-width="1"/>
  <g><circle cx="150" cy="58" r="11" fill="#E8C9A6"/><path d="M139 53 q11 -12 22 0 q-11 -7 -22 0" fill="#141414"/>
  <rect x="143" y="58" width="6" height="2.6" rx="1" fill="#0E1626"/><rect x="152" y="58" width="6" height="2.6" rx="1" fill="#0E1626"/>
  <path d="M134 86 q16 -16 32 0 z" fill="#171E2C"/></g>
  <g transform="translate(16 16)">
    <rect x="0" y="0" width="62" height="40" rx="2" fill="#12251B" stroke="#4E6B4A" stroke-width="1"/>
    <circle cx="18" cy="20" r="9" fill="none" stroke="#76B900" stroke-width="1.8"/><circle cx="18" cy="20" r="3" fill="#76B900"/>
    <text x="56" y="18" text-anchor="end" fill="#C8F06A" font-family="Arial,sans-serif" font-size="11" font-weight="700">H200</text>
    <text x="56" y="32" text-anchor="end" fill="#7C9A6E" font-family="Arial,sans-serif" font-size="7">CHIP</text>
  </g>
  <path d="M82 40 C120 26 170 28 208 40" fill="none" stroke="#E04A3A" stroke-width="2.4" stroke-dasharray="5 3"/>
  <path d="M208 40 l-8 -4 l1 8 z" fill="#E04A3A"/>
  <g transform="translate(238 14)"><rect x="0" y="0" width="44" height="28" rx="2" fill="#C8342B"/>
  ${[0, 1, 2, 3, 4].map((i) => { const a = (i * 72 - 90) * Math.PI / 180; const r = i === 0 ? 3 : 1.3; const cx = 12 + Math.cos(a) * (i === 0 ? 0 : 7) * 1.4; const cy = 14 + Math.sin(a) * (i === 0 ? 0 : 7) * 1.4; return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="#F5C24B"/>`; }).join("")}</g>
  <g><rect x="196" y="97" width="92" height="17" rx="2.5" fill="#C8342B"/><text x="242" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">CHIPS TO CHINA</text></g>`,

  // Cape Town: one tent, one tape, one marker board. Fewer shapes, bigger.
  police: `<defs>
    <linearGradient id="pobg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E6E80"/><stop offset="1" stop-color="#232B36"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#pobg2)"/>
  <g fill="#39424F"><rect x="0" y="30" width="52" height="62"/><rect x="248" y="38" width="52" height="54"/></g>
  <g stroke="#4A5563" stroke-width="1">${[40, 52, 64].map((y) => `<path d="M0 ${y} h52"/>`).join("")}${[50, 62, 74].map((y) => `<path d="M248 ${y} h52"/>`).join("")}</g>
  <rect x="0" y="88" width="300" height="32" fill="#1B2129"/>
  <g transform="translate(96 26)">
    <path d="M0 62 L54 0 L108 62 Z" fill="#EDE8DB"/>
    <path d="M54 0 L108 62 L54 62 Z" fill="#CFC8B8"/>
    <rect x="50" y="34" width="8" height="28" fill="#8A8375"/>
  </g>
  <g>
    <path d="M0 82 H300" stroke="#F2C94C" stroke-width="8"/>
    <path d="M0 82 H300" stroke="#1B2129" stroke-width="3.4" stroke-dasharray="9 6"/>
  </g>
  ${[[40, 100], [150, 100], [262, 100]].map(([x, y]) => `<g transform="translate(${x} ${y})"><path d="M0 0 h10 l4 6 l-4 6 h-10 z" fill="#F2C94C"/><text x="5" y="9" text-anchor="middle" fill="#1B2129" font-family="Arial,sans-serif" font-size="5.6" font-weight="700">1</text></g>`).join("")}
  <circle cx="150" cy="18" r="7" fill="#3B82F6" opacity="0.6"/><circle cx="150" cy="18" r="3" fill="#DBEAFE"/>
  <text x="14" y="18" fill="#E7EDF6" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.1">CAPE TOWN · DNA TEAMS</text>
  <g><rect x="196" y="97" width="92" height="17" rx="2.5" fill="#1B2129"/><text x="242" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">122 BODIES</text></g>`,

  // Senegal: one big boat, eight heads, a number you can read.
  boat: `<defs>
    <linearGradient id="bobg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7B98B"/><stop offset="0.42" stop-color="#7FA0A8"/><stop offset="1" stop-color="#123F52"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#bobg2)"/>
  <circle cx="238" cy="30" r="10" fill="#FBE3B0" opacity="0.85"/>
  <rect x="0" y="66" width="300" height="54" fill="#155A70"/>
  ${[78, 92, 106].map((y) => `<path d="M0 ${y} q46 -6 88 0 q50 6 100 0 q60 -6 112 0" fill="none" stroke="#2A7C92" stroke-width="1.6"/>`).join("")}
  <g transform="translate(52 48)">
    <path d="M0 40 q10 14 36 14 h116 q26 0 36 -14 z" fill="#8B5E3C"/>
    <path d="M0 40 h188 v6 q-12 9 -36 9 h-116 q-26 0 -36 -9 z" fill="#6E472C"/>
    ${[24, 54, 84, 114, 144, 168].map((x, i) => `<g transform="translate(${x} ${20 - (i % 2) * 4})"><circle r="6.4" fill="#26262A"/><path d="M-8.5 22 q8.5 -14 17 0 z" fill="#33414F"/></g>`).join("")}
    ${[14, 176].map((x) => `<circle cx="${x}" cy="34" r="5" fill="none" stroke="#F08A3C" stroke-width="3.4"/>`).join("")}
    <line x1="96" y1="8" x2="96" y2="-18" stroke="#4A3A2A" stroke-width="2.4"/>
    <path d="M96 -18 l22 5 l-22 6 z" fill="#E8E2D2"/>
  </g>
  <text x="14" y="20" fill="#1B3341" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.1">OFF WEST AFRICA · NINE BOATS</text>
  <g><rect x="196" y="97" width="92" height="17" rx="2.5" fill="#16556B"/><text x="242" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">1,350 SAVED</text></g>`,
};