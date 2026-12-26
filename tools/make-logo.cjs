// Draws the UNMUTE. logo mark (lime speech bubble with sound bars) as a transparent 1024px PNG: logo.png
const sharp = require("sharp");
const bars = [[300, 430, 90], [420, 330, 290], [540, 380, 190], [660, 290, 370]].map(([x, y, h]) => `<rect x="${x - 28}" y="${y + (370 - h) / 2 - 20}" width="56" height="${h}" rx="28" fill="#101A24"/>`).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<path d="M190,180 H834 A90,90 0 0 1 924,270 V640 A90,90 0 0 1 834,730 H480 L290,880 V730 H190 A90,90 0 0 1 100,640 V270 A90,90 0 0 1 190,180 Z" fill="#C7F36B"/>${bars}</svg>`;
sharp(Buffer.from(svg)).png().toFile("logo.png").then(() => console.log("logo.png ok"));
