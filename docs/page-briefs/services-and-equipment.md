# Brief: Services overview + 6 equipment pages

Placeholders: [Company] = Techstersol Logistics; {phone} etc. from `getSettings()`. Data source: `lib/equipment.ts` (already holds copy; verify it matches this brief). Final CTA on every page = shared block (see contact-faq-legal.md "Shared final CTA").

## /services
**SEO title:** Truck Dispatch Services by Equipment Type | Techstersol Logistics
**Meta description:** Dispatch for dry van, reefer, flatbed, step deck, power only, box truck and hotshot. Rate negotiation, paperwork handled, no forced dispatch.
- Breadcrumb: Home / Services · Eyebrow: Services
- Heading: Dispatch for every kind of truck we serve
- Intro: Whatever you haul, the approach is the same. We find the load, negotiate the rate and handle the paperwork. You approve every load.
- Cards (each has two links: "[Name] dispatch" -> /services/[slug]; "Find your fit" -> /dispatch-fit?equipment=[slug]):
  1. 01 · 53′ enclosed dry van | Dry Van | Steady freight and wide lane options, with rates negotiated on every load. | Dry Van dispatch · Find your fit
  2. 02 · 53′ temperature-controlled reefer | Reefer | Temperature-sensitive freight matched to your schedule, with delays documented and detention pursued. | Reefer dispatch · Find your fit
  3. 03 · 48′/53′ flatbed & step deck | Flatbed & Step Deck | Open-deck loads matched to your trailer, with load details checked before you commit. | Flatbed & Step Deck dispatch · Find your fit
  4. 04 · Tractor only (bobtail) | Power Only | Drop-and-hook and trailer-pool work for drivers who bring the tractor. | Power Only dispatch · Find your fit
  5. 05 · 26′ straight truck, CDL or non-CDL | Box Truck | Local, regional and expedited freight planned around your route and home time. | Box Truck dispatch · Find your fit
  6. 06 · Class 3–5 dually + 40′ gooseneck | Hotshot | Time-sensitive and smaller-lot freight, booked with rates that reflect your costs. | Hotshot dispatch · Find your fit
- **Included with every truck** — Intro: No add-on menu. Every carrier gets the full desk. Items: 1 Load searching & booking · 2 Rate negotiation on every load · 3 Broker setup packets · 4 Certificate of insurance requests · 5 Rate confirmation review · 6 Invoicing & BOL processing · 7 Factoring submissions · 8 Detention, layover & TONU claims · 9 Check-calls & broker updates · 10 Lane & home-time planning
- **Comparison table** "Dispatching alone vs. with Techstersol Logistics": identical to home.md section 7 table.
- **Spec sheet** — Heading: Compare equipment · Disclaimer: Figures are industry-typical and vary by truck, trailer and broker. (same tabs component as home)
- Final CTA.

## Template for /services/[slug]
Order: breadcrumb -> header (eyebrow spec line, H1, description) -> How we dispatch [Name] + What we handle (4 bullets) + buttons "Put this rig to work" (/dispatch-fit?equipment=[slug]) and "Ask a question" (/contact) -> Spec sheet (5 rows + italic disclaimer "Figures are industry-typical and vary by truck, trailer and broker.") -> Back office, handled -> Getting started (+ checklist) -> Other equipment (3 cards) -> Final CTA.
Slug caution: route is `/services/flatbed` but the source's preselect param lists `flatbed-step-deck`; `lib/equipment.ts` uses `flatbed`. Accept both for `?equipment=` and normalise (CONFLICT C9).
Meta descriptions end "Call {phone}." (phone is still a placeholder in settings; see C10).

### /services/dry-van
**SEO title:** Dry Van Dispatch for Owner-Operators | Techstersol Logistics
**Meta description:** Dry van dispatch for owner-operators and small fleets. Connected runs, backhauls planned early, rate negotiation on every load. Call {phone}.
- Breadcrumb: Home / Services / Dry Van · Eyebrow: 53′ enclosed dry van · H1: Dry Van Dispatch
- Description: Steady freight, planned runs and a dispatcher who negotiates every rate.
- How we dispatch Dry Van: Dry van is the backbone of retail and consumer freight. Most loads move packaged goods between distribution centers on predictable schedules. That makes it a good fit for connected runs instead of one-off bookings. We build your week as a chain: a load out, a backhaul lined up, and a next pickup close to where you unload. We negotiate the rate on every load, check appointment types before you accept, and keep you moving without forcing a load on you.
- What we handle: Triangle routing to cut empty miles · Drop-and-hook and live-load scheduling · Backhaul planned before you reach the receiver · Detention tracked from your check-in time
- Buttons: Put this rig to work · Ask a question
- Spec sheet · 53′ enclosed dry van: Payload: Up to about 45,000 lbs | Capacity: Up to 26 standard pallets, about 3,800 cu ft | Typical freight: Retail goods, packaged electronics, dry food, apparel, paper products | Common corridors: Midwest ↔ Southeast, Texas Triangle, I-95 Eastern Seaboard | Insurance: Brokers commonly ask for $1M auto liability + $100K cargo
- Other equipment: Reefer · Flatbed & Step Deck · Power Only

### /services/reefer
**SEO title:** Reefer Dispatch for Owner-Operators | Techstersol Logistics
**Meta description:** Reefer dispatch that confirms temps, appointments and lumper fees before you roll. Dedicated dispatcher, rate negotiation on every load. Call {phone}.
- Breadcrumb: Home / Services / Reefer · Eyebrow: 53′ temperature-controlled reefer · H1: Reefer Dispatch
- Description: Temperature-sensitive freight, booked with the details confirmed up front.
- How we dispatch Reefer: Reefer freight is produce, meat, dairy and pharmaceuticals. Appointments are tight. Temperature settings matter. Lumper fees can catch a driver off guard at the dock. So we confirm all of it with the broker before you roll, not after. We negotiate the rate on every load, including seasonal produce pricing when demand swings. Your dedicated dispatcher checks in during the haul, so problems get handled early and you stay focused on the road.
- What we handle: Seasonal produce rate negotiation · Temperature requirements verified with the broker before booking · Check-calls throughout the load · Lumper fees pre-authorized, so you aren’t paying at the dock
- Buttons: Put this rig to work · Ask a question
- Spec sheet · 53′ temperature-controlled reefer: Payload: Up to about 43,500 lbs | Temperature range: Typically −20°F to 75°F | Typical freight: Fresh fruit and vegetables, beef, poultry, frozen goods, pharmaceuticals | Common corridors: California Central Valley → Midwest & East Coast, Florida → Northeast, Texas corridor | Insurance: $100K+ cargo with reefer breakdown coverage
- Other equipment: Flatbed & Step Deck · Power Only · Box Truck

### /services/flatbed
**SEO title:** Flatbed & Step Deck Dispatch | Techstersol Logistics
**Meta description:** Flatbed and step deck dispatch with tarp pay in the rate confirmation and securement reviewed first. Dedicated dispatcher. Call {phone}.
- Breadcrumb: Home / Services / Flatbed & Step Deck · Eyebrow: 48′ / 53′ flatbed & step deck · H1: Flatbed & Step Deck Dispatch
- Description: Open-deck freight where tarps, chains and straps get paid for, not given away.
- How we dispatch Flatbed & Step Deck: Flatbed freight is building materials, steel, machinery and oversized pieces. The work goes beyond driving. You tarp, chain, strap and sometimes handle permits. That work should be paid. We negotiate tarp pay into the rate confirmation, and we review securement and dimension requirements before you accept. For oversize loads, we confirm the details with the broker before booking. You see the full picture first, then you decide.
- What we handle: Tarp pay negotiated into the rate confirmation · Step deck, lowboy and standard 48′/53′ flatbed support · Securement and dimension requirements reviewed before you accept · Oversize details confirmed with the broker before booking
- Buttons: Put this rig to work · Ask a question
- Spec sheet · 48′ / 53′ flatbed & step deck: Payload: Up to about 48,000 lbs | Deck: Open deck, side-loadable. Step deck carries taller freight, up to about 10′ 2″ | Typical freight: Structural steel, lumber, machinery, HVAC units, concrete pipe | Common corridors: Rust Belt, Gulf Coast industrial, Pacific Northwest timber routes | Insurance: $100K–$250K cargo, depending on freight value
- Other equipment: Power Only · Box Truck · Hotshot

### /services/power-only
**SEO title:** Power Only Dispatch for Tractor Owners | Techstersol Logistics
**Meta description:** Power only dispatch for owner-operators with no trailer of their own. Drop-and-hook freight, interchange paperwork handled. Call {phone}.
- Breadcrumb: Home / Services / Power Only · Eyebrow: Tractor only (bobtail) · H1: Power Only Dispatch
- Description: Run your tractor on someone else’s trailer, with no trailer cost on your books.
- How we dispatch Power Only: Power only means you bring the tractor and hook to a trailer owned by a shipper, broker or another carrier. You carry no trailer purchase, lease or maintenance cost. Most of this freight is drop-and-hook, which keeps turns quick and idle time low. It suits regional runs and hub-to-hub lanes. We find the loads, negotiate every rate, and handle the trailer interchange paperwork, so you can drop one trailer and pick up the next without delay.
- What we handle: No trailer maintenance or lease costs · Drop-and-hook freight with shipper and broker trailers · Trailer interchange agreements handled · Quick-turn regional and hub-to-hub runs
- Buttons: Put this rig to work · Ask a question
- Spec sheet · Tractor only (bobtail): Gross weight: Up to 80,000 lbs GVW, depending on the trailer | Trailers pulled: 53′ dry vans, reefers, containers and specialty chassis | Typical freight: Pre-loaded trailers, port intermodal drayage, disaster-response trailers | Common corridors: Regional hub-to-hub, dedicated distribution centers | Insurance: Trailer interchange coverage plus $1M auto liability
- Other equipment: Box Truck · Hotshot · Dry Van

### /services/box-truck
**SEO title:** Box Truck Dispatch, CDL & Non-CDL | Techstersol Logistics
**Meta description:** Box truck dispatch for 26′ straight trucks, CDL or non-CDL. Expedited and metro freight, liftgate pay negotiated. Call {phone}.
- Breadcrumb: Home / Services / Box Truck · Eyebrow: 26′ straight truck, CDL or non-CDL · H1: Box Truck Dispatch
- Description: Metro, final-mile and expedited freight matched to what your truck can carry.
- How we dispatch Box Truck: Box truck freight is metro and final-mile commercial work, plus expedited runs a big rig can’t do efficiently. The match matters. We check each load against your weight class, dimensions and liftgate before we book it. Extra services like liftgate use and pallet-jack work are real labor, so we negotiate them into the rate. Whether you hold a CDL or not, your dispatcher keeps the loads fitted to your truck and your schedule.
- What we handle: Liftgate and pallet-jack accessorials negotiated · Expedited and overnight freight · Dock-high and ground-level deliveries · Loads matched to CDL and non-CDL weight classes
- Buttons: Put this rig to work · Ask a question
- Spec sheet · 26′ straight truck, CDL or non-CDL: Payload: About 10,000–12,000 lbs | Capacity: About 1,700 cu ft, typically 12 standard pallets | Typical freight: Final-mile commercial, furniture, medical supplies, auto parts | Typical range: Regional runs, commonly 300–600 miles | Insurance: Commonly $1M auto liability + $100K cargo
- Other equipment: Hotshot · Dry Van · Reefer

### /services/hotshot
**SEO title:** Hotshot Dispatch for Owner-Operators | Techstersol Logistics
**Meta description:** Hotshot dispatch for dually and gooseneck operators. Partial loads stacked, weight limits checked, urgent freight booked. Call {phone}.
- Breadcrumb: Home / Services / Hotshot · Eyebrow: Class 3–5 dually + 40′ gooseneck · H1: Hotshot Dispatch
- Description: Urgent and partial freight for dually and gooseneck rigs, checked against your limits first.
- How we dispatch Hotshot: Hotshot freight is partial loads, hard weight limits and urgent deliveries. Time matters, and so does staying legal on weight. We check weight and deck limits before we book, so you never learn a load is wrong at the shipper. Where it makes sense, we stack partials to fill your deck and lift your earnings per trip. We negotiate every rate, and we know the oilfield lanes where hotshot demand runs steady.
- What we handle: Oil and gas equipment freight in TX, OK, NM and ND · Partial and LTL load stacking · Expedited, time-critical deliveries · Weight and deck limits checked before booking
- Buttons: Put this rig to work · Ask a question
- Spec sheet · Class 3–5 dually + 40′ gooseneck: Payload: About 16,500–20,000 lbs | Deck: 40′ gooseneck with dovetail and ramps | Typical freight: Oilfield pipe, compact tractors, construction components, rush cargo | Common corridors: Permian Basin (TX/NM), Bakken (ND), Midwest manufacturing hubs | Insurance: Per broker requirements. Ask us what your loads need
- Other equipment: Dry Van · Reefer · Flatbed & Step Deck

## Shared blocks (all 6 detail pages)
**Back office, handled** — Eyebrow: What you don’t have to do · Heading: Back office, handled · Intro: You drive. We take care of the desk work that comes with every load. · Items: same 10 as "Included with every truck" above.
**Getting started** — Heading: Getting started
1. **Submit your carrier packet.** Send your MC/DOT authority, certificate of insurance, W-9, and a Notice of Assignment if you factor.
2. **Review the dispatch agreement.** Read it through and ask us anything before you sign.
3. **Strategy & lane call.** We talk through your weekly gross target, operating states, home time and equipment.
4. **Hit the road.** You approve loads, pick up and deliver. You get paid while we do the back office.
Carrier packet checklist: **MC/DOT authority.** Your active operating authority, in your name. · **Certificate of insurance.** Brokers commonly require $1,000,000 auto liability and $100,000 cargo. · **W-9.** Signed and current. · **Notice of Assignment (NOA).** Only if you factor.
Buttons: Start with Dispatch Fit · Contact us

## Conflicts for these pages
- C4 (unverifiable claims) Reefer "Lumper fees pre-authorized, so you aren’t paying at the dock" and Hotshot "we know the oilfield lanes" are service/expertise promises. Owner to confirm; fallback: "Lumper fees confirmed with the broker before you roll" and "we plan around oilfield lanes where hotshot demand runs steady".
- C5 (stat-like claims) Spec figures (payload, cu ft, temps, insurance amounts) are not invented stats but are industry-typical; keep the disclaimer under every sheet; do not add anything else numeric.
- C9 slug mismatch (see template). C10 phone placeholder: meta descriptions print {phone}; settings.phone is a 555 placeholder until replaced.
