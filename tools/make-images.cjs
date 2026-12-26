// Generates the eight illustrated hero images into public/images/. Run: node tools/make-images.cjs
const sharp = require("sharp"), fs = require("fs");
const W = 1600, H = 2000, N = "#101A24", N2 = "#182634", LN = "#2C3E52", L = "#C7F36B", C = "#F28B72", I = "#F5F3ED", S = "#A8B6C3";
const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();

const defs = (extra = "") => `<defs>
<radialGradient id="glowL"><stop offset="0" stop-color="${L}" stop-opacity=".55"/><stop offset="1" stop-color="${L}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowC"><stop offset="0" stop-color="${C}" stop-opacity=".45"/><stop offset="1" stop-color="${C}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowI"><stop offset="0" stop-color="${I}" stop-opacity=".5"/><stop offset="1" stop-color="${I}" stop-opacity="0"/></radialGradient>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${N2}"/><stop offset="1" stop-color="${N}"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${N}" stop-opacity="0"/><stop offset="1" stop-color="${N}" stop-opacity=".9"/></linearGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0"/></filter>
<filter id="blur"><feGaussianBlur stdDeviation="14"/></filter><filter id="blur2"><feGaussianBlur stdDeviation="40"/></filter>${extra}</defs>`;
const frame = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs()}<rect width="${W}" height="${H}" fill="url(#bg)"/>${inner}<rect width="${W}" height="${H}" filter="url(#grain)"/></svg>`;
const circ = (x, y, r, f, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`;
const glow = (x, y, r, id = "glowL", o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${o}"/>`;
function person(cx, base, s, fill, tilt = 0, o = 1) {
  const b = (v) => v * s;
  return `<g transform="rotate(${tilt} ${cx} ${base})" opacity="${o}" fill="${fill}">
  <rect x="${cx - b(24)}" y="${base - b(345)}" width="${b(48)}" height="${b(60)}" rx="${b(20)}"/>
  <circle cx="${cx}" cy="${base - b(395)}" r="${b(62)}"/>
  <path d="M${cx - b(125)},${base} L${cx - b(105)},${base - b(215)} Q${cx - b(98)},${base - b(300)} ${cx - b(30)},${base - b(305)} L${cx + b(30)},${base - b(305)} Q${cx + b(98)},${base - b(300)} ${cx + b(105)},${base - b(215)} L${cx + b(125)},${base} Z"/></g>`;
}
const bars = (x, y, n, pitch, maxh, fill, o = 1, phase = 0) => Array.from({ length: n }, (_, i) => { const h = maxh * (0.2 + 0.8 * Math.abs(Math.sin(i * 0.55 + phase))); return `<rect x="${x + i * pitch}" y="${y - h / 2}" width="${pitch * 0.5}" height="${h}" rx="${pitch * 0.25}" fill="${fill}" opacity="${o}"/>`; }).join("");
const bubble = (x, y, w, h, fill, bar, o = 1, ok = false) => `<g opacity="${o}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2.4}" fill="${fill}"/>${ok ? `<path d="M${x + 30},${y + h / 2} l22,22 l42,-46" stroke="${N}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<rect x="${x + 30}" y="${y + h / 2 - 8}" width="${w * 0.55}" height="16" rx="8" fill="${bar}"/><rect x="${x + 30}" y="${y + h / 2 + 18}" width="${w * 0.3}" height="12" rx="6" fill="${bar}" opacity=".6"/>`}</g>`;
const stars = (n, o = 0.5) => Array.from({ length: n }, () => circ(rnd() * W, rnd() * H * 0.7, 1 + rnd() * 2.2, I, o * rnd())).join("");

const scenes = {
  "hero-portrait": () => frame(`${stars(60)}${glow(780, 1350, 900, "glowL", .5)}${glow(1300, 500, 600, "glowC", .35)}
    ${[[1180, 560, 360, 150, C], [1050, 780, 400, 150, LN], [1230, 980, 330, 140, C], [260, 520, 360, 150, LN], [180, 860, 320, 140, LN]].map(([x, y, w, h, f], i) => bubble(x, y, w, h, f, I, .85)).join("")}
    ${bubble(1000, 1150, 330, 130, L, N, 1, true)}
    
    ${glow(830, 1440, 420, "glowL", .9)}<rect x="710" y="1340" width="190" height="270" rx="26" fill="${L}" opacity=".92" transform="rotate(-8 800 1470)"/>
    ${circ(770, 900, 235, "#0b121a")}<rect x="700" y="1080" width="140" height="210" rx="60" fill="#0b121a"/>
    <path d="M360,2000 L420,1520 Q450,1250 770,1235 Q1090,1250 1120,1520 L1180,2000Z" fill="#0b121a"/>
    <rect x="0" y="1500" width="${W}" height="500" fill="url(#fade)"/>${bars(80, 1840, 70, 21, 220, L, .55, 1)}`),
  "hero-friends": () => frame(`${glow(800, 700, 1100, "glowL", .55)}${glow(800, 700, 520, "glowI", .5)}
    ${Array.from({ length: 5 }, (_, k) => `<path d="M${200 + k * 20},900 A${600 + k * 90},${600 + k * 90} 0 0 1 ${1400 - k * 20},900" fill="none" stroke="${L}" stroke-width="${6 - k}" opacity="${.5 - k * .08}" stroke-dasharray="1 18" stroke-linecap="round"/>`).join("")}
    ${person(430, 2000, 3.2, "#0b121a")}${person(1180, 2000, 3.3, "#0b121a")}${person(810, 2050, 3.9, N)}
    <path d="M100,2000 L1500,2000 L1500,1850 Q800,1700 100,1850Z" fill="#0b121a"/>${bars(120, 120, 64, 22, 150, L, .5, 2)}`),
  "hero-hands": () => frame(`${stars(40, .4)}${glow(800, 1000, 900, "glowL", .75)}${glow(800, 1000, 330, "glowI", .85)}
    ${[260, 400, 540, 690].map((r, i) => `<circle cx="800" cy="1000" r="${r}" fill="none" stroke="${L}" stroke-width="${3}" opacity="${.5 - i * .1}"/>`).join("")}
    <g fill="#0b121a"><path d="M-40,1230 L560,1050 Q640,1020 700,1050 L790,1130 Q820,1170 780,1190 L650,1210 L300,1420 L-40,1500Z"/>
    <path d="M1640,780 L1040,950 Q960,980 900,950 L810,870 Q780,830 820,810 L950,790 L1300,580 L1640,500Z"/></g>
    ${[0, 1, 2, 3].map((k) => `<rect x="${690 + k * 34}" y="${1020 - k * 8}" width="30" height="120" rx="15" fill="#0b121a" transform="rotate(-18 ${705 + k * 34} 1080)"/>`).join("")}
    ${circ(800, 1000, 26, L)}${circ(800, 1000, 70, L, .25)}${bars(100, 1750, 60, 24, 200, L, .5, 4)}`),
  "mission-team": () => frame(`${glow(800, 1150, 1000, "glowL", .5)}${glow(800, 1000, 450, "glowC", .25)}
    ${[[250, 1150, 2.3], [560, 1100, 2.6], [1040, 1100, 2.6], [1350, 1150, 2.3]].map(([x, y, s], i) => person(x, 1500 + (i % 2) * 40, s, i % 2 ? N : "#0b121a")).join("")}${person(800, 1560, 3, "#0b121a")}
    <rect x="80" y="1480" width="1440" height="26" rx="13" fill="${L}" opacity=".85"/><path d="M160,1506 L220,1900 M1440,1506 L1380,1900" stroke="${LN}" stroke-width="22" stroke-linecap="round"/>
    ${[[330, 420, 340], [850, 300, 420], [1110, 520, 330]].map(([x, y, w], i) => `<g><rect x="${x}" y="${y}" width="${w}" height="190" rx="70" fill="${i === 1 ? L : LN}"/>${bars(x + 42, y + 95, Math.floor((w - 84) / 20), 20, 90, i === 1 ? N : L, .95, i)}</g>`).join("")}`),
  "toolkit-pause": () => frame(`${glow(800, 940, 1000, "glowL", .65)}
    ${[170, 300, 440, 590, 750].map((r, i) => `<circle cx="800" cy="940" r="${r}" fill="none" stroke="${L}" stroke-width="${4 - i * .4}" opacity="${.9 - i * .17}"/>`).join("")}
    <rect x="640" y="760" width="110" height="360" rx="34" fill="${L}"/><rect x="850" y="760" width="110" height="360" rx="34" fill="${L}"/>
    ${person(800, 2100, 3.3, "#0b121a")}${circ(800, 1710, 62 * 3.3, "#0b121a", 0)}
    <rect x="0" y="1450" width="${W}" height="550" fill="url(#fade)"/>`),
  "action-rally": () => frame(`<rect width="${W}" height="1100" fill="${N2}"/>${glow(800, 760, 1100, "glowC", .45)}${glow(800, 900, 700, "glowL", .35)}
    ${[[250, 640, 360, 220], [640, 540, 400, 240], [1060, 600, 340, 220], [1370, 700, 300, 200]].map(([x, y, w, h], i) => `<g><rect x="${x + w / 2 - 6}" y="${y + h}" width="12" height="${1250 - y - h}" fill="${LN}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${i % 2 ? I : L}"/>${bars(x + 34, y + h / 2, Math.floor((w - 68) / 22), 22, h * .6, N, 1, i * 2)}</g>`).join("")}
    ${[[1960, 2.0, "#0b121a"], [2150, 2.4, N]].map(([b, s, f]) => Array.from({ length: 9 }, (_, i) => person(60 + i * 200 + (rnd() * 40), b + 50, s * (0.85 + rnd() * 0.3), f)).join("")).join("")}
    <rect x="0" y="1650" width="${W}" height="350" fill="url(#fade)"/>`),
  "human-window": () => frame(`<rect x="170" y="200" width="1260" height="1600" rx="40" fill="${N2}" stroke="${LN}" stroke-width="22"/>
    ${glow(800, 1150, 700, "glowL", .5)}
    ${person(800, 1800, 3.6, "#0b121a")}${glow(830, 1250, 300, "glowL", .75)}<rect x="720" y="1200" width="150" height="220" rx="22" fill="${L}" opacity=".85" transform="rotate(-6 800 1300)"/>
    <rect x="170" y="200" width="1260" height="1600" rx="40" fill="${I}" opacity=".12"/>
    ${Array.from({ length: 80 }, () => { const x = 190 + rnd() * 1220, y = 220 + rnd() * 1500, l = 60 + rnd() * 220; return `<line x1="${x}" y1="${y}" x2="${x - 14}" y2="${y + l}" stroke="${S}" stroke-width="${1 + rnd() * 3}" opacity="${.15 + rnd() * .25}" stroke-linecap="round"/>`; }).join("")}
    <path d="M800,200 L800,1800 M170,1000 L1430,1000" stroke="${LN}" stroke-width="20"/><rect x="100" y="1780" width="1400" height="60" rx="12" fill="${LN}"/>`),
  "about-banner": () => frame(`${glow(800, 700, 1100, "glowL", .4)}
    <path d="M120,430 Q800,300 1480,430 L1480,1050 Q800,1180 120,1050Z" fill="${L}"/><path d="M120,430 Q800,300 1480,430 L1480,1050 Q800,1180 120,1050Z" fill="none" stroke="${N}" stroke-width="10" opacity=".2"/>
    ${bars(230, 740, 52, 24, 380, N, .9, 1)}
    <path d="M160,1020 L160,1780 M1440,1020 L1440,1780" stroke="${LN}" stroke-width="24" stroke-linecap="round"/>
    ${person(420, 2050, 3.1, "#0b121a", -2)}${person(1150, 2050, 3.2, "#0b121a", 2)}${person(790, 2100, 3.6, N)}
    <rect x="0" y="1780" width="${W}" height="220" fill="#0b121a"/>${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 120}" y1="1780" x2="${i * 120 - 90}" y2="2000" stroke="${LN}" stroke-width="3"/>`).join("")}`),
};
(async () => {
  fs.mkdirSync("public/images", { recursive: true });
  for (const [name, fn] of Object.entries(scenes)) {
    await sharp(Buffer.from(fn())).jpeg({ quality: 84, mozjpeg: true }).toFile(`public/images/${name}.jpg`);
    console.log("made", name);
  }
})();
