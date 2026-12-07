import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = "/workspace/public/products";
mkdirSync(dir, { recursive: true });

function keys(x0, y0, cols, rows, w, h, gapX, gapY, fill) {
  let out = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * (w + gapX);
      const y = y0 + r * (h + gapY);
      out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="1.2" fill="${fill}"/>`;
    }
  }
  return out;
}

function laptop({
  bg,
  chassis,
  chassisDark,
  bezel,
  screen,
  keyFill,
  track,
  accent,
  wallpaper,
  nub = false,
  closed = false,
}) {
  if (closed) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
      <rect width="800" height="600" fill="${bg}"/>
      <ellipse cx="400" cy="430" rx="230" ry="28" fill="#15201c" opacity="0.12"/>
      <rect x="170" y="210" width="460" height="300" rx="28" fill="${chassisDark}"/>
      <rect x="182" y="222" width="436" height="276" rx="22" fill="${chassis}"/>
      <rect x="250" y="248" width="300" height="200" rx="8" fill="${bezel}" opacity="0.35"/>
      <circle cx="400" cy="348" r="22" fill="${accent}" opacity="0.18"/>
      <rect x="190" y="492" width="420" height="10" rx="5" fill="${chassisDark}"/>
    </svg>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="${bg}"/>
    <ellipse cx="400" cy="520" rx="250" ry="22" fill="#15201c" opacity="0.14"/>
    <rect x="168" y="68" width="464" height="312" rx="22" fill="${bezel}"/>
    <rect x="186" y="86" width="428" height="268" rx="8" fill="${screen}"/>
    ${wallpaper}
    <rect x="150" y="372" width="500" height="148" rx="16" fill="${chassisDark}"/>
    <rect x="162" y="382" width="476" height="124" rx="12" fill="${chassis}"/>
    ${keys(184, 396, 14, 5, 24, 12, 6, 5, keyFill)}
    ${nub ? `<circle cx="400" cy="430" r="4.5" fill="${accent}"/>` : ""}
    <rect x="330" y="468" width="140" height="28" rx="6" fill="${track}"/>
    <rect x="372" y="364" width="56" height="12" rx="3" fill="${chassisDark}"/>
  </svg>`;
}

const wallGreen = `
  <rect x="186" y="86" width="428" height="268" rx="8" fill="#0b3d2e"/>
  <circle cx="400" cy="210" r="70" fill="#0b8a5a" opacity="0.55"/>
  <circle cx="460" cy="250" r="48" fill="#12a56e" opacity="0.35"/>
  <text x="400" y="228" text-anchor="middle" fill="#e6f5ee" font-family="ui-sans-serif,system-ui" font-size="28" font-weight="800">ATG</text>
`;
const wallDark = `
  <rect x="186" y="86" width="428" height="268" rx="8" fill="#101816"/>
  <rect x="220" y="130" width="360" height="8" rx="4" fill="#0b8a5a" opacity="0.5"/>
  <rect x="220" y="152" width="240" height="8" rx="4" fill="#d5e0da" opacity="0.25"/>
  <rect x="220" y="174" width="280" height="8" rx="4" fill="#d5e0da" opacity="0.15"/>
`;
const wallTeal = `
  <rect x="186" y="86" width="428" height="268" rx="8" fill="#06251c"/>
  <rect x="186" y="300" width="428" height="54" fill="#0b8a5a" opacity="0.35"/>
  <text x="400" y="220" text-anchor="middle" fill="#c8f5de" font-family="ui-sans-serif,system-ui" font-size="22" font-weight="700">TUF</text>
`;
const wallSky = `
  <rect x="186" y="86" width="428" height="268" rx="8" fill="#dbe8e2"/>
  <circle cx="520" cy="150" r="36" fill="#f4fbf7" opacity="0.9"/>
  <rect x="220" y="220" width="200" height="90" rx="10" fill="#ffffff" opacity="0.7"/>
`;

const files = {
  "laptop-silver.svg": laptop({
    bg: "#eef3f0",
    chassis: "#d8dee3",
    chassisDark: "#b7c0c7",
    bezel: "#c5ccd2",
    screen: "#0e1f1a",
    keyFill: "#eef2f5",
    track: "#c9d0d6",
    accent: "#0b8a5a",
    wallpaper: wallGreen,
  }),
  "laptop-black.svg": laptop({
    bg: "#e8ecea",
    chassis: "#2a2f2d",
    chassisDark: "#1a1e1c",
    bezel: "#1f2422",
    screen: "#0b1210",
    keyFill: "#3a403d",
    track: "#232826",
    accent: "#0b8a5a",
    wallpaper: wallDark,
  }),
  "laptop-thinkpad.svg": laptop({
    bg: "#eceee9",
    chassis: "#1d1f1c",
    chassisDark: "#111311",
    bezel: "#2a2c28",
    screen: "#0b1210",
    keyFill: "#2f322f",
    track: "#191b18",
    accent: "#c2410c",
    wallpaper: wallDark,
    nub: true,
  }),
  "laptop-mac.svg": laptop({
    bg: "#e9ecef",
    chassis: "#5c636a",
    chassisDark: "#3e444a",
    bezel: "#4a5158",
    screen: "#111416",
    keyFill: "#6b727a",
    track: "#4e555c",
    accent: "#0b8a5a",
    wallpaper: wallGreen,
    closed: true,
  }),
  "laptop-gaming.svg": laptop({
    bg: "#dfe5e2",
    chassis: "#1a2220",
    chassisDark: "#0e1412",
    bezel: "#141c1a",
    screen: "#04110c",
    keyFill: "#0b8a5a",
    track: "#15201c",
    accent: "#12a56e",
    wallpaper: wallTeal,
  }),
  "laptop-aspire.svg": laptop({
    bg: "#f2f5f3",
    chassis: "#e4e8eb",
    chassisDark: "#cfd5d9",
    bezel: "#d5dbdf",
    screen: "#12352b",
    keyFill: "#f7f9fa",
    track: "#d0d6da",
    accent: "#0b8a5a",
    wallpaper: wallSky,
  }),
  "laptop-pavilion.svg": laptop({
    bg: "#f0ebe4",
    chassis: "#d9cbb8",
    chassisDark: "#c2b29c",
    bezel: "#cfc0ab",
    screen: "#1a2420",
    keyFill: "#efe6d8",
    track: "#cbbca7",
    accent: "#0b8a5a",
    wallpaper: wallSky,
  }),
  "laptop-xps.svg": laptop({
    bg: "#e7ecef",
    chassis: "#c5ccd1",
    chassisDark: "#9aa3aa",
    bezel: "#0f1214",
    screen: "#0b1210",
    keyFill: "#dfe4e8",
    track: "#b4bcc2",
    accent: "#0b8a5a",
    wallpaper: wallGreen,
  }),
};

function bag() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#eef3f0"/>
    <ellipse cx="400" cy="500" rx="170" ry="20" fill="#15201c" opacity="0.12"/>
    <path d="M300 210 h200 a18 18 0 0 1 18 18 v240 a22 22 0 0 1 -22 22 H304 a22 22 0 0 1 -22 -22 V228 a18 18 0 0 1 18 -18z" fill="#1f2a26"/>
    <path d="M322 210 v-36 a78 50 0 0 1 156 0 v36" stroke="#1f2a26" stroke-width="18" fill="none"/>
    <rect x="322" y="250" width="156" height="90" rx="10" fill="#2c3a35"/>
    <rect x="346" y="268" width="108" height="8" rx="4" fill="#0b8a5a"/>
    <text x="400" y="312" text-anchor="middle" fill="#e6f5ee" font-family="ui-sans-serif,system-ui" font-size="16" font-weight="700">ATG</text>
  </svg>`;
}

function ssd() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#eef3f0"/>
    <ellipse cx="400" cy="430" rx="180" ry="18" fill="#15201c" opacity="0.1"/>
    <rect x="230" y="230" width="340" height="130" rx="10" fill="#1c2421" transform="rotate(-12 400 295)"/>
    <rect x="250" y="248" width="300" height="94" rx="6" fill="#2a3330" transform="rotate(-12 400 295)"/>
    <rect x="270" y="270" width="70" height="50" rx="4" fill="#0b8a5a" transform="rotate(-12 400 295)"/>
    <rect x="360" y="276" width="150" height="10" rx="3" fill="#d5e0da" opacity="0.4" transform="rotate(-12 400 295)"/>
    <rect x="360" y="296" width="110" height="8" rx="3" fill="#d5e0da" opacity="0.25" transform="rotate(-12 400 295)"/>
  </svg>`;
}

function mouse() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#eef3f0"/>
    <ellipse cx="400" cy="470" rx="90" ry="16" fill="#15201c" opacity="0.12"/>
    <path d="M340 250 c0 -70 120 -70 120 0 v140 c0 50 -24 70 -60 70 s-60 -20 -60 -70z" fill="#1c2421"/>
    <path d="M400 188 v80" stroke="#0b8a5a" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="400" cy="300" rx="10" ry="16" fill="#0b8a5a"/>
  </svg>`;
}

function ram() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" fill="none">
    <rect width="800" height="600" fill="#eef3f0"/>
    <ellipse cx="400" cy="430" rx="200" ry="16" fill="#15201c" opacity="0.1"/>
    <g transform="rotate(-16 400 300)">
      <rect x="190" y="250" width="420" height="90" rx="6" fill="#1a1f1d"/>
      <rect x="210" y="268" width="54" height="54" rx="4" fill="#2e3833"/>
      <rect x="274" y="268" width="54" height="54" rx="4" fill="#2e3833"/>
      <rect x="338" y="268" width="54" height="54" rx="4" fill="#0b8a5a"/>
      <rect x="402" y="268" width="54" height="54" rx="4" fill="#2e3833"/>
      <rect x="466" y="268" width="54" height="54" rx="4" fill="#2e3833"/>
      <rect x="530" y="268" width="54" height="54" rx="4" fill="#2e3833"/>
      <rect x="200" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="220" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="240" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="260" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="280" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="300" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="320" y="338" width="12" height="10" fill="#d5e0da"/>
      <rect x="340" y="338" width="12" height="10" fill="#d5e0da"/>
    </g>
  </svg>`;
}

Object.assign(files, {
  "bag.svg": bag(),
  "ssd.svg": ssd(),
  "mouse.svg": mouse(),
  "ram.svg": ram(),
});

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(join(dir, name), svg);
  console.log("wrote", name);
}
