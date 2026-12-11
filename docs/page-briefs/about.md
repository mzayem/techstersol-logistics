# Brief: About (`/about`) + 404

Placeholders: [Company] = Techstersol Logistics.

## /about
**SEO title:** About Techstersol Logistics | Carrier-First Truck Dispatch
**Meta description:** Techstersol Logistics is a carrier-first truck dispatch service. Your truck, your rules: no forced dispatch, honest rates and paperwork handled. Lower 48.

### Hero
- Heading: Dispatch that works for the driver
- Intro: Techstersol Logistics exists to take the phone calls, the packets and the paperwork off your plate. You keep control of your truck and your week.

### Mission
- Eyebrow: Our mission · Heading: Your truck. Your rules.
- P1: You own the authority, the equipment and the risk. That is why you should make the final call. We put load options in front of you and explain our reasoning. You approve, counter or pass.
- P2: We think a dispatcher earns a fee by saving you time and pushing for better rates. We do that through negotiation, planning and follow-through. We never touch your freight money. You are paid directly by the broker or factoring company.
- Dispatch desk: 1. **Lane strategy** — We learn where you like to run and where you want to be home. Then we plan loads that fit. 2. **Driver approval** — Every rate, lane and schedule goes to you first. No forced dispatch. 3. **Back-office freedom** — Setup packets, rate confirmations, invoices and BOLs are handled for you.

### Values: Carrier first
Heading: Carrier first
- **No forced dispatch.** You approve every rate, lane and schedule.
- **Rate negotiation.** We counter instead of taking posted rates.
- **A dedicated dispatcher.** One person who knows your habits and home-time needs.
- **Paperwork handled.** Packets, COIs, rate cons, invoices and BOLs.
- **Factoring and fast-pay support.** Clean paperwork sent promptly to your factoring company.
- **Detention, layover and TONU.** We pursue what brokers owe you.

### Where we dispatch
Heading: Where we dispatch · Intro: We dispatch across the lower 48. These are the regions our carriers run most, and the freight that moves through them.
(Region data in `lib/regions.ts`; must match Dispatch Fit step 4 and the lane map.)
- **Midwest Corridor** — Manufacturing, agriculture and distribution freight moves in every direction through the heartland. Many lanes here connect the coasts, so plan around where you want to end up. Cities: Chicago, Indianapolis, Columbus, Kansas City
- **Texas & Gulf South** — Energy, petrochemical and consumer freight moves through ports and large distribution hubs. Heat, distance and port schedules all matter here. Cities: Dallas, Houston, San Antonio, New Orleans
- **Southeast & Florida** — Retail, food and building-supply freight moves through busy distribution centers and ports. Florida lanes often need extra planning for backhauls. Cities: Atlanta, Jacksonville, Miami, Charlotte
- **Northeast Corridor** — Dense markets, tight delivery windows and heavy traffic define freight here. Appointment times and tolls deserve extra attention. Cities: New York, Newark, Philadelphia, Boston
- **West Coast & Rockies** — Port, produce and manufactured goods move long distances across mountain and desert routes. Weather and fuel costs shape the plan. Cities: Los Angeles, Phoenix, Denver, Seattle
- **Also:** Anywhere in the lower 48

### Closing CTA
- Heading: See if we fit your operation
- Text: Tell us about your truck, your lanes and your home time. Start Dispatch Fit and we will take it from there.
- Button: Find your dispatch fit

(Requirement also lists a shared "Next exit" final CTA on inner pages; About uses its own closing CTA above instead.)

## 404 (not-found.tsx)
**SEO title:** Page Not Found | Techstersol Logistics
**Meta description:** This page is off the map. Head back home or start Dispatch Fit with Techstersol Logistics.
- Mile-marker label: Wrong exit (render as "WRONG EXIT" if the label style is uppercase)
- Heading: Page not found
- Line: This road does not lead anywhere. Let’s get you back on route.
- Primary button: Back to home (/) · Secondary: Find your dispatch fit (/dispatch-fit)
- Send `noindex`.

## Conflicts
- C11 About has no invented stats/testimonials. Region descriptions are generalizations the requirements flag for fact-check by someone who knows the lanes; keep as is but list in launch checklist.
- C12 Mission P2 "honest rates" (meta) and "We never touch your freight money" are policy claims; fine if true, owner to confirm.
