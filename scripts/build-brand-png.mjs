// Generates the Techstersol Logistics logo kit: geometry module, SVGs, PNGs, favicons.
// Run: node scripts/build-brand-png.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public/brand");
fs.mkdirSync(out, { recursive: true });

const C = { charcoal: "#0B0F14", navy: "#0F1B2D", offwhite: "#E8EAED", dark: "#11161D", amber: "#F5A524" };
const f = (n) => +n.toFixed(2);

// ---------- Mark: truck + circuit speed lines (native space ~0..138 x 10..84) ----------
const WN = 13; // arch radius
const arch = (wx) => `H${f(wx + 11.53)}A13 13 0 0 0 ${f(wx - 11.53)} 64`;
const wheel = (cx) => `M${cx - 10} 70a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM${cx - 4} 70a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z`;
const mark = [
  // trailer box with angled rear-top cut and wheel arch
  { t: "path", d: "M48 14H98V64H77.53A13 13 0 0 0 54.47 64H40V22Z", role: "m" },
  // cab with windshield cut-out and wheel arch (evenodd hole)
  { t: "path", d: "M102 26H120L134 44V64H129.53A13 13 0 0 0 106.47 64H102ZM108 32H117L126 43H108Z", role: "m", eo: true },
  { t: "path", d: wheel(66), role: "d", eo: true },
  { t: "path", d: wheel(118), role: "d", eo: true },
  // speed lines ending in round nodes
  { t: "rect", x: 18, y: 23.5, w: 14, h: 5, role: "d" },
  { t: "circle", cx: 18, cy: 26, r: 4.5, role: "d" },
  { t: "rect", x: 8, y: 37.5, w: 24, h: 5, role: "d" },
  { t: "circle", cx: 8, cy: 40, r: 4.5, role: "d" },
  { t: "rect", x: 22, y: 51.5, w: 10, h: 5, role: "d" },
  { t: "circle", cx: 22, cy: 54, r: 4.5, role: "d" },
];

// ---------- Geometric letterforms (stroke centrelines) ----------
const W = { T: 42, E: 34, C: 40, H: 42, S: 40, R: 42, O: 44, L: 34, G: 44, I: 13 };
function glyph(ch, x, y, k) {
  const w = W[ch] * k, H = 72 * k, s = 13 * k, h = s / 2, r = (w - s) / 2;
  const P = (...a) => a.map(f).join(" ");
  switch (ch) {
    case "T": return `M${P(x, y + h)}L${P(x + w, y + h)}M${P(x + w / 2, y)}L${P(x + w / 2, y + H)}`;
    case "E": return `M${P(x + h, y)}L${P(x + h, y + H)}M${P(x, y + h)}L${P(x + w, y + h)}M${P(x, y + H / 2)}L${P(x + w * 0.86, y + H / 2)}M${P(x, y + H - h)}L${P(x + w, y + H - h)}`;
    case "H": return `M${P(x + h, y)}L${P(x + h, y + H)}M${P(x + w - h, y)}L${P(x + w - h, y + H)}M${P(x + h, y + H / 2)}L${P(x + w - h, y + H / 2)}`;
    case "L": return `M${P(x + h, y)}L${P(x + h, y + H)}M${P(x, y + H - h)}L${P(x + w, y + H - h)}`;
    case "I": return `M${P(x + h, y)}L${P(x + h, y + H)}`;
    case "O": return `M${P(x + h, y + h + r)}A${P(r, r)} 0 0 1 ${P(x + w - h, y + h + r)}L${P(x + w - h, y + H - h - r)}A${P(r, r)} 0 0 1 ${P(x + h, y + H - h - r)}Z`;
    case "C": return `M${P(x + w - h, y + h + r)}A${P(r, r)} 0 0 0 ${P(x + h, y + h + r)}L${P(x + h, y + H - h - r)}A${P(r, r)} 0 0 0 ${P(x + w - h, y + H - h - r)}`;
    case "G": return `M${P(x + w - h, y + h + r)}A${P(r, r)} 0 0 0 ${P(x + h, y + h + r)}L${P(x + h, y + H - h - r)}A${P(r, r)} 0 0 0 ${P(x + w - h, y + H - h - r)}L${P(x + w - h, y + H * 0.56)}L${P(x + w * 0.5, y + H * 0.56)}`;
    case "S": return `M${P(x + w - h, y + h + r)}A${P(r, r)} 0 0 0 ${P(x + h, y + h + r)}L${P(x + h, y + H / 2 - r)}A${P(r, r)} 0 0 0 ${P(x + w / 2, y + H / 2)}A${P(r, r)} 0 0 1 ${P(x + w - h, y + H / 2 + r)}L${P(x + w - h, y + H - h - r)}A${P(r, r)} 0 0 1 ${P(x + h, y + H - h - r)}`;
    case "R": {
      const Hb = H * 0.6, rb = (Hb - s) / 2;
      return `M${P(x + h, y)}L${P(x + h, y + H)}M${P(x, y + h)}L${P(x + w - h - rb, y + h)}A${P(rb, rb)} 0 0 1 ${P(x + w - h - rb, y + Hb - h)}L${P(x, y + Hb - h)}M${P(x + w * 0.4, y + Hb - h)}L${P(x + w - h, y + H)}`;
    }
  }
  throw new Error(ch);
}
function line(text, x, y, k, gap) {
  const nodes = []; let cx = x;
  for (const ch of text) { nodes.push({ t: "g", d: glyph(ch, cx, y, k), k }); cx += W[ch] * k + gap; }
  return nodes;
}
const width1 = [..."TECHSTERSOL"].reduce((a, c) => a + W[c], 0) + 10 * 10;
const k2 = 0.5, width2 = [..."LOGISTICS"].reduce((a, c) => a + W[c] * k2, 0);
const gap2 = (width1 - width2) / 8;
function wordmark(x, y) {
  const a = line("TECHSTERSOL", x, y, 1, 10).map((n) => ({ t: "stroke", d: n.d, sw: 13, role: "w" }));
  const b = line("LOGISTICS", x, y + 72 + 16, k2, gap2).map((n) => ({ t: "stroke", d: n.d, sw: 6.5, role: "a" }));
  return [...a, ...b];
}

const T = (tx, ty, s) => `translate(${f(tx)} ${f(ty)}) scale(${s})`;
const geometry = {
  mark: { viewBox: "0 10 138 74", w: 138, h: 74, nodes: mark },
  full: { viewBox: `0 0 ${f(236 + width1)} 124`, w: f(236 + width1), h: 124, nodes: [{ t: "group", tf: T(-4.8, -16.4, 1.6), nodes: mark }, ...wordmark(236, 0)] },
  stacked: { viewBox: `0 0 ${width1} 284`, w: width1, h: 284, nodes: [{ t: "group", tf: T(width1 / 2 - 137, -28, 2), nodes: mark }, ...wordmark(0, 160)] },
};

// ---------- Rendering ----------
const fills = {
  color: { m: "url(#GID)", d: "#1B3558", w: "#0F1B2D", a: "#1B3558" },
  ondark: { m: "url(#GID)", d: "#E8EAED", w: "#E8EAED", a: "#F5A524" },
  white: { m: "#FFFFFF", d: "#FFFFFF", w: "#FFFFFF", a: "#FFFFFF" },
  dark: { m: C.dark, d: C.dark, w: C.dark, a: C.dark },
};
function renderNodes(nodes, tone, gid) {
  const fl = (r) => fills[tone][r].replace("GID", gid);
  return nodes.map((n) => {
    if (n.t === "rect") return `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" fill="${fl(n.role)}"/>`;
    if (n.t === "circle") return `<circle cx="${n.cx}" cy="${n.cy}" r="${n.r}" fill="${fl(n.role)}"/>`;
    if (n.t === "path") return `<path d="${n.d}" fill="${fl(n.role)}"${n.eo ? ' fill-rule="evenodd"' : ""}/>`;
    if (n.t === "stroke") return `<path d="${n.d}" fill="none" stroke="${fl(n.role)}" stroke-width="${n.sw}" stroke-linejoin="miter" stroke-miterlimit="4"/>`;
    if (n.t === "group") return `<g transform="${n.tf}">${renderNodes(n.nodes, tone, gid)}</g>`;
  }).join("");
}
const gradDef = (gid) => `<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="36" y1="14" x2="136" y2="76"><stop offset="0" stop-color="#FFC24D"/><stop offset=".55" stop-color="#F5A524"/><stop offset="1" stop-color="#E8860C"/></linearGradient></defs>`;
// gradient is declared in mark space; wrap mark group so userSpace matches
function svg({ vb, tone, gid, body, size, title }) {
  const [, , w, h] = vb.split(" ").map(Number);
  const dims = size ? ` width="${size[0]}" height="${size[1]}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${dims} role="img" aria-label="${title}">${tone === "color" || tone === "ondark" ? gradDef(gid) : ""}${body}</svg>\n`;
}
const write = (name, s) => fs.writeFileSync(path.join(out, name), s);
const TITLE = "Techstersol Logistics";

const tones = ["color", "white", "dark", "ondark"];
for (const tone of tones) {
  write(`logo-${tone === "ondark" ? "color-ondark" : tone}.svg`, svg({ vb: geometry.full.viewBox, tone, gid: "tsl-g", body: renderNodes(geometry.full.nodes, tone, "tsl-g"), title: TITLE }));
  write(`mark-${tone === "ondark" ? "color-ondark" : tone}.svg`, svg({ vb: geometry.mark.viewBox, tone, gid: "tsl-g", body: renderNodes(geometry.mark.nodes, tone, "tsl-g"), title: TITLE }));
}

// Square versions
function square({ bg, tone, content, title }) {
  const body = `<rect width="1024" height="1024" rx="226" fill="${bg}"/>${content}`;
  return svg({ vb: "0 0 1024 1024", tone, gid: "tsl-g", body, title });
}
const stackedK = 1.15;
const sq = (nodes, w, h, k) => `<g transform="${T((1024 - w * k) / 2, (1024 - h * k) / 2, k)}">${nodes}</g>`;
write("logo-square-color.svg", square({ bg: C.charcoal, tone: "ondark", title: TITLE, content: sq(renderNodes(geometry.stacked.nodes, "ondark", "tsl-g"), width1, 284, stackedK) }));
write("logo-square-white.svg", square({ bg: C.navy, tone: "white", title: TITLE, content: sq(renderNodes(geometry.stacked.nodes, "white", "tsl-g"), width1, 284, stackedK) }));
const iconK = 6.2;
const iconContent = `<g transform="${T(512 - 68.5 * iconK, 512 - 47 * iconK, iconK)}">${renderNodes(mark, "ondark", "tsl-g")}</g>`;
write("icon-square.svg", square({ bg: C.charcoal, tone: "ondark", title: TITLE, content: iconContent }));

// app/icon.svg (Next file convention)
fs.copyFileSync(path.join(out, "icon-square.svg"), path.join(root, "app/icon.svg"));

// ---------- Geometry module for Logo.tsx ----------
fs.writeFileSync(path.join(root, "components/brand/geometry.generated.ts"),
`// GENERATED by scripts/build-brand-png.mjs - do not edit by hand.
export type Role = "m" | "d" | "w" | "a";
export type GeoNode =
  | { t: "rect"; x: number; y: number; w: number; h: number; role: Role }
  | { t: "circle"; cx: number; cy: number; r: number; role: Role }
  | { t: "path"; d: string; role: Role; eo?: boolean }
  | { t: "stroke"; d: string; sw: number; role: Role }
  | { t: "group"; tf: string; nodes: GeoNode[] };
export interface Geo { viewBox: string; w: number; h: number; nodes: GeoNode[] }
export const GEOMETRY: Record<"full" | "mark" | "stacked", Geo> = ${JSON.stringify(geometry, null, 1)};
`);

// ---------- PNGs ----------
const png = async (svgName, outName, width) => {
  await sharp(path.join(out, svgName), { density: 384 }).resize({ width }).png().toFile(path.join(out, outName));
};
for (const tone of tones) {
  const nm = tone === "ondark" ? "color-ondark" : tone;
  await png(`logo-${nm}.svg`, `logo-${nm}.png`, 2000);
  await png(`mark-${nm}.svg`, `mark-${nm}.png`, 2000);
}
for (const t of ["color", "white"]) for (const s of [1024, 512]) await png(`logo-square-${t}.svg`, `logo-square-${t}-${s}.png`, s);
await png("icon-square.svg", "icon-square-1024.png", 1024);
for (const s of [32, 180, 512]) await png("icon-square.svg", `favicon-${s}.png`, s);
await png("icon-square.svg", "favicon-16.png", 16);
await png("icon-square.svg", "favicon-48.png", 48);
fs.copyFileSync(path.join(out, "favicon-180.png"), path.join(root, "app/apple-icon.png"));

// ICO (PNG-embedded, 16/32/48)
const sizes = [16, 32, 48];
const bufs = sizes.map((s) => fs.readFileSync(path.join(out, `favicon-${s}.png`)));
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
fs.writeFileSync(path.join(root, "app/favicon.ico"), Buffer.concat([head, ...bufs]));
fs.copyFileSync(path.join(root, "app/favicon.ico"), path.join(out, "favicon.ico"));
console.log("brand kit built");
