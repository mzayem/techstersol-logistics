# Brief: Contact, FAQ, Privacy, Terms/SMS/Thank-you, shared CTA

Placeholders: [Company] = Techstersol Logistics; {phone} {email} {address} from `getSettings()`.

## /contact
**SEO title:** Contact the Dispatch Desk | Techstersol Logistics
**Meta description:** Call, email or send a message to the Techstersol Logistics dispatch desk. We reply within one business day. Or start with Dispatch Fit and skip the back and forth.
- Breadcrumb: Home / Contact · Eyebrow: Contact · Heading: Talk to the dispatch desk.
- Intro: Questions about dispatch, pricing or getting started? Send us a message or call. Our team replies within one business day.
- Block "Reach the dispatch desk": Phone {phone} (tel link) · Email {email} (mailto) · Office {address} (omit if empty). Optional hours from settings.
- Card "Faster route": Tell us your equipment, lanes and home time in about 2 minutes, and your dispatcher starts with the full picture. Button: Start with Dispatch Fit
- Form heading: Send us a message. Fields: Your name (req) · Company (opt) · Email (req) · Phone (req) · Equipment (opt select: Dry Van / Reefer / Flatbed & Step Deck / Power Only / Box Truck / Hotshot) · MC or USDOT (opt, placeholder e.g. MC-123456) · Preferred contact method (opt: Phone call / Text message / Email) · How can we help? (req textarea, placeholder: e.g. I run a dry van out of Ohio and want to know how your fee works.) · Website (hidden honeypot).
- Button: Send message
- Privacy note: We use your details only to reply to you. See our Privacy Policy. (link /privacy-policy)
- Success: Message sent. Thanks. Our team will reply within one business day.
- Error: We couldn’t send your message. Please try again, or contact us at {phone} or {email}.
- Validation: Name: Enter your name. · Email: Enter a valid email address, like name@example.com. · Phone: Enter a valid US phone number, like (555) 123-4567. · Message: Tell us how we can help. · Contact method (phone/text chosen, phone empty): Add a phone number so we can reach you that way.
- Gap: source has no SMS consent checkbox on contact form but privacy policy says consent comes from both forms (C15). Proposed: add the same consent wording as Dispatch Fit when "Text message" is chosen.

## /faq
**SEO title:** Truck Dispatch FAQ: Pay, Fees & Setup | Techstersol Logistics
**Meta description:** Straight answers on documents, new MC authorities, rates, paperwork, pay and cost. How Techstersol Logistics dispatches owner-operators and fleets in the lower 48.
- Breadcrumb: Home / FAQ · Eyebrow: FAQ · Heading: Straight answers about dispatch.
- Intro: How we work, what we need from you, and how you get paid. If your question isn’t here, ask us.
- Block "Still have a question?": Call, email or send a message. We reply within one business day. Button: Contact us
- Accordion, 4 groups (data = `lib/faq.ts`, answers rendered through `resolveFeeText`). Add FAQPage JSON-LD.
**Getting started**
1. What documents do I need to get started? — You need active MC/DOT authority, a certificate of insurance, and a signed W-9. Brokers commonly require $1M auto liability and $100K cargo coverage. If you use a factoring company, we also need your Notice of Assignment. With these in hand, we can submit broker setup packets and request COIs for you.
2. Do you work with new MC authorities (under 90 days)? — Yes. Some brokers require 90 days of active authority. Many don’t. We focus on the brokers that work with new MC authorities, so you can start moving freight sooner. Expect a smaller pool of brokers at first. It grows as your authority ages and your record builds.
3. Do you work with owner-operators and fleets? — Yes, both. We dispatch single-truck owner-operators and small and mid-size fleets. You need your own MC/DOT authority. We cover the lower 48 states. Fleets get dispatchers who learn each truck’s lanes and home time. Tell us your setup in Dispatch Fit and we’ll match you with the right dispatcher.
4. What equipment do you dispatch? — We dispatch dry van, reefer, flatbed and step deck, power only, 26′ box truck (CDL and non-CDL), and hotshot. If you run more than one type, tell us. We can plan around each truck. If your equipment isn’t on the list, contact us and ask.
**How dispatch works**
5. Do you ever practice forced dispatch? — No. We never force a load on you. We present options, and you decide. Every rate confirmation needs your approval before we book anything. If a load doesn’t fit your lane, your home time or your numbers, you pass, and that’s the end of it. It’s your truck and your authority.
6. How do you negotiate rates? — We negotiate using lane trends, broker reputation and how urgent the freight is. We push for a fair rate, not just a fast yes. We can’t promise a specific rate or earnings, because the market moves. You see the rate and the terms before you approve anything.
7. Will you handle broker setup and paperwork? — Yes. We handle broker setup packets, COI requests, rate confirmations, invoicing and BOL processing. That takes the admin off your day so you can drive and rest. You still approve each load. You keep copies of everything that goes out under your name.
8. What about detention, layover and TONU? — We document detention, layover and TONU (truck order not used), and we pursue them from the broker. Keep your timestamps and tell us when something goes wrong. We build the paper trail and make the claim. We can’t promise every request is paid, but we don’t let it slide.
**Pay & pricing**
9. How and when do I get paid for the freight I deliver? — The broker or your factoring company pays you directly. We never touch your freight money. Timing depends on the broker’s payment terms, or on your factoring agreement if you factor. We handle invoicing and BOL submission so the clock starts as soon as the delivery is documented.
10. What does dispatch cost? — **[CONFLICT C2]** Source: "Our fee is [fee %] of gross load value. The exact percentage depends on your equipment and weekly volume. We explain it up front in a written dispatch agreement, before you commit to anything. No surprise charges. Read it, ask questions, and sign only when it makes sense for you." When fee hidden use: Our fee is explained in writing in your dispatch agreement before you sign. No hidden charges. We explain it up front in a written dispatch agreement, before you commit to anything. No surprise charges. Read it, ask questions, and sign only when it makes sense for you. (Do not keep "depends on equipment and weekly volume": it implies a variable fee.) If feeMode is "shown", `formatFee` prints "Our fee is {feeValue} of gross load value."
**Dispatch Fit**
11. What happens after I send my Dispatch Fit profile? — Our team reviews your profile. A dispatcher then reaches out by your preferred contact method within one business day. You talk through equipment, lanes and home time. If it’s a fit, we send a written dispatch agreement. Nothing starts until you approve it.
- Also-shown map: Home preview = Q1, Q2, Q5, Q9, Q10 (in that order); Dispatch Fit mini-FAQ = Q1, Q2, Q11 (different wording, see dispatch-fit.md).

## /privacy-policy
Banner (visible in draft): Draft — have this reviewed by a lawyer before publishing.
**SEO title:** Privacy Policy | Techstersol Logistics (no source SEO; proposed) · **Meta:** Privacy Policy. How Techstersol Logistics collects and uses information from our website and forms. (proposed) · robots index ok.
- Title: Privacy Policy · Last updated: [date] (use real publish date)
- **Who we are.** Techstersol Logistics (“we”, “us”) provides truck dispatch services. This policy explains what we collect through our website and forms, and what we do with it. Contact details are at the bottom.
- **What we collect.** When you use Dispatch Fit or the contact form, we collect your name, company, phone, email, MC or USDOT number, equipment, home base, lanes, home time, preferences, notes, and your preferred contact method and time. We also collect basic usage data such as pages visited and device type.
- **How we use it.** We use your information to review your profile, contact you about dispatch, answer your questions, and improve our website and services. We don’t use it for anything unrelated.
- **Phone, text and email consent.** When you check the consent box, you agree that we may contact you by phone, text and email about dispatch services. Message and data rates may apply. You can reply STOP to texts or ask us to stop at any time. [Lawyer: confirm carrier and TCPA requirements and message frequency wording.]
- **Sharing.** We don’t sell your personal information. We share it only with service providers that help us run our business, such as email, form, hosting and analytics providers, and when the law requires it. If we later set up a broker or factoring company on your behalf, we share only what is needed, and only with your approval.
- **Retention.** We keep your information as long as needed to respond to you, provide services and meet legal obligations. [Lawyer: set retention periods.]
- **Security.** We use reasonable safeguards to protect your information. No website or system is completely secure, so we can’t guarantee absolute security.
- **Your choices and rights.** You can ask to see, correct or delete your information, and you can opt out of marketing messages at any time. Depending on your state, you may have additional rights. [Lawyer: add state-specific disclosures, e.g. CCPA.]
- **Cookies and analytics.** We use cookies and similar tools to make the site work and to understand how it is used. You can block or delete cookies in your browser settings. [Lawyer: list analytics tools; add banner if needed.]
- **Children.** Our services are for businesses and professional drivers. We don’t knowingly collect information from anyone under 18.
- **Changes to this policy.** We may update this policy. We’ll post the new version here with an updated date.
- **Contact us.** Questions or requests: {email} · {phone} · {address}.
- Bracketed [Lawyer: ...] notes must not render on the public page unless the page is flagged draft; keep them in HTML comments or a dev-only banner (C16).

## Routes the source does NOT cover
- **Terms of service**, **SMS consent page**, **thank-you pages**: NOT in the requirements or Website copy, and not in the 14-route sitemap. Dispatch Fit and contact success are inline states, not routes. If wanted, copy must be written (flag to owner); do not invent legal text.
- /admin and /admin/login exist per requirements but are outside the 14 public pages.

## Shared final CTA (inner pages: services, details, about optional, faq, contact)
- Label: Next exit · Heading: Ready to run with a dispatcher who works for you?
- Sentence: Tell us your equipment, lanes and home time. It takes about 2 minutes.
- Button: Start with Dispatch Fit · Phone: {phone} · Email: {email}
(Home uses its own: "Ready to run your own lanes with backup?")

## Conflicts
- C2 fee statement (FAQ 10). C15 contact form lacks SMS consent. C16 lawyer placeholders. C17 privacy SEO title/meta not in source.
