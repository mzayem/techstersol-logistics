import { NextRequest, NextResponse } from "next/server";
import { carrierConfirmationEmail, contactNotificationEmail, leadNotificationEmail, type LeadProfile } from "@/lib/email/templates";
import { renderProfilePdf } from "@/lib/email/card";
import { getSettings } from "@/lib/settings";

/** Dev-only: GET /api/dev/email-preview?t=lead|contact|confirm|pdf[&format=text]. 404 in production. */
const sample: LeadProfile = {
  equipment: ["Dry Van", "Reefer"],
  operation: "Fleet",
  truckCount: "6–15",
  authorityStatus: "Active MC, 90+ days",
  homeState: "TX",
  homeCity: "Dallas",
  deadhead: "Up to 150 mi",
  regions: ["Texas & Gulf South", "Southeast & Florida"],
  runTypes: ["Regional", "Over the road"],
  specificLanes: "Dallas, TX to Atlanta, GA and back <script>alert(1)</script>",
  homeTime: "Home on weekends",
  preferences: ["Prefer drop & hook", "Open to weekend runs"],
  notes: "No NYC deliveries.\nNeed to be home Thursday nights.",
  name: "Sample Carrier",
  company: "Sample Freight LLC",
  phone: "(555) 010-0123",
  email: "sample@example.com",
  mcOrUsdot: "MC-123456",
  contactMethod: "Phone call",
  bestTime: "Morning",
};
const at = "2026-01-15T16:30:00.000Z";

export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV === "production") return new NextResponse("Not found", { status: 404 });
  const t = req.nextUrl.searchParams.get("t") ?? "lead";
  const settings = await getSettings();
  if (t === "pdf") {
    const pdf = await renderProfilePdf(sample, settings.companyName);
    return new NextResponse(new Uint8Array(pdf), { headers: { "content-type": "application/pdf" } });
  }
  const mail =
    t === "contact"
      ? contactNotificationEmail(
          { name: sample.name, company: sample.company, email: sample.email, phone: sample.phone, equipment: "Dry Van", mcOrUsdot: sample.mcOrUsdot, contactMethod: "Email", message: "I run a dry van out of Ohio.\nHow does the fee work?", smsConsent: false },
          { submittedAt: at, isTest: true },
        )
      : t === "confirm"
        ? carrierConfirmationEmail(sample, settings)
        : leadNotificationEmail(sample, { submittedAt: at, consentAt: at, consentVersion: "test", sourceUrl: "/dispatch-fit?equipment=dry-van", utm: "utm_source=test", isTest: true });
  if (req.nextUrl.searchParams.get("format") === "text") {
    return new NextResponse(`${mail.subject}\n\n${mail.text}`, { headers: { "content-type": "text/plain; charset=utf-8" } });
  }
  return new NextResponse(mail.html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
