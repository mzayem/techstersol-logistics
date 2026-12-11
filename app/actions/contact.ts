"use server";

import { headers } from "next/headers";
import { contactSchema, SMS_CONSENT_VERSION } from "@/lib/schemas/contact";
import { getSettings } from "@/lib/settings";
import { contactNotificationEmail } from "@/lib/email/templates";
import { notifyRecipients, sendMail } from "@/lib/email/send";
import { rateLimited } from "@/lib/rate-limit";
import type { ActionResult } from "./types";

export async function submitContact(input: unknown): Promise<ActionResult> {
  const raw = input as { website?: unknown } | null;
  if (typeof raw?.website === "string" && raw.website.length > 0) return { ok: true };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(`contact:${ip}`)) {
    return { ok: false, message: "Too many messages. Please wait a few minutes and try again." };
  }

  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) errors[String(i.path[0] ?? "form")] ??= i.message;
    return { ok: false, errors };
  }

  const { website: _w, ...c } = parsed.data;
  void _w;
  const now = new Date().toISOString();
  const settings = await getSettings();
  try {
    await sendMail({
      to: notifyRecipients(settings),
      replyTo: c.email,
      fromName: `${settings.companyName} Contact`,
      mail: contactNotificationEmail(c, { submittedAt: now, consentAt: now, consentVersion: SMS_CONSENT_VERSION }),
    });
  } catch (e) {
    console.error("[contact] notification email failed:", e instanceof Error ? (e as { code?: string }).code : "unknown");
    return { ok: false, message: "Something went wrong on our end." };
  }
  return { ok: true };
}
