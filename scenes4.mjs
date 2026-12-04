// The Kyiv lead, third pass: the Obolon mall itself is the subject, its roof torn open, the opera behind.
export const extra4 = {
  kyiv: `<defs>
    <linearGradient id="k5sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3A50"/><stop offset="0.55" stop-color="#6A6670"/><stop offset="1" stop-color="#2A2630"/></linearGradient>
    <linearGradient id="k5glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0A65C"/><stop offset="1" stop-color="#8A4A32"/></linearGradient>
  </defs>
  <rect width="300" height="120" fill="url(#k5sky)"/>
  <g fill="#232936">
    <rect x="0" y="52" width="22" height="68"/><rect x="22" y="60" width="16" height="60"/><rect x="262" y="48" width="20" height="72"/><rect x="282" y="58" width="18" height="62"/>
  </g>
  <g transform="translate(24 52)">
    <rect x="0" y="16" width="46" height="44" fill="#C9C2B1"/>
    <path d="M-4 16 L23 -4 L50 16 Z" fill="#2F6B4F"/>
    <rect x="6" y="26" width="6" height="10" fill="#42506A"/><rect x="19" y="26" width="6" height="10" fill="#42506A"/><rect x="32" y="26" width="6" height="10" fill="#42506A"/>
    <line x1="23" y1="-4" x2="23" y2="-16" stroke="#D9B45A" stroke-width="1.4"/>
    <path d="M23 -16 h6 v3.4 h-6 z" fill="#D9B45A"/>
  </g>
  <g transform="translate(92 38)">
    <path d="M0 16 L14 4 L58 2 L74 8 L120 6 L136 16 L136 62 L0 62 Z" fill="#D6CEBC"/>
    <path d="M0 16 L14 4 L58 2 L74 8 L120 6 L136 16 L136 22 L0 22 Z" fill="#BDB5A2"/>
    <path d="M74 8 L96 4 L112 6 L100 14 L82 16 Z" fill="#221F27"/>
    <path d="M78 16 q10 -6 20 -2 q8 4 4 10 q-12 4 -22 0 z" fill="url(#k5glass)"/>
    <g fill="#38414F">${[10, 34, 58, 82, 106].map((x) => `<rect x="${x}" y="26" width="20" height="14"/>`).join("")}</g>
    <g fill="#4A5364">${[10, 34, 58, 82, 106].map((x) => `<rect x="${x}" y="44" width="20" height="12"/>`).join("")}</g>
    <path d="M30 26 l14 0 l-6 14 z" fill="#1E1B22"/>
    <path d="M96 44 l20 0 l-8 12 z" fill="#1E1B22"/>
    <g fill="#8E8776">${[6, 30, 54, 78, 102, 126].map((x) => `<rect x="${x}" y="58" width="6" height="4"/>`).join("")}</g>
    <text x="68" y="38" text-anchor="middle" fill="#7A7364" font-family="Arial,sans-serif" font-size="6" letter-spacing="0.8">OBOLON MALL</text>
  </g>
  <g fill="#4A5060" opacity="0.85">
    <ellipse cx="168" cy="6" rx="22" ry="9"/><ellipse cx="188" cy="-4" rx="16" ry="7"/><ellipse cx="148" cy="-2" rx="12" ry="6"/>
  </g>
  <g transform="translate(12 26)">
    <line x1="0" y1="0" x2="0" y2="46" stroke="#CBD5E1" stroke-width="1.4"/>
    <rect x="1" y="24" width="16" height="5" fill="#2C5D9E"/><rect x="1" y="29" width="16" height="5" fill="#E3C24A"/>
  </g>
  <path d="M0 96 h300 v24 H0 z" fill="#1F232D"/>
  ${[70, 94, 118, 142, 166, 190, 214].map((x) => `<g transform="translate(${x} 82)"><rect x="-2.2" y="0" width="4.4" height="9" fill="#EFE6D2"/><ellipse cx="0" cy="-2.4" rx="2" ry="3.6" fill="#F7C65B"/></g>`).join("")}
  <text x="14" y="18" fill="#F2EEE4" font-family="Arial,sans-serif" font-size="9.2" letter-spacing="1.1">KYIV · DAY OF MOURNING</text>
  <g><rect x="204" y="97" width="84" height="17" rx="2.5" fill="#1F2937"/><text x="246" y="109.4" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.6" font-weight="700" letter-spacing="0.7">MOURNING</text></g>`,
};