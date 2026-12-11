# Brief: Home (`/`)

Placeholder map: [Company] = Techstersol Logistics. {phone} {email} {address} {mc} {usdot} {year} come from `getSettings()` (`lib/settings.ts`; helpers `telHref`, `contactLines`, `authorityLine`, `formatFee`). Omit empty MC/USDOT/address. Equipment data: `lib/equipment.ts`. FAQ data: `lib/faq.ts`. Hot lanes: `lib/hot-lanes.seed.ts`. Languages: `lib/languages.ts`. Never print invented stats, testimonials or fee numbers.

NOTE: BUILD_PROMPT.md was NOT found in the repo, so section 3.3 order below is the manager's reconstruction (source's 9 sections + 2 new). Confirm before build.

**SEO title:** Truck Dispatch Service for Owner-Operators | Techstersol Logistics
**Meta description:** Dedicated truck dispatch for owner-operators and small fleets. No forced dispatch, rate negotiation and paperwork handled. Lower 48. Find your fit.

## Global elements (header/footer/shell)
- Header button: Find your fit (-> /dispatch-fit)
- Mobile menu labels: Home · Services · About · FAQ · Contact · Find your dispatch fit
- Footer one-liner: Techstersol Logistics is a truck dispatch service for owner-operators and small fleets with their own authority, running the lower 48.
- Footer copyright: © {year} Techstersol Logistics. All rights reserved. {mc} · {usdot}

## Section order (11)
1 Hero · 2 01 Who we are · 3 02 Services · 4 Hot lanes this week (NEW) · 5 03 Spec sheet · 6 04 How it works · 7 05 Why us · 8 Dispatch in your language (NEW) · 9 06 Dispatch Fit · 10 07 FAQ preview · 11 Final CTA.
(Numbered labels in the source stay 01-07; the two new sections carry no number or use a plain label.)

## 1. Hero
- Mile-marker label: Mile 001
- Eyebrow: Truck dispatch for carriers with their own authority
- Headline (3 lines): Your truck. / Your lanes. / Your call.
- Subtext: Techstersol Logistics finds loads, negotiates rates and handles the paperwork. You approve every load before it moves. Dispatch for owner-operators and small fleets across the lower 48.
- Primary button: Find your dispatch fit (scrolls to form section)
- Secondary button: Explore services (/services)
- Trust chips: No forced dispatch · Direct broker setup · Paperwork handled

## 2. 01 · Who we are
- Label: 01 · Who we are
- Heading: Dispatch built around the driver
- P1: You know the grind. Fuel eats the margin. Brokers post low-ball rates and hope you take them. Empty miles pile up between loads. Then the paperwork starts, and it follows you home.
- P2: We take on the part of the job that happens on the phone and at the keyboard. You keep the part that happens on the road. We bring you options, you decide, and nothing is booked without your approval.
- Pull-quote: “A dispatcher works for the driver. Never the other way around.”
- Link: More about Techstersol Logistics (/about)
- Side panel title: Dispatch desk
  1. **Lane strategy** — We learn where you like to run and where you want to be home. Then we plan loads that fit, instead of chasing whatever is posted.
  2. **Driver approval** — Every rate, lane and schedule goes to you first. You say yes, counter or pass. There is no forced dispatch.
  3. **Back-office freedom** — Setup packets, rate confirmations, invoices and BOLs are our job. You get your evenings back.

## 3. 02 · Services
- Label: 02 · Services
- Heading: Dispatch for the equipment you run
- Intro: Six equipment types, one approach: find the load, negotiate the rate, handle the paperwork.
- Cards (number, title, spec line, description; link to /services/[slug]):
  1. Dry Van — 53′ enclosed dry van — Steady freight and wide lane options, with rates negotiated on every load instead of accepted as posted.
  2. Reefer — 53′ temperature-controlled reefer — Temperature-sensitive freight matched to your schedule, with detention and delays documented and pursued.
  3. Flatbed & Step Deck — 48′/53′ flatbed & step deck — Open-deck loads matched to your trailer, with the right brokers and the details checked before you commit.
  4. Power Only — Tractor only (bobtail) — Drop-and-hook and trailer-pool work for drivers who bring the tractor, with pickup details confirmed up front.
  5. Box Truck — 26′ straight truck, CDL or non-CDL — Local, regional and expedited freight for straight trucks, planned around your route and your home time.
  6. Hotshot — Class 3–5 dually + 40′ gooseneck — Time-sensitive and smaller-lot freight, booked with rates that account for your equipment and your costs.

## 4. Hot lanes this week (NEW, not in source copy)
Source has no copy. Proposed (needs sign-off): Label "Hot lanes this week"; Heading "Where freight is moving"; Intro "Sample lanes our dispatchers watch. Rates are never shown here; you see the rate and terms before you approve any load."
- Data: `lib/hot-lanes.seed.ts` (origin → destination, equipment badge, note). Rows are `isSample: true`: show a visible "Sample lanes" tag. No rates (`showLaneRates` false), no volumes, no dates implying live data.
- Each row links to `/dispatch-fit?equipment={equipment slug}`; use button text "Find your fit".
- Seed rows: Chicago, IL → Atlanta, GA (dry-van) Consumer goods, steady weekly volume. · Dallas, TX → Houston, TX (dry-van) Short Texas Triangle run, easy reloads. · Fresno, CA → Chicago, IL (reefer) Produce out of the Central Valley. · Miami, FL → Newark, NJ (reefer) Florida to Northeast, plan the backhaul early. · Pittsburgh, PA → Houston, TX (flatbed) Steel and machinery to the Gulf Coast. · Midland, TX → Denver, CO (hotshot) Oilfield and rush freight.

## 5. 03 · Spec sheet
- Label: 03 · Spec sheet
- Heading: Know your rig before you book
- Intro: Compare trailer length, weight and cargo by equipment type, so you can see what fits your truck.
- Interactive tabs, one per equipment (title, description, payload, capacity, typical freight, common corridors, insurance) from `lib/equipment.ts`.
- Disclaimer: Figures are industry-typical and vary by truck, trailer and broker. Always confirm limits for your own equipment.
- Primary button: Put this rig to work (-> /dispatch-fit?equipment=[slug])
- Detail link: [Equipment] details (-> /services/[slug])

## 6. 04 · How it works
- Label: 04 · How it works
- Heading: Four steps from packet to pickup
- Intro: No long contracts to decode and no guesswork. Here is how we get you moving.
- Step 1 — Submit your carrier packet. Send your authority, insurance and tax documents. We check them and get you ready for broker setup.
- Step 2 — Review the dispatch agreement. Read the terms, ask questions and sign when you are comfortable. **[CONFLICT C1]** Source adds "Our fee is a percentage of gross load value." Use: Our fee is explained in writing in your dispatch agreement before you sign. No hidden charges.
- Step 3 — Strategy and lane call. Talk with your dispatcher about your target weekly gross, operating states, home time and equipment.
- Step 4 — Hit the road. Your dispatcher sends load options. You approve, pick up, deliver and get paid.
- Checklist card heading: Carrier packet checklist
  1. **Active MC/DOT authority** — Your authority must be active and in good standing.
  2. **Certificate of insurance** — Brokers commonly require $1,000,000 auto liability and $100,000 cargo.
  3. **Signed, current W-9** — Brokers and factoring companies need it on file.
  4. **Notice of Assignment** — Only if you factor. Your factoring company provides it.
- Buttons: Start with Dispatch Fit (/dispatch-fit) · Contact us (/contact)

## 7. 05 · Why us
- Label: 05 · Why us
- Heading: Why carriers dispatch with Techstersol Logistics
- Intro: Dispatch should make your week easier and your decisions clearer. Here is what that looks like.
- Cards:
  1. **No forced dispatch.** You approve every rate, lane and schedule. If a load does not fit, you pass and we keep looking.
  2. **Rate negotiation.** We counter instead of accepting posted load-board rates. We weigh lane trends, broker reputation and how urgent the freight is.
  3. **A dedicated dispatcher.** You work with one person who learns your habits, home-time needs and preferred lanes. You are not starting over on every call.
  4. **Paperwork handled.** We take care of broker setup packets, certificate of insurance requests, rate confirmations, invoicing and BOL processing. You drive. We file.
  5. **Factoring and fast-pay support.** We send clean rate confirmations and signed BOLs to your factoring company promptly. Clean paperwork helps payment move.
  6. **Detention, layover and TONU.** When a broker owes you for waiting time, a layover or a truck order not used, we pursue it. You are paid directly by the broker or factoring company, and we never handle your freight money.
- Table title: Dispatching alone vs. with Techstersol Logistics
  | | Dispatching alone | With Techstersol Logistics |
  |---|---|---|
  | Finding loads | You search boards and make calls between stops. | Your dispatcher searches and sends options that fit. |
  | Rates | You take what is posted or negotiate on your own. | We counter, using lane trends, broker reputation and freight urgency. |
  | Broker setup packets | You fill out each one yourself. | We handle the setup packets and COI requests. |
  | Detention & TONU | You chase the broker after the fact. | We pursue detention, layover and TONU pay for you. |
  | Load approval | You decide. | You decide. Always. |

## 8. Dispatch in your language (NEW, not in source copy)
Proposed copy (needs sign-off): Label "Dispatch in your language"; Heading "Talk to us in the language you think in"; Intro "Our dispatch desk speaks English, Punjabi, Hindi and Urdu." Use `languagesLine` ("English · Punjabi · Hindi · Urdu") from `lib/languages.ts`.
- Four cards from `languages` (native name, English name, greeting). Greetings: English "Hello, how can we help?"; Punjabi "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਅਸੀਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹਾਂ?"; Hindi "नमस्ते, हम आपकी कैसे मदद कर सकते हैं?"; Urdu "السلام علیکم، ہم آپ کی کیسے مدد کر سکتے ہیں؟" (dir=rtl, set `lang`/`dir` attrs, use fontVar).
- CTA: Call {phone} or Find your dispatch fit. Greetings are pending native-speaker proofreading; do not add translated body copy.

## 9. 06 · Dispatch Fit
- Label: 06 · Dispatch Fit
- Heading: See if we fit your operation
- Text: Dispatch Fit is a short seven-step form. Tell us about your equipment, lanes and home time, and we will tell you if we are the right match.
- Embed the same form component as /dispatch-fit (see dispatch-fit.md).

## 10. 07 · FAQ preview
- Label: 07 · FAQ
- Heading: Questions drivers ask first
- Intro: Short, direct answers on fees, approval, paperwork and how payment works.
- Link: All questions (/faq). (Requirements elsewhere say "See all questions"; use "All questions".)
- Accordion, 5 questions in order (answers from `lib/faq.ts`, rendered via `resolveFeeText`): What documents do I need to get started? · Do you work with new MC authorities (under 90 days)? · Do you ever practice forced dispatch? · How and when do I get paid for the freight I deliver? · What does dispatch cost?

## 11. Final CTA
- Label: Next exit
- Heading: Ready to run your own lanes with backup?
- Sentence: Start Dispatch Fit and talk with a dispatcher who works for you.
- Button: Find your dispatch fit
- Contact line: {phone} · {email}

## Conflicts for this page
- C1 (fee statement) How-it-works step 2 — replace as shown above.
- C2 (fee) FAQ "What does dispatch cost?" — see contact-faq-legal.md.
- C3 (new sections) Hot lanes / Dispatch in your language have no source copy; proposed text above. Hot lanes must stay sample/no rates.
