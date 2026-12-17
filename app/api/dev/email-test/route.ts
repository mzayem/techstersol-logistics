import { NextRequest, NextResponse } from "next/server";
import { carrierConfirmationEmail, contactNotificationEmail, leadNotificationEmail, type LeadProfile } from "@/lib/email/templates";
import { renderProfilePdf } from "@/lib/email/card";
import { getMailConfig } from "@/lib/email/transport";
import { sendMail } from "@/lib/email/send";
import { submitContact } from "@/app/actions/contact";
import { getSettings } from "@/lib/settings";

/** Dev-only: GET /api/dev/email-test sends one of each email, only to ADMIN_NOTIFY_EMAIL. 404 in production. */
const lead: LeadProfile = {
  equipment: ["Dry Van", "Reefer"],
  operation: "Fleet",
  truckCount: "6–15",
  authorityStatus: "Active MC, 90+ days",
  homeState: "TX",
  homeCity: "Dallas",
  deadhead: "Up to 150 mi",
  regions: ["Texas & Gulf South", "Southeast & Florida"],
  runTypes: ["Regional", "Over the road"],
  specificLanes: "Dallas, TX to Atlanta, GA",
  homeTime: "Home on weekends",
  preferences: ["Prefer drop & hook"],
  notes: "TEST submission from the build. Please ignore.",
  name: "Test Carrier",
  company: "Test Freight LLC",
  phone: "(214) 506-0853",
  email: "test@example.com",
  mcOrUsdot: "MC-000000",
  contactMethod: "Phone call",
  bestTime: "Morning",
};

export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV === "production") return new NextResponse("Not found", { status: 404 });
  const to = getMailConfig().adminNotify;
  // ?real=contact runs the real contact server action (validation + notification to all recipients).
  if (req.nextUrl.searchParams.get("real") === "contact") {
    const res = await submitContact({
      name: "Test Carrier", company: "Test Freight LLC", email: to[0], phone: "(214) 506-0853",
      equipment: "Dry Van", mcOrUsdot: "MC-000000", contactMethod: "Email",
      message: "TEST message sent through the real contact form action. Please ignore.", smsConsent: false, website: "",
    });
    return NextResponse.json({ contactAction: res });
  }
  const settings = await getSettings();
  const now = new Date().toISOString();
  const pdf = await renderProfilePdf(lead, settings.companyName);
  const attachments = [{ filename: "dispatch-profile.pdf", content: pdf, contentType: "application/pdf" }];
  const results: Record<string, string> = {};
  const run = async (name: string, fn: () => Promise<void>) => {
    try { await fn(); results[name] = "sent"; } catch (e) { results[name] = `failed: ${(e as { code?: string }).code ?? (e as Error).name}`; }
  };
  await run("dispatch-fit lead notification (+PDF)", () =>
    sendMail({ to, fromName: `${settings.companyName} Dispatch Fit`, attachments, mail: leadNotificationEmail(lead, { submittedAt: now, consentAt: now, consentVersion: "test", sourceUrl: "/dispatch-fit", isTest: true }) }));
  await run("dispatch-fit carrier confirmation (+PDF)", () =>
    sendMail({ to, fromName: settings.companyName, attachments, mail: carrierConfirmationEmail(lead, settings) }));
  await run("contact form notification", () =>
    sendMail({ to, fromName: `${settings.companyName} Contact`, mail: contactNotificationEmail({ name: lead.name, company: lead.company, email: lead.email, phone: lead.phone, equipment: "Dry Van", mcOrUsdot: lead.mcOrUsdot, contactMethod: "Email", message: "TEST message from the build. Please ignore.", smsConsent: false }, { submittedAt: now, isTest: true }) }));
  return NextResponse.json({ results });
}
