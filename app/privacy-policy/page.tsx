import type { Metadata } from "next";
import { social } from "@/lib/seo";
import { PageHero } from "@/components/ui";
import { LegalDoc, type LegalSection } from "@/components/legal";
import { getSettings, telHref } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy. How Techstersol Logistics collects and uses information from our website and forms.",
  alternates: { canonical: "/privacy-policy" },
  ...social("Privacy Policy", "Privacy Policy. How Techstersol Logistics collects and uses information from our website and forms.", "/privacy-policy"),
};

// Static publish date (no new Date() under Cache Components). Update on each revision.
const UPDATED = "December 12, 2026";

export default async function PrivacyPage() {
  const s = await getSettings();
  const showDraft = process.env.NODE_ENV !== "production";
  // Attorney review items (TCPA wording, retention periods, state rights, cookie/analytics list)
  // are tracked in TODO_CONTENT.md and intentionally not rendered publicly.
  const sections: LegalSection[] = [
    { heading: "Who we are", body: <p>{s.companyName} (“we”, “us”) provides truck dispatch services. This policy explains what we collect through our website and forms, and what we do with it. Contact details are at the bottom.</p> },
    { heading: "What we collect", body: <p>When you use Dispatch Fit or the contact form, we collect your name, company, phone, email, MC or USDOT number, equipment, home base, lanes, home time, preferences, notes, and your preferred contact method and time. We also collect basic usage data such as pages visited and device type.</p> },
    { heading: "How we use it", body: <p>We use your information to review your profile, contact you about dispatch, answer your questions, and improve our website and services. We don’t use it for anything unrelated.</p> },
    { heading: "Phone, text and email consent", body: <p>When you check the consent box, you agree that we may contact you by phone, text and email about dispatch services. Message and data rates may apply. You can reply STOP to texts or ask us to stop at any time.</p> },
    { heading: "Sharing", body: <p>We don’t sell your personal information. We share it only with service providers that help us run our business, such as email, form, hosting and analytics providers, and when the law requires it. If we later set up a broker or factoring company on your behalf, we share only what is needed, and only with your approval.</p> },
    { heading: "Retention", body: <p>We keep your information as long as needed to respond to you, provide services and meet legal obligations.</p> },
    { heading: "Security", body: <p>We use reasonable safeguards to protect your information. No website or system is completely secure, so we can’t guarantee absolute security.</p> },
    { heading: "Your choices and rights", body: <p>You can ask to see, correct or delete your information, and you can opt out of marketing messages at any time. Depending on your state, you may have additional rights.</p> },
    { heading: "Cookies and analytics", body: <p>We use cookies and similar tools to make the site work and to understand how it is used. You can block or delete cookies in your browser settings.</p> },
    { heading: "Children", body: <p>Our services are for businesses and professional drivers. We don’t knowingly collect information from anyone under 18.</p> },
    { heading: "Changes to this policy", body: <p>We may update this policy. We’ll post the new version here with an updated date.</p> },
    {
      heading: "Contact us",
      body: (
        <p>
          Questions or requests:{" "}
          <a className="underline" href={`mailto:${s.email}`}>{s.email}</a> ·{" "}
          <a className="underline" href={telHref(s.phone)}>{s.phone}</a>
          {s.address.trim() && <> · {s.address.trim()}</>}
        </p>
      ),
    },
  ];
  return (
    <>
      <PageHero label="Legal" title="Privacy Policy" crumbs={[{ label: "Privacy Policy" }]} />
      <LegalDoc
        updated={UPDATED}
        sections={sections}
        draftBanner={showDraft ? "Draft — have this reviewed by a lawyer before publishing. (Shown in development only.)" : undefined}
      />
    </>
  );
}
