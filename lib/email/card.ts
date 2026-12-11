import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { stateName } from "@/lib/schemas/dispatch-fit";
import type { LeadProfile } from "./templates";

/**
 * Renders the Dispatch Fit "carrier profile" card as a one-page PDF with the
 * company logo. Uses only built-in PDF fonts so it needs nothing installed.
 */

const NAVY = rgb(0.059, 0.106, 0.176);
const AMBER = rgb(0.961, 0.647, 0.141);
const PAPER = rgb(0.957, 0.949, 0.933);
const INK = rgb(0.067, 0.086, 0.114);
const MUTE = rgb(0.357, 0.396, 0.451);

/** Standard PDF fonts only cover WinAnsi: swap the rest for plain characters. */
const clean = (v: string) =>
  v
    .replace(/[′’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, "")
    .trim();

function wrap(text: string, font: PDFFont, size: number, max: number): string[] {
  const words = clean(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const t = cur ? `${cur} ${w}` : w;
    if (font.widthOfTextAtSize(t, size) <= max) cur = t;
    else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : ["-"];
}

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export async function renderProfilePdf(p: LeadProfile, company: string): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  const W = 420;
  const M = 28;
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const mono = await pdf.embedFont(StandardFonts.Courier);

  // Draw on a tall scratch page first, then trim: simpler than measuring up front.
  const H = 760;
  const page: PDFPage = pdf.addPage([W, H]);
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: PAPER });

  // header band + logo
  page.drawRectangle({ x: 0, y: H - 64, width: W, height: 64, color: NAVY });
  page.drawRectangle({ x: 0, y: H - 68, width: W, height: 4, color: AMBER });
  try {
    const png = await readFile(path.join(process.cwd(), "public", "brand", "logo-color-ondark.png"));
    const img = await pdf.embedPng(png);
    const h = 26;
    page.drawImage(img, { x: M, y: H - 45, width: (img.width / img.height) * h, height: h });
  } catch {
    page.drawText("TECHSTERSOL LOGISTICS", { x: M, y: H - 40, size: 14, font: bold, color: rgb(1, 1, 1) });
  }
  page.drawText("DISPATCH FIT", { x: W - M - mono.widthOfTextAtSize("DISPATCH FIT", 9), y: H - 38, size: 9, font: mono, color: AMBER });

  let y = H - 98;
  page.drawText("CARRIER PROFILE", { x: M, y, size: 8, font: mono, color: MUTE });

  // avatar + name
  const name = clean(p.name) || "Carrier";
  const comp = clean(p.company ?? "");
  y -= 44;
  // generic driver avatar (vector)
  const ax = M + 24, ay = y + 8;
  page.drawCircle({ x: ax, y: ay, size: 26, color: NAVY, borderColor: AMBER, borderWidth: 2 });
  page.drawSvgPath("M-15 15C-14 7 -8 0 0 0S14 7 15 15Z", { x: ax, y: ay - 9, color: AMBER, scale: 1 });
  page.drawRectangle({ x: ax - 5, y: ay - 6, width: 10, height: 10, color: rgb(0.77, 0.55, 0.39) });
  page.drawEllipse({ x: ax, y: ay + 4, xScale: 9, yScale: 10, color: rgb(0.93, 0.74, 0.55) });
  page.drawSvgPath("M-9.5 0C-9.5 -8 -5 -12 0 -12S9.5 -8 9.5 0Z", { x: ax, y: ay + 14, color: rgb(0.1, 0.2, 0.36), scale: 1 });
  page.drawRectangle({ x: ax - 11, y: ay + 13.5, width: 22, height: 2.2, color: rgb(0.04, 0.09, 0.15) });
  page.drawText(name.toUpperCase(), { x: M + 64, y: y + 12, size: 18, font: bold, color: INK });
  if (comp) page.drawText(comp, { x: M + 64, y: y - 4, size: 10, font: regular, color: MUTE });

  // equipment chips
  y -= 40;
  page.drawText("EQUIPMENT", { x: M, y, size: 8, font: mono, color: MUTE });
  y -= 22;
  let cx = M;
  for (const e of p.equipment) {
    const label = clean(e).toUpperCase();
    const w = mono.widthOfTextAtSize(label, 9) + 18;
    if (cx + w > W - M) {
      cx = M;
      y -= 24;
    }
    page.drawRectangle({ x: cx, y: y - 5, width: w, height: 20, color: NAVY });
    page.drawText(label, { x: cx + 9, y: y + 2, size: 9, font: mono, color: rgb(1, 1, 1) });
    cx += w + 6;
  }

  // detail rows
  const base = [p.homeCity?.trim(), stateName(p.homeState)].filter(Boolean).join(", ");
  const operation = p.operation === "Fleet" && p.truckCount ? `Fleet, ${p.truckCount} trucks` : p.operation;
  const rows: [string, string][] = [
    ["OPERATION", operation],
    ["HOME BASE", base || "-"],
    ["DEADHEAD", p.deadhead || "-"],
    ["LANES", p.regions.join(", ")],
    ["RUN TYPE", (p.runTypes ?? []).join(", ") || "-"],
    ["HOME TIME", p.homeTime || "-"],
    ["PREFERENCES", (p.preferences ?? []).join(", ") || "-"],
    ["PHONE", p.phone],
    ["EMAIL", p.email],
    ["BEST CONTACT", [p.contactMethod, p.bestTime].filter(Boolean).join(", ") || "-"],
  ];
  if (p.authorityStatus) rows.splice(1, 0, ["AUTHORITY", p.authorityStatus]);
  if (p.notes?.trim()) rows.push(["NOTES", p.notes.trim()]);

  y -= 26;
  const valX = M + 104;
  for (const [k, v] of rows) {
    page.drawLine({ start: { x: M, y: y + 12 }, end: { x: W - M, y: y + 12 }, thickness: 0.5, color: rgb(0.8, 0.78, 0.74), dashArray: [3, 3] });
    page.drawText(k, { x: M, y, size: 8, font: mono, color: MUTE });
    const lines = wrap(v, regular, 10, W - M - valX).slice(0, 6);
    lines.forEach((ln, i) => page.drawText(ln, { x: valX, y: y - i * 13, size: 10, font: bold, color: INK }));
    y -= Math.max(1, lines.length) * 13 + 11;
  }

  // barcode + id
  y -= 8;
  page.drawLine({ start: { x: M, y: y + 6 }, end: { x: W - M, y: y + 6 }, thickness: 1, color: rgb(0.6, 0.58, 0.55), dashArray: [5, 4] });
  y -= 44;
  let s = hash(`${name} ${comp}`) || 1;
  const rand = () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s;
  };
  let bx = M;
  while (bx < W - M - 4) {
    const bw = 1 + (rand() % 3);
    page.drawRectangle({ x: bx, y, width: bw, height: 34, color: INK });
    bx += bw + 1.5 + (rand() % 2);
  }
  const id = `TSL-${(hash(`${name} ${comp}`) % 100000).toString().padStart(5, "0")}`;
  page.drawText(id, { x: M, y: y - 14, size: 8, font: mono, color: MUTE });
  const brand = clean(company).toUpperCase();
  page.drawText(brand, { x: W - M - mono.widthOfTextAtSize(brand, 8), y: y - 14, size: 8, font: mono, color: MUTE });

  // trim the page to its content
  const bottom = y - 32;
  page.setCropBox(0, bottom, W, H - bottom);
  page.setMediaBox(0, bottom, W, H - bottom);

  return Buffer.from(await pdf.save());
}
