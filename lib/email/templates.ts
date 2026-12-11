import type { DispatchFitInput } from "@/lib/schemas/dispatch-fit";
import { stateName } from "@/lib/schemas/dispatch-fit";
import type { ContactInput } from "@/lib/schemas/contact";
import { formatFee, telHref, type Settings } from "@/lib/settings";

/**
 * Email templates. Pure functions: no env, no clock. Callers pass ISO
 * timestamps. All HTML is table based with inline styles (email safe) and
 * every user-supplied value goes through esc().
 */

export type Rendered = { subject: string; html: string; text: string };

export type LeadMeta = {
  submittedAt: string; // ISO
  consentAt: string; // ISO
  consentVersion: string;
  sourceUrl?: string;
  utm?: string;
  /** Marks a build/test card so nobody calls the number. */
  isTest?: boolean;
};

export type LeadProfile = Omit<DispatchFitInput, "consent" | "website">;

const C = {
  charcoal: "#0B0F14",
  navy: "#0F1B2D",
  paper: "#F4F2EE",
  ink: "#11161D",
  amber: "#F5A524",
  amberInk: "#8A5200",
  mute: "#5B6573",
  line: "#E1DDD5",
  white: "#FFFFFF",
};
const SANS = "Arial,Helvetica,sans-serif";
const MONO = "'Courier New',Courier,monospace";
const DASH = "—";

export function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
const escBr = (v: string) => esc(v).replace(/\r?\n/g, "<br>");
const val = (v?: string | null) => (v && v.trim() ? v.trim() : DASH);
const list = (v?: readonly string[]) => (v && v.length ? v.join(" · ") : DASH);

function when(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return (
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(d) + " CT"
  );
}

function homeBase(p: LeadProfile): string {
  const st = stateName(p.homeState) || p.homeState;
  return [p.homeCity?.trim(), st].filter(Boolean).join(", ") || DASH;
}

/** One labelled row: the building block of the profile card. */
function row(label: string, valueHtml: string): string {
  return `<tr>
<td width="150" valign="top" style="padding:9px 12px 9px 0;border-top:1px solid ${C.line};font-family:${MONO};font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${C.mute};">${esc(label)}</td>
<td valign="top" style="padding:9px 0;border-top:1px solid ${C.line};font-family:${SANS};font-size:15px;line-height:21px;color:${C.ink};">${valueHtml}</td>
</tr>`;
}

function sectionTitle(n: string, title: string): string {
  return `<tr><td colspan="2" style="padding:22px 0 8px 0;font-family:${MONO};font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${C.amberInk};font-weight:bold;">${esc(n)} &nbsp;·&nbsp; ${esc(title)}</td></tr>`;
}

function chips(items: readonly string[]): string {
  if (!items.length) return esc(DASH);
  return items
    .map(
      (i) =>
        `<span style="display:inline-block;margin:0 6px 6px 0;padding:4px 10px;background:${C.charcoal};color:${C.amber};font-family:${MONO};font-size:12px;letter-spacing:.5px;">${esc(i)}</span>`,
    )
    .join("");
}

function shell(opts: { preheader: string; inner: string; footer: string }): string {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(opts.preheader)}</title></head>
<body style="margin:0;padding:0;background:${C.paper};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.paper};">${esc(opts.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.paper};"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.white};border:1px solid ${C.line};">
${opts.inner}
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;"><tr><td style="padding:16px 4px;font-family:${SANS};font-size:12px;line-height:18px;color:${C.mute};">${opts.footer}</td></tr></table>
</td></tr></table></body></html>`;
}

function header(kicker: string, title: string, sub: string, isTest?: boolean): string {
  return `<tr><td style="background:${C.charcoal};border-top:4px solid ${C.amber};padding:26px 28px 24px 28px;">
<div style="font-family:${MONO};font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${C.amber};">${esc(kicker)}</div>
${isTest ? `<div style="margin-top:10px;display:inline-block;padding:3px 8px;border:1px solid ${C.amber};font-family:${MONO};font-size:11px;letter-spacing:1px;color:${C.amber};">TEST – PORTFOLIO BUILD · DO NOT CALL</div>` : ""}
<div style="margin-top:10px;font-family:Arial Narrow,Arial,Helvetica,sans-serif;font-size:30px;line-height:34px;font-weight:bold;text-transform:uppercase;color:${C.paper};">${esc(title)}</div>
<div style="margin-top:6px;font-family:${SANS};font-size:14px;line-height:20px;color:#A9B2BE;">${esc(sub)}</div>
</td></tr>`;
}

function btn(href: string, label: string, primary = true): string {
  return `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;font-family:${SANS};font-size:14px;font-weight:bold;text-decoration:none;${primary ? `background:${C.amber};color:${C.ink};` : `border:1px solid ${C.ink};color:${C.ink};`}">${esc(label)}</a>`;
}

/* -------------------------------------------------------------------- */
/* (a) Lead notification: the profile card                               */
/* -------------------------------------------------------------------- */

export function leadNotificationEmail(p: LeadProfile, meta: LeadMeta): Rendered {
  const equipmentList = p.equipment.join(", ");
  const carrier = p.company?.trim() || p.name;
  const subject = `${meta.isTest ? "[TEST] " : ""}New Dispatch Fit lead: ${p.name} · ${equipmentList}`;
  const fleetLine =
    p.operation === "Fleet" ? `Fleet${p.truckCount ? ` · ${p.truckCount} trucks` : ""}` : p.operation;
  const consentLine = `Yes · ${when(meta.consentAt)} · wording ${meta.consentVersion}`;
  const source = [meta.sourceUrl, meta.utm].filter(Boolean).join("  ");

  const inner = `
${header("New Dispatch Fit profile", carrier, `${p.name}${p.company?.trim() ? " · " + p.company.trim() : ""} · follow up within one business day`, meta.isTest)}
<tr><td style="padding:22px 28px 6px 28px;">
  <div style="font-family:${MONO};font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${C.mute};margin-bottom:8px;">Equipment</div>
  <div>${chips(p.equipment)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px;"><tr>
    ${stat("Operation", fleetLine)}${stat("Home base", homeBase(p))}${stat("Home time", p.homeTime)}
  </tr></table>
</td></tr>
<tr><td style="padding:0 28px 10px 28px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${sectionTitle("01", "Operation")}
${row("Operation", esc(p.operation))}
${p.operation === "Fleet" ? row("Truck count", esc(val(p.truckCount))) : ""}
${row("Authority", esc(val(p.authorityStatus)))}
${sectionTitle("02", "Home base")}
${row("State", esc(stateName(p.homeState) || p.homeState))}
${row("City", esc(val(p.homeCity)))}
${row("Deadhead", esc(p.deadhead))}
${sectionTitle("03", "Lanes")}
${row("Regions", esc(list(p.regions)))}
${row("Type of runs", esc(list(p.runTypes)))}
${row("Specific lanes", escBr(val(p.specificLanes)))}
${sectionTitle("04", "Preferences")}
${row("Home time", esc(p.homeTime))}
${row("Preferences", esc(list(p.preferences)))}
${row("Notes", escBr(val(p.notes)))}
${sectionTitle("05", "Contact")}
${row("Name", esc(p.name))}
${row("Company", esc(val(p.company)))}
${row("Phone", p.phone ? `<a href="${esc(telHref(p.phone))}" style="color:${C.ink};font-weight:bold;">${esc(p.phone)}</a>` : esc(DASH))}
${row("Email", `<a href="mailto:${esc(p.email)}" style="color:${C.ink};font-weight:bold;">${esc(p.email)}</a>`)}
${row("MC / USDOT", esc(val(p.mcOrUsdot)))}
${row("Prefers", esc(p.contactMethod))}
${row("Best time", esc(val(p.bestTime)))}
${sectionTitle("06", "Consent and source")}
${row("SMS / phone consent", esc(consentLine))}
${row("Source", esc(val(source)))}
${row("Submitted", esc(when(meta.submittedAt)))}
</table>
</td></tr>
<tr><td style="padding:8px 28px 26px 28px;">
${btn(`mailto:${p.email}`, "Reply by email")}${p.phone ? btn(telHref(p.phone), "Call " + p.phone, false) : ""}
</td></tr>`;

  const html = shell({
    preheader: `${p.name} · ${equipmentList} · ${homeBase(p)}`,
    inner,
    footer: "Sent by the Dispatch Fit form on the Techstersol Logistics site. Reply to this email to answer the carrier directly.",
  });

  const lines = [
    meta.isTest ? "TEST – PORTFOLIO BUILD. DO NOT CALL." : "",
    "New Dispatch Fit profile. Follow up within one business day.",
    "",
    `EQUIPMENT: ${equipmentList}`,
    `OPERATION: ${p.operation}`,
    ...(p.operation === "Fleet" ? [`TRUCK COUNT: ${val(p.truckCount)}`] : []),
    `AUTHORITY STATUS: ${val(p.authorityStatus)}`,
    `HOME STATE: ${stateName(p.homeState) || p.homeState}`,
    `HOME CITY: ${val(p.homeCity)}`,
    `DEADHEAD RANGE: ${p.deadhead}`,
    `REGIONS: ${list(p.regions)}`,
    `TYPE OF RUNS: ${list(p.runTypes)}`,
    `SPECIFIC LANES: ${val(p.specificLanes)}`,
    `HOME TIME: ${p.homeTime}`,
    `DISPATCH PREFERENCES: ${list(p.preferences)}`,
    `NOTES: ${val(p.notes)}`,
    `NAME: ${p.name}`,
    `COMPANY: ${val(p.company)}`,
    `PHONE: ${p.phone}`,
    `EMAIL: ${p.email}`,
    `MC / USDOT: ${val(p.mcOrUsdot)}`,
    `PREFERRED CONTACT METHOD: ${p.contactMethod}`,
    `BEST TIME TO REACH: ${val(p.bestTime)}`,
    `SMS/PHONE CONSENT: ${consentLine}`,
    `SOURCE: ${val(source)}`,
    `SUBMITTED: ${when(meta.submittedAt)}`,
  ].filter((l, i) => l !== "" || i > 0);
  return { subject, html, text: lines.join("\n") };
}

function stat(label: string, value: string): string {
  return `<td width="33%" valign="top" style="padding:10px 12px;background:${C.paper};border-right:2px solid ${C.white};">
<div style="font-family:${MONO};font-size:10px;letter-spacing:1px;text-transform:uppercase;color:${C.mute};">${esc(label)}</div>
<div style="margin-top:4px;font-family:${SANS};font-size:14px;line-height:18px;font-weight:bold;color:${C.ink};">${esc(value)}</div></td>`;
}

/* -------------------------------------------------------------------- */
/* (b) Contact message notification                                      */
/* -------------------------------------------------------------------- */

export function contactNotificationEmail(
  c: Omit<ContactInput, "website">,
  meta: { submittedAt: string; consentAt?: string; consentVersion?: string; isTest?: boolean },
): Rendered {
  const subject = `${meta.isTest ? "[TEST] " : ""}New contact message: ${c.name}${c.equipment ? " · " + c.equipment : ""}`;
  const consent = c.smsConsent
    ? `Yes · ${meta.consentAt ? when(meta.consentAt) : DASH} · wording ${meta.consentVersion ?? DASH}`
    : "Not given";
  const inner = `
${header("New contact message", c.name, c.company?.trim() || "Message from the contact form", meta.isTest)}
<tr><td style="padding:22px 28px 6px 28px;">
  <div style="font-family:${MONO};font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${C.mute};margin-bottom:8px;">Message</div>
  <div style="padding:14px 16px;background:${C.paper};border-left:4px solid ${C.amber};font-family:${SANS};font-size:15px;line-height:23px;color:${C.ink};">${escBr(c.message)}</div>
</td></tr>
<tr><td style="padding:0 28px 10px 28px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${sectionTitle("01", "Contact")}
${row("Name", esc(c.name))}
${row("Company", esc(val(c.company)))}
${row("Phone", `<a href="${esc(telHref(c.phone))}" style="color:${C.ink};font-weight:bold;">${esc(c.phone)}</a>`)}
${row("Email", `<a href="mailto:${esc(c.email)}" style="color:${C.ink};font-weight:bold;">${esc(c.email)}</a>`)}
${row("MC / USDOT", esc(val(c.mcOrUsdot)))}
${row("Equipment", esc(val(c.equipment)))}
${row("Prefers", esc(val(c.contactMethod)))}
${row("Text consent", esc(consent))}
${row("Submitted", esc(when(meta.submittedAt)))}
</table>
</td></tr>
<tr><td style="padding:8px 28px 26px 28px;">${btn(`mailto:${c.email}`, "Reply by email")}</td></tr>`;
  const html = shell({
    preheader: `${c.name}: ${c.message.slice(0, 90)}`,
    inner,
    footer: "Sent by the contact form on the Techstersol Logistics site. Reply to this email to answer directly.",
  });
  const text = [
    meta.isTest ? "TEST – PORTFOLIO BUILD. DO NOT CALL." : "",
    "New contact message.",
    "",
    `NAME: ${c.name}`,
    `COMPANY: ${val(c.company)}`,
    `PHONE: ${c.phone}`,
    `EMAIL: ${c.email}`,
    `MC / USDOT: ${val(c.mcOrUsdot)}`,
    `EQUIPMENT: ${val(c.equipment)}`,
    `PREFERRED CONTACT METHOD: ${val(c.contactMethod)}`,
    `TEXT CONSENT: ${consent}`,
    `SUBMITTED: ${when(meta.submittedAt)}`,
    "",
    "MESSAGE:",
    c.message,
  ]
    .filter((l, i) => l !== "" || i > 0)
    .join("\n");
  return { subject, html, text };
}

/* -------------------------------------------------------------------- */
/* (c) Carrier confirmation                                              */
/* -------------------------------------------------------------------- */

export function carrierConfirmationEmail(p: LeadProfile, settings: Settings): Rendered {
  const subject = `We got your Dispatch Fit profile | ${settings.companyName}`;
  const method = { "Phone call": "phone", "Text message": "text message", Email: "email" }[p.contactMethod];
  const summary: [string, string][] = [
    ["Equipment", p.equipment.join(", ")],
    ["Operation", p.operation === "Fleet" && p.truckCount ? `Fleet · ${p.truckCount} trucks` : p.operation],
    ["Home base", homeBase(p)],
    ["Lanes", list(p.regions)],
    ["Home time", p.homeTime],
    ["Contact", `${p.name} · ${p.phone} · ${p.email}`],
  ];
  const prep =
    "To speed things up, have these ready: your active MC/DOT authority, your certificate of insurance, a signed W-9, and a Notice of Assignment if you factor.";
  const fee = formatFee(settings);
  const footerLine = [settings.phone, settings.email, settings.address.trim()].filter(Boolean).join(" · ");

  const inner = `
${header("Dispatch Fit", "Profile received", "Thanks for sending it. Our team is reviewing it now.")}
<tr><td style="padding:24px 28px 8px 28px;font-family:${SANS};font-size:15px;line-height:24px;color:${C.ink};">
<p style="margin:0 0 14px 0;">Hi ${esc(p.name)},</p>
<p style="margin:0 0 14px 0;">Thanks for sending your Dispatch Fit profile. Our team is reviewing it now.</p>
<p style="margin:0 0 14px 0;">A dispatcher will reach out by <strong>${esc(method)}</strong> within one business day.</p>
<p style="margin:0 0 8px 0;">Here is what you sent:</p>
</td></tr>
<tr><td style="padding:0 28px 8px 28px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${summary.map(([l, v]) => row(l, esc(val(v)))).join("\n")}
</table></td></tr>
<tr><td style="padding:14px 28px 6px 28px;font-family:${SANS};font-size:15px;line-height:24px;color:${C.ink};">
<p style="margin:0 0 14px 0;">${esc(prep)}</p>
<p style="margin:0 0 14px 0;">${esc(fee)}</p>
<p style="margin:0 0 6px 0;">Need to change something? Reply to this email or call <a href="${esc(telHref(settings.phone))}" style="color:${C.ink};font-weight:bold;">${esc(settings.phone)}</a>.</p>
</td></tr>
<tr><td style="padding:10px 28px 26px 28px;">${btn(`mailto:${settings.email}`, "Reply to our team")}</td></tr>`;
  const html = shell({
    preheader: "We got your Dispatch Fit profile. A dispatcher will reach out within one business day.",
    inner,
    footer: `${esc(settings.companyName)}<br>${esc(footerLine)}`,
  });
  const text = [
    `Hi ${p.name},`,
    "",
    "Thanks for sending your Dispatch Fit profile. Our team is reviewing it now.",
    "",
    `A dispatcher will reach out by ${method} within one business day.`,
    "",
    "Here is what you sent:",
    ...summary.map(([l, v]) => `${l}: ${val(v)}`),
    "",
    prep,
    "",
    fee,
    "",
    `Need to change something? Reply to this email or call ${settings.phone}.`,
    "",
    settings.companyName,
    footerLine,
  ].join("\n");
  return { subject, html, text };
}
