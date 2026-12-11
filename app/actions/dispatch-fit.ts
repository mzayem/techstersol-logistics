"use server";

import { headers } from "next/headers";
import { fitSubmissionSchema, CONSENT_VERSION } from "@/lib/schemas/dispatch-fit";
import { getSettings } from "@/lib/settings";
import { carrierConfirmationEmail, leadNotificationEmail } from "@/lib/email/templates";
import { notifyRecipients, sendMail } from "@/lib/email/send";
import { renderProfilePdf } from "@/lib/email/card";
import { rateLimited } from "@/lib/rate-limit";
import type { ActionResult } from "./types";

const GENERIC = "Something went wrong on our end.";

export async function submitDispatchFit(input: unknown): Promise<ActionResult> {
  // Honeypot: bots fill "website". Pretend success, send nothing.
  const raw = input as { profile?: { website?: unknown } } | null;
  if (typeof raw?.profile?.website === "string" && raw.profile.website.length > 0) return { ok: true };

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(`fit:${ip}`)) {
    return { ok: false, message: "Too many submissions. Please wait a few minutes and try again." };
  }

  const parsed = fitSubmissionSchema.safeParse(input);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const i of parsed.error.issues) {
      const key = String(i.path[1] ?? i.path[0] ?? "form");
      errors[key] ??= i.message;
    }
    return { ok: false, errors };
  }

  const { profile, sourceUrl, utm } = parsed.data;
  const { consent: _c, website: _w, ...lead } = profile;
  void _c;
  void _w;
  const now = new Date().toISOString();
  const settings = await getSettings();

  // The profile card as a PDF with our logo. If rendering fails the emails still go out.
  let attachments: { filename: string; content: Buffer; contentType: string }[] | undefined;
  try {
    attachments = [{
      filename: "dispatch-profile.pdf",
      content: await renderProfilePdf(lead, settings.companyName),
      contentType: "application/pdf",
    }];
  } catch (e) {
    console.error("[dispatch-fit] profile pdf failed:", e instanceof Error ? e.message : "unknown");
  }

  try {
    await sendMail({
      to: notifyRecipients(settings),
      replyTo: lead.email,
      attachments,
      fromName: `${settings.companyName} Dispatch Fit`,
      mail: leadNotificationEmail(lead, {
        submittedAt: now,
        consentAt: now,
        consentVersion: CONSENT_VERSION,
        sourceUrl,
        utm,
      }),
    });
  } catch (e) {
    console.error("[dispatch-fit] notification email failed:", e instanceof Error ? e.name + " " + (e as { code?: string }).code : "unknown");
    return { ok: false, message: GENERIC };
  }

  // The carrier confirmation is best effort: the lead is already delivered.
  try {
    await sendMail({
      to: lead.email,
      replyTo: settings.email,
      attachments,
      fromName: settings.companyName,
      mail: carrierConfirmationEmail(lead, settings),
    });
  } catch (e) {
    console.error("[dispatch-fit] confirmation email failed:", e instanceof Error ? (e as { code?: string }).code : "unknown");
  }
  return { ok: true };
}
