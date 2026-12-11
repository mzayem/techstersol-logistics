import { cache } from "react";
import { z } from "zod";

export const settingsSchema = z.object({
  companyName: z.string().min(1),
  parentName: z.string().min(1),
  tagline: z.string(),
  email: z.string().email(),
  notificationRecipients: z.array(z.string().email()).min(1),
  phone: z.string().min(1),
  phoneIsPlaceholder: z.boolean(),
  languages: z.array(z.string()),
  hours: z.string(),
  mcNumber: z.string(),
  usdotNumber: z.string(),
  address: z.string(),
  feeMode: z.enum(["hidden", "shown"]),
  feeValue: z.string(),
  showLaneRates: z.boolean(),
  siteUrl: z.string().url(),
});

export type Settings = z.infer<typeof settingsSchema>;

const SEED: Settings = {
  companyName: "Techstersol Logistics",
  parentName: "Techstersol",
  tagline: "Truck dispatch for owner-operators and small fleets",
  email: "info@logistics.techstersol.com",
  notificationRecipients: [
    "logistics@techstersol.com",
    "info@logistics.techstersol.com",
  ],
  phone: "+1 (555) 010-0199",
  phoneIsPlaceholder: true,
  languages: ["en", "pa", "hi", "ur"],
  hours: "Mon-Fri, 8am-6pm CT (placeholder)",
  mcNumber: "",
  usdotNumber: "",
  address: "",
  feeMode: "hidden",
  feeValue: "",
  showLaneRates: false,
  siteUrl: "https://logistics.techstersol.com",
};

/**
 * Single read path for business settings. Phase 5 swaps the body for a DB
 * read (parse with settingsSchema, fall back to SEED); callers do not change.
 */
export const getSettings = cache(async (): Promise<Settings> => {
  const settings = settingsSchema.parse(SEED);
  if (settings.phoneIsPlaceholder && process.env.NODE_ENV !== "production") {
    console.warn(
      "[settings] phoneIsPlaceholder is true: replace the phone number before launch (see TODO_CONTENT.md).",
    );
  }
  return settings;
});

/** tel: href with digits only (keeps a leading +). */
export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}

export const HIDDEN_FEE_TEXT =
  "Our fee is explained in writing in your dispatch agreement before you sign. No hidden charges.";

/** Fee wording safe to print anywhere (honours feeMode). */
export function formatFee(settings: Settings): string {
  if (settings.feeMode === "shown" && settings.feeValue.trim()) {
    return `Our fee is ${settings.feeValue.trim()} of gross load value.`;
  }
  return HIDDEN_FEE_TEXT;
}

/** Contact rows for footer / contact page. Empty MC, USDOT, address omitted. */
export function contactLines(
  settings: Settings,
): { label: string; value: string; href?: string }[] {
  const rows: { label: string; value: string; href?: string }[] = [
    { label: "Phone", value: settings.phone, href: telHref(settings.phone) },
    { label: "Email", value: settings.email, href: `mailto:${settings.email}` },
  ];
  if (settings.address.trim())
    rows.push({ label: "Office", value: settings.address.trim() });
  if (settings.hours.trim())
    rows.push({ label: "Hours", value: settings.hours.trim() });
  if (settings.mcNumber.trim())
    rows.push({ label: "MC", value: settings.mcNumber.trim() });
  if (settings.usdotNumber.trim())
    rows.push({ label: "USDOT", value: settings.usdotNumber.trim() });
  return rows;
}

/** "MC 123456 · USDOT 654321", or "" when both empty. */
export function authorityLine(settings: Settings): string {
  return [
    settings.mcNumber.trim() && `MC ${settings.mcNumber.trim()}`,
    settings.usdotNumber.trim() && `USDOT ${settings.usdotNumber.trim()}`,
  ]
    .filter(Boolean)
    .join(" · ");
}
