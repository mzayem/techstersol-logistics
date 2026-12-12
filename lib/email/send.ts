import { getMailConfig, getTransport } from "./transport";
import type { Rendered } from "./templates";
import type { Settings } from "@/lib/settings";

/** Admin addresses plus settings recipients, case-insensitively de-duplicated. */
export function notifyRecipients(settings: Settings): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const a of [...getMailConfig().adminNotify, ...settings.notificationRecipients]) {
    const k = a.trim().toLowerCase();
    if (k && !seen.has(k)) {
      seen.add(k);
      out.push(a.trim());
    }
  }
  return out;
}

export async function sendMail(opts: {
  to: string | string[];
  replyTo?: string;
  mail: Rendered;
  fromName: string;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
}): Promise<void> {
  const c = getMailConfig();
  await getTransport().sendMail({
    from: { name: opts.fromName, address: c.account },
    to: opts.to,
    replyTo: opts.replyTo,
    subject: opts.mail.subject,
    html: opts.mail.html,
    text: opts.mail.text,
    attachments: opts.attachments,
  });
}
