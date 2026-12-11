// Bold favicon: navy truck on an amber square. Reads well at 16px. Writes app/icon.svg, apple-icon.png, favicon.ico.
import fs from "node:fs";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" role="img" aria-label="Techstersol Logistics">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC24D"/><stop offset="1" stop-color="#EE8F12"/></linearGradient></defs>
<rect width="1024" height="1024" rx="226" fill="url(#g)"/>
<g fill="#0F1B2D">
<rect x="104" y="270" width="500" height="360" rx="34"/>
<path d="M636 380H790L920 540V630H636Z"/>
</g>
<path d="M690 436H772L852 536H690Z" fill="#FFC24D"/>
<g fill="#0F1B2D" stroke="#F5A524" stroke-width="26">
<circle cx="280" cy="650" r="92"/><circle cx="470" cy="650" r="92"/><circle cx="780" cy="650" r="92"/>
</g>
<g fill="#F4F2EE"><circle cx="280" cy="650" r="30"/><circle cx="470" cy="650" r="30"/><circle cx="780" cy="650" r="30"/></g>
</svg>`;
fs.writeFileSync("app/icon.svg", svg);
const png = (s) => sharp(Buffer.from(svg)).resize(s, s).png().toBuffer();
fs.writeFileSync("app/apple-icon.png", await png(180));
const sizes = [16, 32, 48];
const bufs = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let off = head.length;
sizes.forEach((s, i) => {
  const o = 6 + 16 * i;
  head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt8(0, o + 2); head.writeUInt8(0, o + 3);
  head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
  head.writeUInt32LE(bufs[i].length, o + 8); head.writeUInt32LE(off, o + 12);
  off += bufs[i].length;
});
fs.writeFileSync("app/favicon.ico", Buffer.concat([head, ...bufs]));
fs.writeFileSync("public/brand/favicon.ico", fs.readFileSync("app/favicon.ico"));
for (const s of [16, 32, 48, 180, 512]) fs.writeFileSync(`public/brand/favicon-${s}.png`, await png(s));
// preview strip for checking small sizes
const prev = await Promise.all([16, 32, 64, 180].map(png));
const sheet = sharp({ create: { width: 360, height: 200, channels: 4, background: "#ffffff" } }).composite([
  { input: prev[0], left: 10, top: 10 }, { input: prev[1], left: 40, top: 10 }, { input: prev[2], left: 90, top: 10 }, { input: prev[3], left: 170, top: 10 },
]);
await sheet.png().toFile(process.argv[2] ?? "favicon-preview.png");
