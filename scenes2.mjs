// Two more scenes and sharper redraws of the Kyiv and Hormuz cards.
export const extra = {
  // Riyadh: debris from an intercepted Houthi missile hits a tower in the capital.
  riyadh: `<defs>
    <linearGradient id="ribg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2436"/><stop offset="0.6" stop-color="#2C3A50"/><stop offset="1" stop-color="#141C29"/></linearGradient>
    <radialGradient id="riflash" cx="70%" cy="26%" r="22%"><stop offset="0" stop-color="#FFE9A8"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="300" height="120" fill="url(#ribg)"/>
  <rect width="300" height="120" fill="url(#riflash)"/>
  <g fill="#0E1624">
    <rect x="18" y="52" width="20" height="68"/><rect x="44" y="42" width="16" height="78"/><rect x="66" y="58" width="26" height="62"/>
    <rect x="168" y="46" width="18" height="74"/><rect x="192" y="36" width="24" height="84"/><rect x="222" y="54" width="20" height="66"/><rect x="248" y="44" width="18" height="76"/>
  </g>
  <g fill="#3B4A61">${[56, 68, 80].map((y) => `<rect x="20" y="${y}" width="16" height="2"/>`).join("")}${[64, 76, 88].map((y) => `<rect x="194" y="${y}" width="20" height="2"/>`).join("")}</g>
  <g transform="translate(116 6)">
    <rect x="0" y="26" width="26" height="88" fill="#222E42"/>
    <path d="M0 26 L13 0 L26 26 Z" fill="#2C3B52"/>
    <g fill="#E8D9A0">${[36, 46, 56, 66, 76].map((y) => `<rect x="5" y="${y}" width="16" height="2"/>`).join("")}</g>
    <path d="M8 30 L-4 16 L6 22 Z" fill="#4A5A72"/>
  </g>
  <g transform="translate(150 18)">
    <path d="M0 22 L34 -6" stroke="#F5D27A" stroke-width="2.2" stroke-dasharray="6 3"/>
    <circle cx="0" cy="22" r="9" fill="#F7C65B" opacity="0.55"/>
    <path d="M34 -6 l-8 2 l4 6 z" fill="#F5D27A"/>
  </g>
  <g transform="translate(224 34)">
    <path d="M0 0 l6 10 l-3 8 l-9 -6 z" fill="#5A6A82"/>
    <path d="M6 10 l10 4 l-4 6 l-9 -2 z" fill="#435269"/>
  </g>
  <path d="M0 104 H300 V120 H0 Z" fill="#0C1320"/>
  <text x="14" y="20" fill="#DCE4F2" font-family="Arial,sans-serif" font-size="8.6" letter-spacing="1.2">RIYADH · INTERCEPTED</text>
  <g><rect x="196" y="97" width="92" height="17" rx="2.5" fill="#C8342B"/><text x="242" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">DEBRIS HIT</text></g>`,

  // Gaza: floodwater over the tent camps, hospitals short of fuel.
  gaza: `<defs>
    <linearGradient id="gzbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E7B86"/><stop offset="0.55" stop-color="#8C9099"/><stop offset="1" stop-color="#4A525C"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#gzbg)"/>
  <path d="M0 62 q40 -10 80 -2 q44 8 88 0 q50 -8 132 2 L300 120 L0 120 Z" fill="#55707A"/>
  <path d="M0 78 q50 -6 96 0 q58 8 110 0 q52 -6 94 2" fill="none" stroke="#6E8B93" stroke-width="2"/>
  ${[[36, 58], [86, 52], [136, 60], [186, 54], [236, 60]]
    .map(([x, y]) => `<g transform="translate(${x} ${y})">
      <path d="M0 18 L22 0 L44 18 Z" fill="#D8D2C4"/>
      <path d="M22 0 L44 18 L22 18 Z" fill="#BCB6A8"/>
      <rect x="4" y="18" width="36" height="14" fill="#C7C1B2"/>
      <rect x="18" y="22" width="8" height="10" fill="#4A525C"/>
    </g>`).join("")}
  <rect x="0" y="86" width="300" height="34" fill="#3F6C79"/>
  ${[0, 1, 2].map((i) => `<path d="M0 ${92 + i * 8} q44 -6 84 0 q50 6 96 0 q60 -6 120 0" fill="none" stroke="#5C8B96" stroke-width="1.4"/>`).join("")}
  <g transform="translate(252 64)">
    <rect x="0" y="0" width="30" height="24" rx="1.5" fill="#E7E2D4"/>
    <path d="M15 4 v16 M7 12 h16" stroke="#C8342B" stroke-width="3.4"/>
  </g>
  <path d="M18 26 a10 10 0 1 0 0.1 0 z" fill="none" stroke="#EFE6D2" stroke-width="1.4" opacity="0.8"/>
  <text x="14" y="18" fill="#F2EEE4" font-family="Arial,sans-serif" font-size="8.6" letter-spacing="1.2">TENT CAMPS · FUEL SHORT</text>
  <g><rect x="204" y="97" width="84" height="17" rx="2.5" fill="#2E5F6B"/><text x="246" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">FLOODS</text></g>`,

  // Kyiv redrawn: smoke over the mall, a drone in the sky, the flag at half mast.
  kyiv: `<defs>
    <linearGradient id="kybg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F4C63"/><stop offset="0.55" stop-color="#7C6E6C"/><stop offset="1" stop-color="#2E2A33"/></linearGradient>
    <radialGradient id="kyglow" cx="72%" cy="46%" r="34%"><stop offset="0" stop-color="#E88A4A" stop-opacity="0.55"/><stop offset="1" stop-color="#E88A4A" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="300" height="120" fill="url(#kybg2)"/><rect width="300" height="120" fill="url(#kyglow)"/>
  <g fill="#242936">
    <rect x="0" y="54" width="30" height="66"/><rect x="32" y="62" width="24" height="58"/><rect x="58" y="50" width="20" height="70"/>
    <rect x="232" y="56" width="26" height="64"/><rect x="260" y="64" width="26" height="56"/><rect x="288" y="52" width="12" height="68"/>
  </g>
  <g transform="translate(150 26)">
    <rect x="-18" y="38" width="36" height="56" fill="#CFC7B6"/>
    <path d="M-22 38 L0 10 L22 38 Z" fill="#2F6B4F"/>
    <rect x="-13" y="48" width="9" height="13" fill="#42506A"/><rect x="4" y="48" width="9" height="13" fill="#42506A"/>
    <path d="M-16 76 h32 v18 h-32 z" fill="#BDB5A4"/>
    <line x1="0" y1="10" x2="0" y2="-5" stroke="#D9B45A" stroke-width="1.5"/>
    <path d="M0 -5 h8 v4 h-8 z" fill="#D9B45A"/>
  </g>
  <g transform="translate(58 44)">
    <line x1="0" y1="0" x2="0" y2="48" stroke="#CBD5E1" stroke-width="1.6"/>
    <rect x="1" y="20" width="18" height="5.6" fill="#2C5D9E"/><rect x="1" y="25.6" width="18" height="5.6" fill="#E3C24A"/>
  </g>
  <g transform="translate(206 16)">
    <path d="M0 12 l16 -6 l4 3 l-16 7 z" fill="#3A4252"/>
    <path d="M8 13 l-3 6 l9 -3 z" fill="#2C3444"/>
    <line x1="-20" y1="18" x2="-4" y2="14" stroke="#E88A4A" stroke-width="1.6" stroke-dasharray="3 3"/>
  </g>
  <g fill="#4A5060" opacity="0.85">
    <ellipse cx="196" cy="34" rx="22" ry="9"/><ellipse cx="216" cy="22" rx="17" ry="8"/><ellipse cx="232" cy="34" rx="13" ry="6"/>
  </g>
  ${[86, 108, 132, 156, 180].map((x) => `<g transform="translate(${x} 80)"><rect x="-2.4" y="0" width="4.8" height="9" fill="#EFE6D2"/><ellipse cx="0" cy="-2.4" rx="2.2" ry="3.6" fill="#F7C65B"/></g>`).join("")}
  <path d="M0 100 h300 v20 H0 z" fill="#1F232D"/>
  <text x="14" y="20" fill="#F4EFE6" font-family="Arial,sans-serif" font-size="8.8" letter-spacing="1.2">OPERA · OBOLON MALL</text>
  <g><rect x="196" y="97" width="92" height="17" rx="2.5" fill="#1F2937"/><text x="242" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">MOURNING</text></g>`,

  // Hormuz redrawn: a bigger burst, mines close in, the strait labelled.
  hormuz: `<defs>
    <linearGradient id="horbg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2C3E"/><stop offset="0.55" stop-color="#14303F"/><stop offset="1" stop-color="#0B1D28"/></linearGradient>
    <radialGradient id="fire" cx="72%" cy="34%" r="30%"><stop offset="0" stop-color="#FFD27A" stop-opacity="0.9"/><stop offset="0.5" stop-color="#F07A3C" stop-opacity="0.5"/><stop offset="1" stop-color="#F07A3C" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="300" height="120" fill="url(#horbg2)"/>
  <circle cx="236" cy="28" r="10" fill="#E8B36A" opacity="0.5"/>
  <path d="M0 60 L66 48 L92 56 L92 120 L0 120 Z" fill="#3A3F33"/>
  <path d="M300 58 L228 50 L200 58 L200 120 L300 120 Z" fill="#33382D"/>
  <rect x="0" y="70" width="300" height="50" fill="#0C2734"/>
  ${[80, 92, 104].map((y) => `<path d="M0 ${y} H300" stroke="#17404F" stroke-width="1"/>`).join("")}
  <g transform="translate(112 40)">
    <path d="M0 30 L14 20 L98 20 L112 30 L108 46 L4 46 Z" fill="#8E3227"/>
    <path d="M0 30 L112 30 L108 46 L4 46 Z" fill="#6E241C"/>
    <rect x="18" y="10" width="60" height="11" fill="#B9BEC4"/>
    <rect x="24" y="0" width="11" height="10" fill="#2E6B86"/><rect x="39" y="0" width="11" height="10" fill="#C08A2E"/><rect x="54" y="0" width="11" height="10" fill="#3F7D58"/>
    <rect x="72" y="0" width="16" height="18" fill="#E4E9EF"/>
    <rect x="76" y="4" width="10" height="4" fill="#2A3A4C"/>
    <path d="M98 30 l14 -10 v8 l-10 8 z" fill="#8E3227"/>
    <path d="M84 8 q8 -20 20 -24 q-4 14 8 22 z" fill="#E4583C"/>
    <path d="M96 0 q10 -16 22 -20 q-6 14 2 18 z" fill="#F0A24A"/>
  </g>
  <g fill="#4A5566" opacity="0.8"><ellipse cx="168" cy="-2" rx="18" ry="8"/><ellipse cx="184" cy="-12" rx="13" ry="7"/><ellipse cx="152" cy="-12" rx="11" ry="6"/></g>
  <rect width="300" height="120" fill="url(#fire)"/>
  ${[64, 236].map((x) => `<g transform="translate(${x} 96)"><circle r="9" fill="#1B2735" stroke="#C8342B" stroke-width="1.7"/>${[0, 45, 90, 135].map((a) => `<line x1="0" y1="0" x2="${(Math.cos((a * Math.PI) / 180) * 9).toFixed(1)}" y2="${(Math.sin((a * Math.PI) / 180) * 9).toFixed(1)}" stroke="#C8342B" stroke-width="1.5"/><line x1="0" y1="0" x2="${(-Math.cos((a * Math.PI) / 180) * 9).toFixed(1)}" y2="${(-Math.sin((a * Math.PI) / 180) * 9).toFixed(1)}" stroke="#C8342B" stroke-width="1.5"/>`).join("")}</g>`).join("")}
  <text x="14" y="22" fill="#E7EDF6" font-family="Arial,sans-serif" font-size="8.8" letter-spacing="1.2">STRAIT OF HORMUZ</text>
  <g><rect x="202" y="97" width="86" height="17" rx="2.5" fill="#C8342B"/><text x="245" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">MINE HIT</text></g>`,
};