
# Truck dispatch website — requirements and preferences

Dec 12, 2026 · @Gino Genova

## Overview

Build a marketing website for \[Company name\], a US truck dispatch
service for owner-operators and small fleets. Its main job is to turn
visiting carriers into qualified leads through a 7-step "Dispatch Fit"
form.

- **Content and form reference:**
  [jthauling.vercel.app](https://jthauling.vercel.app/) (J&T Hauling 2
  LLC). Match its sections, form fields and flow closely. It is another
  company's live site, so write original copy and use our own name,
  phone, email and branding.

- **Look and motion reference:** [Milemark 3D Logistics
  template](https://milemark-3d-logistics-freight-template-v2.21st.app/)
  on 21st.dev (\$9.90, licensed for one commercial site).

- **Audience:** owner-operators and fleet owners with their own MC/DOT
  authority, running in the lower 48.

- **Primary conversion:** a completed Dispatch Fit submission.
  Secondary: phone call, contact form, email.

- **Positioning to carry through the site:** no forced dispatch, direct
  broker setup, paperwork handled, a dedicated dispatcher, rate
  negotiation, detention and TONU recovery, factoring support.

- **Scope:** trucks only. No sea, air, warehousing or container content
  or imagery.

## Design and animation preferences

Keep J&T's content and form behaviour, but replace its look with a
premium, Milemark-style design and scroll animation.

- **Like:** Milemark's 3D hero, smooth scrolling, scroll-driven scenes,
  animated fleet, large type and numbered section labels ("01 / 03").

- **Don't like:** J&T's visual design. Use it only for structure and
  content.

- **Optional theme to keep from J&T:** highway mile-marker labels (for
  example "MILE 001" in the hero, "NEXT EXIT" above the final call to
  action).

- **Colours and fonts:** to confirm. Proposed: dark charcoal or navy
  base, one highway-sign accent (amber or interstate green), a bold
  condensed display font.

### Animations required

1.  **Hero:** a 3D semi truck on a highway with a slow camera move,
    headline and two buttons ("Find your dispatch fit", "Explore
    services").

2.  **Route scene:** as the page scrolls, a truck drives along a route
    across a US map and lanes light up between hubs. This replaces
    Milemark's container ship scene.

3.  **How it works:** section stays pinned while the 4 steps change on
    scroll.

4.  **Spec sheet:** switching equipment tabs swaps the truck/trailer
    silhouette with a short animation.

5.  **Section reveals:** headings, cards and comparison table rows fade
    and slide in as they enter view.

6.  **Dispatch Fit:** a progress bar, and the profile card updates with
    a small animation after every answer.

### Motion rules

- Respect the reduced-motion setting: show static images and no scroll
  scrubbing.

- On phones and low-power devices, replace the 3D hero with a poster
  image or video.

- Largest content must load within 2.5 seconds on mobile (LCP).

## Sitemap

The site has 14 public pages plus an admin area, matching the reference
site's routes.

| Route                | Page                | Purpose                                        |
|----------------------|---------------------|------------------------------------------------|
| /                    | Home                | Full pitch and the Dispatch Fit form embedded  |
| /services            | All services        | Overview of the 6 equipment types              |
| /services/dry-van    | Dry Van             | Equipment detail page                          |
| /services/reefer     | Reefer              | Equipment detail page                          |
| /services/flatbed    | Flatbed & Step Deck | Equipment detail page                          |
| /services/power-only | Power Only          | Equipment detail page                          |
| /services/box-truck  | Box Truck           | Equipment detail page                          |
| /services/hotshot    | Hotshot             | Equipment detail page                          |
| /about               | About               | Company story and values                       |
| /dispatch-fit        | Dispatch Fit        | Standalone 7-step lead form with a short FAQ   |
| /faq                 | FAQ                 | All questions, grouped                         |
| /contact             | Contact             | Contact form and details                       |
| /privacy-policy      | Privacy policy      | Legal                                          |
| 404                  | Not found           | Branded error page with links back             |
| /admin, /admin/login | Admin               | Business settings and logo (see Admin section) |

Also generate sitemap.xml and robots.txt automatically.

### Header (every page)

- Logo linking home.

- Navigation: Services, About, Dispatch Fit, FAQ, Contact.

- Click-to-call phone number.

- "Get dispatched" button linking to /dispatch-fit.

- Mobile menu button, plus a "Skip to content" link for keyboard users.

### Footer (every page)

- Logo and a one-line description of the service.

- Services column: links to the 6 equipment pages.

- Company column: About, All services, Dispatch Fit, FAQ, Contact,
  Privacy policy.

- Contact column: phone, email, mailing address.

- MC and USDOT numbers, copyright line, privacy link.

## Homepage

The homepage runs 9 sections in this order, each with a numbered label
("01 · Who we are" and so on). Write original copy for each; the notes
below say what each must contain.

1.  **Hero**

    - Mile-marker label, eyebrow line ("Truck dispatch for
      owner-operators & fleets"), a 3-line headline, 1–2 sentences of
      supporting text.

    - Buttons: "Find your dispatch fit" (scrolls to the form) and
      "Explore services" (/services).

    - Three trust chips: No forced dispatch · Direct broker setup ·
      Paperwork handled.

2.  **01 · Who we are**

    - Heading plus two short paragraphs: the pain points (fuel, low-ball
      rates, deadhead miles, paperwork), then our carrier-first promise
      that the driver has the final say on every load.

    - One pull-quote line and a link to /about.

    - Side panel "Dispatch desk" with 3 numbered points: Lane strategy
      (reloads planned before delivery), Driver approval (loads offered,
      never forced), Back-office freedom (broker packets, COIs, rate
      confirmations, invoices, BOLs).

3.  **02 · Services**

    - Heading and intro line, then 6 equipment cards. Each card: number,
      name, spec line, one-sentence description, link to its detail page
      (data in the Equipment section).

4.  **03 · Spec sheet**

    - Interactive tabs, one per equipment type. Each tab shows: title,
      description, payload, capacity, typical freight, common corridors,
      insurance brokers ask for.

    - Buttons: "Put this rig to work" (opens Dispatch Fit with that
      equipment preselected) and "\[Equipment\] details".

    - Note under it: figures are industry-typical and vary by truck,
      trailer and broker.

5.  **04 · How it works**

    - Four steps: submit carrier packet → review the dispatch agreement
      → strategy and lane call with your dispatcher (weekly gross
      target, states, home time, equipment) → hit the road.

    - Carrier packet checklist card: MC/DOT authority, certificate of
      insurance (\$1M auto liability and \$100K cargo is the common
      broker ask), signed W-9, Notice of Assignment if factoring.

    - Buttons: "Start with Dispatch Fit" and "Contact us".

6.  **05 · Why us**

    - Six benefit cards: No forced dispatch, Rate negotiation, A
      dedicated dispatcher, Paperwork handled, Factoring and fast-pay
      support, Detention / layover / TONU recovery.

    - Comparison table "Dispatching alone vs. with \[Company\]" with 5
      rows: finding loads, rates, broker setup packets, detention &
      TONU, load approval (the driver still decides in both columns).

7.  **06 · Dispatch Fit**

    - Short intro, then the full 7-step form embedded (same component as
      /dispatch-fit).

8.  **07 · FAQ preview**

    - Five questions as an accordion and an "All questions" link to
      /faq.

9.  **Final call to action**

    - "Next exit" label, heading, one line of text, "Start with Dispatch
      Fit" button, phone and email.

## Equipment and service pages

Six equipment types drive the services cards, the spec sheet tabs, the
detail pages, the contact form dropdown and Dispatch Fit step 1. Keep
this data in one file (for example lib/equipment.ts) so every place
reads the same values.

| Equipment           | Slug       | Spec line                          | Payload / weight     | Capacity, deck or temp                           | Typical freight                                                 | Corridors / range                                       | Insurance brokers ask for                 |
|---------------------|------------|------------------------------------|----------------------|--------------------------------------------------|-----------------------------------------------------------------|---------------------------------------------------------|-------------------------------------------|
| Dry Van             | dry-van    | 53′ enclosed dry van               | Up to ~45,000 lbs    | Up to 26 pallets, ~3,800 cu ft                   | Retail goods, packaged electronics, dry food, apparel, paper    | Midwest ↔ Southeast, Texas Triangle, I-95               | \$1M auto liability + \$100K cargo        |
| Reefer              | reefer     | 53′ temperature-controlled reefer  | Up to ~43,500 lbs    | Typically −20°F to 75°F                          | Produce, beef, poultry, frozen goods, pharma                    | CA Central Valley → Midwest/East, FL → Northeast, Texas | \$100K+ cargo with reefer breakdown cover |
| Flatbed & Step Deck | flatbed    | 48′ / 53′ flatbed & step deck      | Up to ~48,000 lbs    | Open deck; step deck takes freight up to ~10′ 2″ | Steel, lumber, machinery, HVAC units, concrete pipe             | Rust Belt, Gulf Coast industrial, Pacific NW timber     | \$100K–\$250K cargo                       |
| Power Only          | power-only | Tractor only (bobtail)             | Up to 80,000 lbs GVW | Pulls 53′ vans, reefers, containers, chassis     | Pre-loaded trailers, port drayage, disaster-response trailers   | Regional hub-to-hub, distribution centers               | Trailer interchange + \$1M auto liability |
| Box Truck           | box-truck  | 26′ straight truck, CDL or non-CDL | ~10,000–12,000 lbs   | ~1,700 cu ft, ~12 pallets                        | Final-mile commercial, furniture, medical supplies, auto parts  | Regional, commonly 300–600 miles                        | \$1M auto liability + \$100K cargo        |
| Hotshot             | hotshot    | Class 3–5 dually + 40′ gooseneck   | ~16,500–20,000 lbs   | 40′ gooseneck, dovetail and ramps                | Oilfield pipe, compact tractors, construction parts, rush cargo | Permian Basin, Bakken, Midwest manufacturing            | Per broker requirements                   |

Figures are industry-typical; show that disclaimer under every spec
sheet.

### Services overview page (/services)

1.  Breadcrumb, heading and intro.

2.  Six equipment cards. Each has two links: "\[Name\] dispatch" to the
    detail page and "Find your fit" to /dispatch-fit?equipment=\[slug\].

3.  "Included with every truck" block: the 10 back-office items (see
    Website copy tab).

4.  Comparison table: dispatching alone vs. with \[Company\].

5.  Spec sheet tabs (same component as the homepage).

6.  Final call to action.

### Equipment detail page template (/services/\[slug\])

1.  Breadcrumb: Home / Services / \[Name\].

2.  Header: spec line, "\[Name\] Dispatch" title, one-sentence
    description.

3.  "How we dispatch \[Name\]": one paragraph and 4 "What we handle"
    bullets specific to that equipment. Buttons: "Put this rig to work"
    (Dispatch Fit with equipment preselected) and "Ask a question"
    (/contact).

4.  Spec sheet with the 5 rows from the table above, plus the
    disclaimer.

5.  "Back office, handled": the same 10 items on every page.

6.  Getting started: the 4 steps and carrier packet checklist (shared
    component).

7.  Other equipment: cards for the next 3 types.

8.  Final call to action.

## Dispatch Fit form

Dispatch Fit is a 7-step form, about 2 minutes to finish, that builds a
carrier's dispatch profile as they answer. It appears on /dispatch-fit
and embedded on the homepage. Fields and options must match this table
exactly.

| Step            | Field                    | Type                                | Required        | Options                                                                                                                                                                                                                                          |
|-----------------|--------------------------|-------------------------------------|-----------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 1 Equipment     | What do you run?         | Multi-select cards                  | Yes, at least 1 | Dry Van (53′ enclosed dry van) · Reefer (53′ temperature-controlled reefer) · Flatbed & Step Deck (48′ / 53′) · Power Only (tractor only, bobtail) · Box Truck (26′ straight truck, CDL or non-CDL) · Hotshot (Class 3–5 dually + 40′ gooseneck) |
| 2 Operation     | Owner-operator or fleet? | Single choice                       | Yes             | Owner-operator (one truck, own authority) · Fleet (2+ trucks under your authority)                                                                                                                                                               |
| 2 Operation     | How many trucks?         | Single choice, shown only for Fleet | Yes if Fleet    | 2–5 · 6–15 · 16+                                                                                                                                                                                                                                 |
| 2 Operation     | Authority status         | Single choice                       | No              | Active MC, 90+ days · New MC, under 90 days · Authority in progress                                                                                                                                                                              |
| 3 Home base     | State                    | Dropdown                            | Yes             | 48 contiguous states (no Alaska or Hawaii)                                                                                                                                                                                                       |
| 3 Home base     | City                     | Text                                | No              | —                                                                                                                                                                                                                                                |
| 3 Home base     | Deadhead to pickup       | Single choice                       | Yes             | Up to 50 mi · 100 mi · 150 mi · 250 mi · Flexible                                                                                                                                                                                                |
| 4 Lanes         | Preferred regions        | Multi-select                        | Yes, at least 1 | Midwest Corridor · Texas & Gulf South · Southeast & Florida · Northeast Corridor · West Coast & Rockies · Anywhere in the lower 48                                                                                                               |
| 4 Lanes         | Type of runs             | Multi-select                        | No              | Local · Regional · Over the road                                                                                                                                                                                                                 |
| 4 Lanes         | Specific lanes           | Text                                | No              | —                                                                                                                                                                                                                                                |
| 5 Preferences   | Home time                | Single choice                       | Yes             | Home daily · Home on weekends · Out about a week · Out 2+ weeks · Flexible                                                                                                                                                                       |
| 5 Preferences   | Dispatch preferences     | Multi-select                        | No              | Prefer drop & hook · No-touch freight only · Team drivers · Open to weekend runs · TWIC / port access · Hazmat endorsed                                                                                                                          |
| 5 Preferences   | Anything else?           | Textarea                            | No              | —                                                                                                                                                                                                                                                |
| 6 Contact       | Your name                | Text                                | Yes             | —                                                                                                                                                                                                                                                |
| 6 Contact       | Company                  | Text                                | No              | —                                                                                                                                                                                                                                                |
| 6 Contact       | Phone                    | Phone                               | Yes             | US format                                                                                                                                                                                                                                        |
| 6 Contact       | Email                    | Email                               | Yes             | —                                                                                                                                                                                                                                                |
| 6 Contact       | MC or USDOT number       | Text                                | No              | Placeholder "e.g. MC-123456"                                                                                                                                                                                                                     |
| 6 Contact       | Preferred contact method | Single choice                       | Yes             | Phone call · Text message · Email                                                                                                                                                                                                                |
| 6 Contact       | Best time to reach you   | Single choice                       | No              | Morning · Afternoon · Evening · Anytime                                                                                                                                                                                                          |
| 7 Review & send | Summary and consent      | Review screen + checkbox            | Consent yes     | Edit link per step, contact consent, "Send my profile" button                                                                                                                                                                                    |

Step 7 on the reference site could not be viewed without entering
contact details, so its design here is our own.

### Behaviour

- **Progress:** label "0X / 07 · \[Step name\]" and a progress bar. Back
  and Continue buttons; Continue validates the current step and shows an
  inline message (for example "Choose at least one equipment type.").

- **Live profile card** beside the form (below it on mobile): Equipment,
  Operation, Home base, Lanes, Home time, Contact. Each shows "—" until
  answered and animates when it fills.

- **Live lane map:** a US map with interstate corridors and freight
  hubs. It marks the home base state ("Base · Georgia") and lights up
  each chosen region, with a count ("5 regions").

- **Preselect:** /dispatch-fit?equipment=\[slug\] ticks that equipment
  on step 1. Every "Put this rig to work" and "Find your fit" link uses
  it.

- **Spam protection:** hidden honeypot field named "Website", plus
  server-side rate limiting. Add Cloudflare Turnstile if spam gets
  through.

- **Answers persist** if the visitor goes back a step or reloads the
  page (session storage).

- **On send:** save the lead, email the dispatch team every field, email
  the carrier a confirmation, then show a success screen. If sending
  fails, show phone and email instead.

- **Below the form on /dispatch-fit:** a "Before you send" FAQ with 3
  questions: what happens after I send, documents needed, new MC
  authorities.

## Contact page and form

The contact page has a details block, a shortcut card to Dispatch Fit
and a 9-field message form.

1.  Breadcrumb, eyebrow, heading and intro.

2.  "Reach the dispatch desk" block: Phone (click to call), Email
    (mailto), Office address.

3.  "Faster route" card: one line and a button to /dispatch-fit.

4.  "Send us a message" form, then a privacy note linking to
    /privacy-policy.

| Field                    | Type            | Required | Options                                                                   |
|--------------------------|-----------------|----------|---------------------------------------------------------------------------|
| Your name                | Text            | Yes      | —                                                                         |
| Company                  | Text            | No       | —                                                                         |
| Email                    | Email           | Yes      | —                                                                         |
| Phone                    | Phone           | Yes      | —                                                                         |
| Equipment                | Dropdown        | No       | Dry Van · Reefer · Flatbed & Step Deck · Power Only · Box Truck · Hotshot |
| MC or USDOT              | Text            | No       | Placeholder "e.g. MC-123456"                                              |
| Preferred contact method | Single choice   | No       | Phone call · Text message · Email                                         |
| How can we help?         | Textarea        | Yes      | Placeholder asking about truck, lanes and needs                           |
| Website                  | Hidden honeypot | —        | Spam trap, never shown                                                    |

On send: save the message, email it to the dispatch team, show a success
message. The same spam rules as Dispatch Fit apply.

### Contact details to show sitewide

Header phone, footer phone/email/address, final call to action and
contact page all read from one settings record (editable in admin):
company name, phone, email, mailing address, MC number, USDOT number.

## FAQ

The FAQ page holds 11 questions in 4 groups, shown as an accordion.
Answers are written in the Website copy tab. Store FAQs as data so the
homepage preview and the Dispatch Fit mini-FAQ pull from the same list.

| Group              | Question                                              | Also shown on      |
|--------------------|-------------------------------------------------------|--------------------|
| Getting started    | What documents do I need to get started?              | Home, Dispatch Fit |
| Getting started    | Do you work with new MC authorities (under 90 days)?  | Home, Dispatch Fit |
| Getting started    | Do you work with owner-operators and fleets?          | —                  |
| Getting started    | What equipment do you dispatch?                       | —                  |
| How dispatch works | Do you ever practice forced dispatch?                 | Home               |
| How dispatch works | How do you negotiate rates?                           | —                  |
| How dispatch works | Will you handle broker setup and paperwork?           | —                  |
| How dispatch works | What about detention, layover and TONU?               | —                  |
| Pay & pricing      | How and when do I get paid for the freight I deliver? | Home               |
| Pay & pricing      | What does dispatch cost?                              | Home               |
| Dispatch Fit       | What happens after I send my Dispatch Fit profile?    | Dispatch Fit       |

Page layout: breadcrumb, heading and intro; a "Still have a question?"
block with a Contact button; the 4 groups; final call to action. Add
FAQPage structured data (schema.org) for search results.

## About, legal and other pages

- **About (/about):** hero; mission section with the 3 dispatch-desk
  points (Lane strategy, Driver approval, Back-office freedom); values
  section with the 6 benefits; "Where we dispatch" with 5 region cards
  (Midwest Corridor, Texas & Gulf South, Southeast & Florida, Northeast
  Corridor, West Coast & Rockies), each with a short freight description
  and 4 hub cities; closing button to Dispatch Fit. The regions must
  match Dispatch Fit step 4 and the lane map.

- **Privacy policy (/privacy-policy):** draft outline is in the Website
  copy tab. It must cover phone and SMS consent from both forms. Have a
  lawyer review it before launch.

- **404:** "Wrong exit" mile-marker label, one line, buttons to Home and
  Dispatch Fit.

- **Shared final call to action** on every inner page: "Next exit"
  label, heading, one line, Dispatch Fit button, phone and email.

## Admin area, leads and emails

The reference site emails leads and keeps only business settings in its
admin. We keep that behaviour and also save every lead, so nothing is
lost if an email fails.

- **Login:** /admin/login, one or two staff accounts.

- **Settings:** company name, logo, phone, email, mailing address, MC
  number, USDOT number. These feed the header, footer, contact page and
  calls to action.

- **Leads list:** every Dispatch Fit and contact submission with date,
  name, equipment, state, phone and email. Click through to all answers.
  Status per lead: New, Contacted, Onboarding, Active, Not a fit. Export
  to CSV.

- **Emails on each Dispatch Fit send:** (1) to the dispatch team,
  subject "New Dispatch Fit: \[Name\] · \[Equipment\] · \[State\]" with
  every field; (2) to the carrier, confirming receipt and what happens
  next. Templates are in the Website copy tab.

- **Emails on each contact message:** to the dispatch team, with
  reply-to set to the sender.

- **Optional later:** send leads to a CRM by webhook.

## Tech stack and non-functional requirements

| Area          | Choice                                                                                                  |
|---------------|---------------------------------------------------------------------------------------------------------|
| Framework     | Next.js (App Router) with TypeScript                                                                    |
| Styling       | Tailwind CSS                                                                                            |
| 3D and motion | Three.js via React Three Fiber, GSAP with ScrollTrigger, Lenis smooth scroll, Motion for UI transitions |
| Forms         | React Hook Form with Zod validation, shared by client and server                                        |
| Email         | Resend (or SMTP through Nodemailer)                                                                     |
| Database      | Postgres (Supabase or Neon) for leads and settings                                                      |
| Hosting       | Vercel                                                                                                  |
| Analytics     | GA4 or Plausible, with an event per Dispatch Fit step to see where people drop off                      |

- **Base template:** start from Milemark (licensed for one commercial
  site) or build fresh in the same style. Decide before work starts.

- **SEO:** unique title and meta description per page (written in the
  Website copy tab), Open Graph images, sitemap.xml, robots.txt,
  Organization and FAQPage structured data.

- **Performance:** Lighthouse mobile score of 90 or more. Load the 3D
  scene after the first paint and only on capable devices.

- **Accessibility:** WCAG 2.1 AA, labelled form fields, full keyboard
  use of the form and tabs, visible focus, reduced-motion support.

- **Responsive:** designed for phones first. Most owner-operators will
  open the site on a phone.

## Content to supply and open questions

- [ ] Company name, logo, brand colours and domain

- [ ] Phone, email, mailing address, MC number and USDOT number

- [ ] Dispatch fee: the percentage, and whether to show it on the site
  or only in the agreement

- [ ] Confirm all 6 equipment types are offered, and all 5 regions

- [ ] Who receives lead emails, and whether leads should also go to a
  CRM

- [ ] Buy Milemark as the base, or build fresh in the same style

- [ ] Real photos of trucks or the team, if any (otherwise licensed
  stock)

- [ ] Approve the step 7 review screen and the consent wording

- [ ] Lawyer review of the privacy policy and SMS consent

- [ ] Fact-check the region descriptions on the About page with someone
  who knows the lanes

# Website copy

Original copy for every page, written to the structure in the
Requirements tab. Replace every \[placeholder\] before launch:
\[Company\], \[Phone\], \[Email\], \[Address\], \[MC number\], \[USDOT
number\], \[fee %\].

# Part 1 · Home, Services, About, 404

## GLOBAL ELEMENTS

**Header button:** Find your fit

**Mobile menu labels:** Home · Services · About · FAQ · Contact · Find
your dispatch fit

**Footer one-line company description:** \[Company\] is a truck dispatch
service for owner-operators and small fleets with their own authority,
running the lower 48.

**Footer copyright line:** © \[Year\] \[Company\]. All rights reserved.
\[MC number\] · \[USDOT number\]

# PAGE 1: HOME

**SEO title:** Truck Dispatch Service for Owner-Operators \| \[Company\]
**Meta description:** Dedicated truck dispatch for owner-operators and
small fleets. No forced dispatch, rate negotiation and paperwork
handled. Lower 48. Find your fit.

## Hero

**Mile-marker label:** Mile 001 **Eyebrow:** Truck dispatch for carriers
with their own authority **Headline (3 lines):** Your truck. Your lanes.
Your call.

**Subtext:** \[Company\] finds loads, negotiates rates and handles the
paperwork. You approve every load before it moves. Dispatch for
owner-operators and small fleets across the lower 48.

**Button (primary):** Find your dispatch fit **Button (secondary):**
Explore services

**Trust chips:** No forced dispatch · Direct broker setup · Paperwork
handled

## 01 · Who we are

**Section label:** 01 · Who we are **Heading:** Dispatch built around
the driver

**Paragraph 1:** You know the grind. Fuel eats the margin. Brokers post
low-ball rates and hope you take them. Empty miles pile up between
loads. Then the paperwork starts, and it follows you home.

**Paragraph 2:** We take on the part of the job that happens on the
phone and at the keyboard. You keep the part that happens on the road.
We bring you options, you decide, and nothing is booked without your
approval.

**Pull-quote:** “A dispatcher works for the driver. Never the other way
around.”

**Link text:** More about \[Company\]

**Side panel title:** Dispatch desk

1.  **Lane strategy** — We learn where you like to run and where you
    want to be home. Then we plan loads that fit, instead of chasing
    whatever is posted.

2.  **Driver approval** — Every rate, lane and schedule goes to you
    first. You say yes, counter or pass. There is no forced dispatch.

3.  **Back-office freedom** — Setup packets, rate confirmations,
    invoices and BOLs are our job. You get your evenings back.

## 02 · Services

**Section label:** 02 · Services **Heading:** Dispatch for the equipment
you run **Intro line:** Six equipment types, one approach: find the
load, negotiate the rate, handle the paperwork.

**Card 1** - Card title: Dry Van - Spec line: 53′ enclosed dry van -
Description: Steady freight and wide lane options, with rates negotiated
on every load instead of accepted as posted.

**Card 2** - Card title: Reefer - Spec line: 53′ temperature-controlled
reefer - Description: Temperature-sensitive freight matched to your
schedule, with detention and delays documented and pursued.

**Card 3** - Card title: Flatbed & Step Deck - Spec line: 48′/53′
flatbed & step deck - Description: Open-deck loads matched to your
trailer, with the right brokers and the details checked before you
commit.

**Card 4** - Card title: Power Only - Spec line: Tractor only
(bobtail) - Description: Drop-and-hook and trailer-pool work for drivers
who bring the tractor, with pickup details confirmed up front.

**Card 5** - Card title: Box Truck - Spec line: 26′ straight truck, CDL
or non-CDL - Description: Local, regional and expedited freight for
straight trucks, planned around your route and your home time.

**Card 6** - Card title: Hotshot - Spec line: Class 3–5 dually + 40′
gooseneck - Description: Time-sensitive and smaller-lot freight, booked
with rates that account for your equipment and your costs.

## 03 · Spec sheet

**Section label:** 03 · Spec sheet **Heading:** Know your rig before you
book **Intro line:** Compare trailer length, weight and cargo by
equipment type, so you can see what fits your truck. **Disclaimer
line:** Figures are industry-typical and vary by truck, trailer and
broker. Always confirm limits for your own equipment. **Button
(primary):** Put this rig to work **Button (detail link):**
\[Equipment\] details

## 04 · How it works

**Section label:** 04 · How it works **Heading:** Four steps from packet
to pickup **Intro:** No long contracts to decode and no guesswork. Here
is how we get you moving.

**Step 1 — Submit your carrier packet.** Send your authority, insurance
and tax documents. We check them and get you ready for broker setup.
**Step 2 — Review the dispatch agreement.** Read the terms, ask
questions and sign when you are comfortable. Our fee is a percentage of
gross load value. **Step 3 — Strategy and lane call.** Talk with your
dispatcher about your target weekly gross, operating states, home time
and equipment. **Step 4 — Hit the road.** Your dispatcher sends load
options. You approve, pick up, deliver and get paid.

**Checklist card heading:** Carrier packet checklist

1.  **Active MC/DOT authority** — Your authority must be active and in
    good standing.

2.  **Certificate of insurance** — Brokers commonly require \$1,000,000
    auto liability and \$100,000 cargo.

3.  **Signed, current W-9** — Brokers and factoring companies need it on
    file.

4.  **Notice of Assignment** — Only if you factor. Your factoring
    company provides it.

**Button (primary):** Start with Dispatch Fit **Button (secondary):**
Contact us

## 05 · Why us

**Section label:** 05 · Why us **Heading:** Why carriers dispatch with
\[Company\] **Intro:** Dispatch should make your week easier and your
decisions clearer. Here is what that looks like.

**Card 1 — No forced dispatch.** You approve every rate, lane and
schedule. If a load does not fit, you pass and we keep looking. **Card 2
— Rate negotiation.** We counter instead of accepting posted load-board
rates. We weigh lane trends, broker reputation and how urgent the
freight is. **Card 3 — A dedicated dispatcher.** You work with one
person who learns your habits, home-time needs and preferred lanes. You
are not starting over on every call. **Card 4 — Paperwork handled.** We
take care of broker setup packets, certificate of insurance requests,
rate confirmations, invoicing and BOL processing. You drive. We file.
**Card 5 — Factoring and fast-pay support.** We send clean rate
confirmations and signed BOLs to your factoring company promptly. Clean
paperwork helps payment move. **Card 6 — Detention, layover and TONU.**
When a broker owes you for waiting time, a layover or a truck order not
used, we pursue it. You are paid directly by the broker or factoring
company, and we never handle your freight money.

**Table title:** Dispatching alone vs. with \[Company\]

|                      | Dispatching alone                                 | With \[Company\]                                                      |
|----------------------|---------------------------------------------------|-----------------------------------------------------------------------|
| Finding loads        | You search boards and make calls between stops.   | Your dispatcher searches and sends options that fit.                  |
| Rates                | You take what is posted or negotiate on your own. | We counter, using lane trends, broker reputation and freight urgency. |
| Broker setup packets | You fill out each one yourself.                   | We handle the setup packets and COI requests.                         |
| Detention & TONU     | You chase the broker after the fact.              | We pursue detention, layover and TONU pay for you.                    |
| Load approval        | You decide.                                       | You decide. Always.                                                   |

## 06 · Dispatch Fit intro

**Section label:** 06 · Dispatch Fit **Heading:** See if we fit your
operation **Text:** Dispatch Fit is a short seven-step form. Tell us
about your equipment, lanes and home time, and we will tell you if we
are the right match.

## 07 · FAQ preview

**Section label:** 07 · FAQ **Heading:** Questions drivers ask first
**Intro line:** Short, direct answers on fees, approval, paperwork and
how payment works. **Link text:** All questions

## Final CTA

**Label:** Next exit **Heading:** Ready to run your own lanes with
backup? **Sentence:** Start Dispatch Fit and talk with a dispatcher who
works for you. **Button:** Find your dispatch fit **Contact line:**
\[Phone\] · \[Email\]

# PAGE 2: SERVICES OVERVIEW (/services)

**SEO title:** Truck Dispatch Services by Equipment Type \| \[Company\]
**Meta description:** Dispatch for dry van, reefer, flatbed, step deck,
power only, box truck and hotshot. Rate negotiation, paperwork handled,
no forced dispatch.

**Breadcrumb:** Home / Services **Eyebrow:** Services **Heading:**
Dispatch for every kind of truck we serve **Intro:** Whatever you haul,
the approach is the same. We find the load, negotiate the rate and
handle the paperwork. You approve every load.

**Card 1** - Number · spec line: 01 · 53′ enclosed dry van - Name: Dry
Van - Description: Steady freight and wide lane options, with rates
negotiated on every load. - Links: Dry Van dispatch · Find your fit

**Card 2** - Number · spec line: 02 · 53′ temperature-controlled
reefer - Name: Reefer - Description: Temperature-sensitive freight
matched to your schedule, with delays documented and detention
pursued. - Links: Reefer dispatch · Find your fit

**Card 3** - Number · spec line: 03 · 48′/53′ flatbed & step deck -
Name: Flatbed & Step Deck - Description: Open-deck loads matched to your
trailer, with load details checked before you commit. - Links: Flatbed &
Step Deck dispatch · Find your fit

**Card 4** - Number · spec line: 04 · Tractor only (bobtail) - Name:
Power Only - Description: Drop-and-hook and trailer-pool work for
drivers who bring the tractor. - Links: Power Only dispatch · Find your
fit

**Card 5** - Number · spec line: 05 · 26′ straight truck, CDL or
non-CDL - Name: Box Truck - Description: Local, regional and expedited
freight planned around your route and home time. - Links: Box Truck
dispatch · Find your fit

**Card 6** - Number · spec line: 06 · Class 3–5 dually + 40′ gooseneck -
Name: Hotshot - Description: Time-sensitive and smaller-lot freight,
booked with rates that reflect your costs. - Links: Hotshot dispatch ·
Find your fit

## Included with every truck

**Heading:** Included with every truck **Intro line:** No add-on menu.
Every carrier gets the full desk.

1.  Load searching & booking

2.  Rate negotiation on every load

3.  Broker setup packets

4.  Certificate of insurance requests

5.  Rate confirmation review

6.  Invoicing & BOL processing

7.  Factoring submissions

8.  Detention, layover & TONU claims

9.  Check-calls & broker updates

10. Lane & home-time planning

## Comparison table

**Table title:** Dispatching alone vs. with \[Company\]

|                      | Dispatching alone                                 | With \[Company\]                                                      |
|----------------------|---------------------------------------------------|-----------------------------------------------------------------------|
| Finding loads        | You search boards and make calls between stops.   | Your dispatcher searches and sends options that fit.                  |
| Rates                | You take what is posted or negotiate on your own. | We counter, using lane trends, broker reputation and freight urgency. |
| Broker setup packets | You fill out each one yourself.                   | We handle the setup packets and COI requests.                         |
| Detention & TONU     | You chase the broker after the fact.              | We pursue detention, layover and TONU pay for you.                    |
| Load approval        | You decide.                                       | You decide. Always.                                                   |

## Spec sheet

**Heading:** Compare equipment **Disclaimer:** Figures are
industry-typical and vary by truck, trailer and broker.

# PAGE 3: ABOUT (/about)

**SEO title:** About \[Company\] \| Carrier-First Truck Dispatch **Meta
description:** \[Company\] is a carrier-first truck dispatch service.
Your truck, your rules: no forced dispatch, honest rates and paperwork
handled. Lower 48.

## Hero

**Heading:** Dispatch that works for the driver **Intro:** \[Company\]
exists to take the phone calls, the packets and the paperwork off your
plate. You keep control of your truck and your week.

## Mission

**Eyebrow:** Our mission **Heading:** Your truck. Your rules.
**Paragraph 1:** You own the authority, the equipment and the risk. That
is why you should make the final call. We put load options in front of
you and explain our reasoning. You approve, counter or pass. **Paragraph
2:** We think a dispatcher earns a fee by saving you time and pushing
for better rates. We do that through negotiation, planning and
follow-through. We never touch your freight money. You are paid directly
by the broker or factoring company.

**Dispatch desk** 1. **Lane strategy** — We learn where you like to run
and where you want to be home. Then we plan loads that fit. 2. **Driver
approval** — Every rate, lane and schedule goes to you first. No forced
dispatch. 3. **Back-office freedom** — Setup packets, rate
confirmations, invoices and BOLs are handled for you.

## Values: Carrier first

**Heading:** Carrier first - **No forced dispatch.** You approve every
rate, lane and schedule. - **Rate negotiation.** We counter instead of
taking posted rates. - **A dedicated dispatcher.** One person who knows
your habits and home-time needs. - **Paperwork handled.** Packets, COIs,
rate cons, invoices and BOLs. - **Factoring and fast-pay support.**
Clean paperwork sent promptly to your factoring company. - **Detention,
layover and TONU.** We pursue what brokers owe you.

## Where we dispatch

**Heading:** Where we dispatch **Intro:** We dispatch across the lower
48. These are the regions our carriers run most, and the freight that
moves through them.

**Midwest Corridor** Manufacturing, agriculture and distribution freight
moves in every direction through the heartland. Many lanes here connect
the coasts, so plan around where you want to end up. Cities: Chicago,
Indianapolis, Columbus, Kansas City

**Texas & Gulf South** Energy, petrochemical and consumer freight moves
through ports and large distribution hubs. Heat, distance and port
schedules all matter here. Cities: Dallas, Houston, San Antonio, New
Orleans

**Southeast & Florida** Retail, food and building-supply freight moves
through busy distribution centers and ports. Florida lanes often need
extra planning for backhauls. Cities: Atlanta, Jacksonville, Miami,
Charlotte

**Northeast Corridor** Dense markets, tight delivery windows and heavy
traffic define freight here. Appointment times and tolls deserve extra
attention. Cities: New York, Newark, Philadelphia, Boston

**West Coast & Rockies** Port, produce and manufactured goods move long
distances across mountain and desert routes. Weather and fuel costs
shape the plan. Cities: Los Angeles, Phoenix, Denver, Seattle

**Also:** Anywhere in the lower 48

## Closing CTA

**Heading:** See if we fit your operation **Text:** Tell us about your
truck, your lanes and your home time. Start Dispatch Fit and we will
take it from there. **Button:** Find your dispatch fit

# PAGE 4: 404

**SEO title:** Page Not Found \| \[Company\] **Meta description:** This
page is off the map. Head back home or start Dispatch Fit with
\[Company\].

**Mile-marker label:** Wrong exit **Heading:** Page not found **Line:**
This road does not lead anywhere. Let’s get you back on route. **Button
(primary):** Back to home **Button (secondary):** Find your dispatch fit

# Part 2 · Equipment detail pages

## PAGE 1: Dry Van

**Route:** /services/dry-van

**SEO title:** Dry Van Dispatch for Owner-Operators \| \[Company\]

**Meta description:** Dry van dispatch for owner-operators and small
fleets. Connected runs, backhauls planned early, rate negotiation on
every load. Call \[Phone\].

**Breadcrumb:** Home / Services / Dry Van

**Eyebrow:** 53′ enclosed dry van

**H1:** Dry Van Dispatch

**Description:** Steady freight, planned runs and a dispatcher who
negotiates every rate.

### How we dispatch Dry Van

Dry van is the backbone of retail and consumer freight. Most loads move
packaged goods between distribution centers on predictable schedules.
That makes it a good fit for connected runs instead of one-off bookings.
We build your week as a chain: a load out, a backhaul lined up, and a
next pickup close to where you unload. We negotiate the rate on every
load, check appointment types before you accept, and keep you moving
without forcing a load on you.

### What we handle

- Triangle routing to cut empty miles

- Drop-and-hook and live-load scheduling

- Backhaul planned before you reach the receiver

- Detention tracked from your check-in time

**Buttons:** Put this rig to work · Ask a question

### Spec sheet · 53′ enclosed dry van

| Label            | Detail                                                                |
|------------------|-----------------------------------------------------------------------|
| Payload          | Up to about 45,000 lbs                                                |
| Capacity         | Up to 26 standard pallets, about 3,800 cu ft                          |
| Typical freight  | Retail goods, packaged electronics, dry food, apparel, paper products |
| Common corridors | Midwest ↔ Southeast, Texas Triangle, I-95 Eastern Seaboard            |
| Insurance        | Brokers commonly ask for \$1M auto liability + \$100K cargo           |

*Figures are industry-typical and vary by truck, trailer and broker.*

### Other equipment

- Reefer

- Flatbed & Step Deck

- Power Only

## PAGE 2: Reefer

**Route:** /services/reefer

**SEO title:** Reefer Dispatch for Owner-Operators \| \[Company\]

**Meta description:** Reefer dispatch that confirms temps, appointments
and lumper fees before you roll. Dedicated dispatcher, rate negotiation
on every load. Call \[Phone\].

**Breadcrumb:** Home / Services / Reefer

**Eyebrow:** 53′ temperature-controlled reefer

**H1:** Reefer Dispatch

**Description:** Temperature-sensitive freight, booked with the details
confirmed up front.

### How we dispatch Reefer

Reefer freight is produce, meat, dairy and pharmaceuticals. Appointments
are tight. Temperature settings matter. Lumper fees can catch a driver
off guard at the dock. So we confirm all of it with the broker before
you roll, not after. We negotiate the rate on every load, including
seasonal produce pricing when demand swings. Your dedicated dispatcher
checks in during the haul, so problems get handled early and you stay
focused on the road.

### What we handle

- Seasonal produce rate negotiation

- Temperature requirements verified with the broker before booking

- Check-calls throughout the load

- Lumper fees pre-authorized, so you aren’t paying at the dock

**Buttons:** Put this rig to work · Ask a question

### Spec sheet · 53′ temperature-controlled reefer

| Label             | Detail                                                                                |
|-------------------|---------------------------------------------------------------------------------------|
| Payload           | Up to about 43,500 lbs                                                                |
| Temperature range | Typically −20°F to 75°F                                                               |
| Typical freight   | Fresh fruit and vegetables, beef, poultry, frozen goods, pharmaceuticals              |
| Common corridors  | California Central Valley → Midwest & East Coast, Florida → Northeast, Texas corridor |
| Insurance         | \$100K+ cargo with reefer breakdown coverage                                          |

*Figures are industry-typical and vary by truck, trailer and broker.*

### Other equipment

- Flatbed & Step Deck

- Power Only

- Box Truck

## PAGE 3: Flatbed & Step Deck

**Route:** /services/flatbed

**SEO title:** Flatbed & Step Deck Dispatch \| \[Company\]

**Meta description:** Flatbed and step deck dispatch with tarp pay in
the rate confirmation and securement reviewed first. Dedicated
dispatcher. Call \[Phone\].

**Breadcrumb:** Home / Services / Flatbed & Step Deck

**Eyebrow:** 48′ / 53′ flatbed & step deck

**H1:** Flatbed & Step Deck Dispatch

**Description:** Open-deck freight where tarps, chains and straps get
paid for, not given away.

### How we dispatch Flatbed & Step Deck

Flatbed freight is building materials, steel, machinery and oversized
pieces. The work goes beyond driving. You tarp, chain, strap and
sometimes handle permits. That work should be paid. We negotiate tarp
pay into the rate confirmation, and we review securement and dimension
requirements before you accept. For oversize loads, we confirm the
details with the broker before booking. You see the full picture first,
then you decide.

### What we handle

- Tarp pay negotiated into the rate confirmation

- Step deck, lowboy and standard 48′/53′ flatbed support

- Securement and dimension requirements reviewed before you accept

- Oversize details confirmed with the broker before booking

**Buttons:** Put this rig to work · Ask a question

### Spec sheet · 48′ / 53′ flatbed & step deck

| Label            | Detail                                                                         |
|------------------|--------------------------------------------------------------------------------|
| Payload          | Up to about 48,000 lbs                                                         |
| Deck             | Open deck, side-loadable. Step deck carries taller freight, up to about 10′ 2″ |
| Typical freight  | Structural steel, lumber, machinery, HVAC units, concrete pipe                 |
| Common corridors | Rust Belt, Gulf Coast industrial, Pacific Northwest timber routes              |
| Insurance        | \$100K–\$250K cargo, depending on freight value                                |

*Figures are industry-typical and vary by truck, trailer and broker.*

### Other equipment

- Power Only

- Box Truck

- Hotshot

## PAGE 4: Power Only

**Route:** /services/power-only

**SEO title:** Power Only Dispatch for Tractor Owners \| \[Company\]

**Meta description:** Power only dispatch for owner-operators with no
trailer of their own. Drop-and-hook freight, interchange paperwork
handled. Call \[Phone\].

**Breadcrumb:** Home / Services / Power Only

**Eyebrow:** Tractor only (bobtail)

**H1:** Power Only Dispatch

**Description:** Run your tractor on someone else’s trailer, with no
trailer cost on your books.

### How we dispatch Power Only

Power only means you bring the tractor and hook to a trailer owned by a
shipper, broker or another carrier. You carry no trailer purchase, lease
or maintenance cost. Most of this freight is drop-and-hook, which keeps
turns quick and idle time low. It suits regional runs and hub-to-hub
lanes. We find the loads, negotiate every rate, and handle the trailer
interchange paperwork, so you can drop one trailer and pick up the next
without delay.

### What we handle

- No trailer maintenance or lease costs

- Drop-and-hook freight with shipper and broker trailers

- Trailer interchange agreements handled

- Quick-turn regional and hub-to-hub runs

**Buttons:** Put this rig to work · Ask a question

### Spec sheet · Tractor only (bobtail)

| Label            | Detail                                                                   |
|------------------|--------------------------------------------------------------------------|
| Gross weight     | Up to 80,000 lbs GVW, depending on the trailer                           |
| Trailers pulled  | 53′ dry vans, reefers, containers and specialty chassis                  |
| Typical freight  | Pre-loaded trailers, port intermodal drayage, disaster-response trailers |
| Common corridors | Regional hub-to-hub, dedicated distribution centers                      |
| Insurance        | Trailer interchange coverage plus \$1M auto liability                    |

*Figures are industry-typical and vary by truck, trailer and broker.*

### Other equipment

- Box Truck

- Hotshot

- Dry Van

## PAGE 5: Box Truck

**Route:** /services/box-truck

**SEO title:** Box Truck Dispatch, CDL & Non-CDL \| \[Company\]

**Meta description:** Box truck dispatch for 26′ straight trucks, CDL or
non-CDL. Expedited and metro freight, liftgate pay negotiated. Call
\[Phone\].

**Breadcrumb:** Home / Services / Box Truck

**Eyebrow:** 26′ straight truck, CDL or non-CDL

**H1:** Box Truck Dispatch

**Description:** Metro, final-mile and expedited freight matched to what
your truck can carry.

### How we dispatch Box Truck

Box truck freight is metro and final-mile commercial work, plus
expedited runs a big rig can’t do efficiently. The match matters. We
check each load against your weight class, dimensions and liftgate
before we book it. Extra services like liftgate use and pallet-jack work
are real labor, so we negotiate them into the rate. Whether you hold a
CDL or not, your dispatcher keeps the loads fitted to your truck and
your schedule.

### What we handle

- Liftgate and pallet-jack accessorials negotiated

- Expedited and overnight freight

- Dock-high and ground-level deliveries

- Loads matched to CDL and non-CDL weight classes

**Buttons:** Put this rig to work · Ask a question

### Spec sheet · 26′ straight truck, CDL or non-CDL

| Label           | Detail                                                         |
|-----------------|----------------------------------------------------------------|
| Payload         | About 10,000–12,000 lbs                                        |
| Capacity        | About 1,700 cu ft, typically 12 standard pallets               |
| Typical freight | Final-mile commercial, furniture, medical supplies, auto parts |
| Typical range   | Regional runs, commonly 300–600 miles                          |
| Insurance       | Commonly \$1M auto liability + \$100K cargo                    |

*Figures are industry-typical and vary by truck, trailer and broker.*

### Other equipment

- Hotshot

- Dry Van

- Reefer

## PAGE 6: Hotshot

**Route:** /services/hotshot

**SEO title:** Hotshot Dispatch for Owner-Operators \| \[Company\]

**Meta description:** Hotshot dispatch for dually and gooseneck
operators. Partial loads stacked, weight limits checked, urgent freight
booked. Call \[Phone\].

**Breadcrumb:** Home / Services / Hotshot

**Eyebrow:** Class 3–5 dually + 40′ gooseneck

**H1:** Hotshot Dispatch

**Description:** Urgent and partial freight for dually and gooseneck
rigs, checked against your limits first.

### How we dispatch Hotshot

Hotshot freight is partial loads, hard weight limits and urgent
deliveries. Time matters, and so does staying legal on weight. We check
weight and deck limits before we book, so you never learn a load is
wrong at the shipper. Where it makes sense, we stack partials to fill
your deck and lift your earnings per trip. We negotiate every rate, and
we know the oilfield lanes where hotshot demand runs steady.

### What we handle

- Oil and gas equipment freight in TX, OK, NM and ND

- Partial and LTL load stacking

- Expedited, time-critical deliveries

- Weight and deck limits checked before booking

**Buttons:** Put this rig to work · Ask a question

### Spec sheet · Class 3–5 dually + 40′ gooseneck

| Label            | Detail                                                               |
|------------------|----------------------------------------------------------------------|
| Payload          | About 16,500–20,000 lbs                                              |
| Deck             | 40′ gooseneck with dovetail and ramps                                |
| Typical freight  | Oilfield pipe, compact tractors, construction components, rush cargo |
| Common corridors | Permian Basin (TX/NM), Bakken (ND), Midwest manufacturing hubs       |
| Insurance        | Per broker requirements. Ask us what your loads need                 |

*Figures are industry-typical and vary by truck, trailer and broker.*

### Other equipment

- Dry Van

- Reefer

- Flatbed & Step Deck

# SHARED BLOCKS (appear once, used on all 6 pages)

## Back office, handled

**Eyebrow:** What you don’t have to do

**Heading:** Back office, handled

**Intro:** You drive. We take care of the desk work that comes with
every load.

- Load searching & booking

- Rate negotiation on every load

- Broker setup packets

- Certificate of insurance requests

- Rate confirmation review

- Invoicing & BOL processing

- Factoring submissions

- Detention, layover & TONU claims

- Check-calls & broker updates

- Lane & home-time planning

## Getting started

**Heading:** Getting started

1.  **Submit your carrier packet.** Send your MC/DOT authority,
    certificate of insurance, W-9, and a Notice of Assignment if you
    factor.

2.  **Review the dispatch agreement.** Read it through and ask us
    anything before you sign.

3.  **Strategy & lane call.** We talk through your weekly gross target,
    operating states, home time and equipment.

4.  **Hit the road.** You approve loads, pick up and deliver. You get
    paid while we do the back office.

### Carrier packet checklist

- **MC/DOT authority.** Your active operating authority, in your name.

- **Certificate of insurance.** Brokers commonly require \$1,000,000
  auto liability and \$100,000 cargo.

- **W-9.** Signed and current.

- **Notice of Assignment (NOA).** Only if you factor.

**Buttons:** Start with Dispatch Fit · Contact us

# Part 3 · Dispatch Fit, Contact, FAQ, Privacy, final CTA

## 1. DISPATCH FIT PAGE (/dispatch-fit)

### SEO

- **Title (54 chars):** Dispatch Fit: Build Your Dispatch Profile \|
  \[Company\]

- **Meta description (152 chars):** Tell us your equipment, lanes and
  home time in about 2 minutes. Get matched with a dispatcher for your
  truck. Lower 48, owner-operators and fleets.

### Hero

- **Eyebrow:** Dispatch Fit · about 2 minutes

- **Heading:** Tell us how you run. We’ll plan around it.

- **Intro:** Dispatch Fit is a planning tool, not a load board. It shows
  no loads and promises no rates. It gives your dispatcher a clear
  picture of your truck, your lanes and your home time before the first
  call.

### Shared controls

- **Buttons:** Back / Continue

- **Progress label format:** 0X / 07 · Step name

- **Empty value in summary and side panel:** —

### Side panel: profile card

- **Card title:** Dispatch profile

- **Step counter:** Step 0X

- **Row labels:** Equipment / Operation / Home base / Lanes / Home time
  / Contact

- **Map labels:** “Base · \[State\]” (example: Base · Texas); “\[n\]
  regions” (example: 3 regions); “1 region” when n = 1; “Lower 48” when
  Anywhere is chosen

- **Map empty state:** Pick a state and your lanes. The map builds as
  you go.

### Step 1

- **Progress label:** 01 / 07 · Equipment

- **Question:** What do you haul with?

- **Helper:** Pick every type you run or want to run. Choose at least
  one.

- **Options (multi-select):**

  - Dry Van — 53′ enclosed dry van

  - Reefer — 53′ temperature-controlled reefer

  - Flatbed & Step Deck — 48′/53′ flatbed & step deck

  - Power Only — tractor only (bobtail)

  - Box Truck — 26′ straight truck, CDL or non-CDL

  - Hotshot — Class 3–5 dually + 40′ gooseneck

- **Note (dev):** Preselect from ?equipment=slug (dry-van, reefer,
  flatbed-step-deck, power-only, box-truck, hotshot).

- **Error:** Pick at least one equipment type to continue.

### Step 2

- **Progress label:** 02 / 07 · Operation

- **Question:** How is your operation set up?

- **Helper:** This tells us whether we are dispatching one truck or a
  fleet.

- **Options (single-select):**

  - Owner-operator — one truck, your own authority

  - Fleet — two or more trucks under your authority

- **If Fleet, label:** How many trucks?

  - 2–5 / 6–15 / 16+

- **Label (optional):** Authority status

  - Active MC, 90+ days / New MC, under 90 days / Authority in progress

- **Errors:**

  - Choose owner-operator or fleet to continue.

  - Tell us how many trucks you run.

### Step 3

- **Progress label:** 03 / 07 · Home base

- **Question:** Where is your truck based?

- **Helper:** Your home base sets where we look for pickups.

- **Fields:**

  - State (select, 48 contiguous states)

  - City (optional)

  - How far will you deadhead to a pickup?

    - Up to 50 mi / Up to 100 mi / Up to 150 mi / Up to 250 mi /
      Flexible

- **Errors:**

  - Select your home state.

  - Choose how far you will deadhead.

### Step 4

- **Progress label:** 04 / 07 · Lanes

- **Question:** Where do you want to run?

- **Helper:** Pick your regions. The lane map builds as you choose.

- **Regions (multi-select):**

  - Midwest Corridor

  - Texas & Gulf South

  - Southeast & Florida

  - Northeast Corridor

  - West Coast & Rockies

  - Anywhere in the lower 48

- **Type of runs (optional):** Local / Regional / Over the road

- **Specific lanes (optional text):**

  - Placeholder: e.g. Dallas, TX to Atlanta, GA and back

- **Error:** Pick at least one region to continue.

### Step 5

- **Progress label:** 05 / 07 · Preferences

- **Question:** What does a good week look like?

- **Helper:** Home time and preferences help us skip loads that don’t
  fit.

- **Home time (single-select):**

  - Home daily / Home on weekends / Out about a week / Out 2+ weeks /
    Flexible

- **Dispatch preferences (optional, multi-select):**

  - Prefer drop & hook

  - No-touch freight only

  - Team drivers

  - Open to weekend runs

  - TWIC / port access

  - Hazmat endorsed

- **Anything else your dispatcher should know? (optional textarea):**

  - Placeholder: e.g. No NYC deliveries. Need to be home Thursday
    nights. Reefer pre-cool is fine.

- **Error:** Choose your home time to continue.

### Step 6

- **Progress label:** 06 / 07 · Contact

- **Question:** How do we reach you?

- **Helper:** A dispatcher will use this to follow up. We don’t share it
  for marketing.

- **Fields:**

  - Your name

  - Company (optional)

  - Phone

  - Email

  - MC or USDOT number (optional). Placeholder: e.g. MC-123456

  - Preferred contact method: Phone call / Text message / Email

  - Best time to reach you (optional): Morning / Afternoon / Evening /
    Anytime

- **Errors:**

  - Name: Enter your name.

  - Phone: Enter a valid US phone number, like (555) 123-4567.

  - Email: Enter a valid email address, like name@example.com.

  - Contact method: Choose how you want us to reach you.

### Step 7

- **Progress label:** 07 / 07 · Review & send

- **Heading:** Check your profile

- **Helper:** Make sure everything looks right. You can edit any step
  before you send.

- **Summary labels (each with an “Edit” link back to its step):**

  - Equipment — Edit

  - Operation — Edit

  - Home base — Edit

  - Lanes — Edit

  - Preferences — Edit

  - Contact — Edit

- **Consent checkbox:** I agree that \[Company\] may contact me by
  phone, text and email about dispatch services. Message and data rates
  may apply. I can opt out at any time. See our Privacy Policy.

- **Consent error:** Check the box to let us contact you, then send your
  profile.

- **Button:** Send my profile

- **Sending state:** Sending…

### Success screen

- **Heading:** Profile received.

- **Body:** Our team reviews every profile. A dispatcher will reach out
  by your preferred method within one business day.

- **Buttons:** See how dispatch works / Back to home

### Error screen (send failed)

- **Heading:** We couldn’t send your profile.

- **Body:** Something went wrong on our end. Your answers are still on
  this page. Try again, or reach us directly at \[Phone\] or \[Email\].

- **Buttons:** Try again / Call \[Phone\] / Email us

### Email to the carrier: confirming receipt

- **Subject:** We got your Dispatch Fit profile \| \[Company\]

- **Body:**

> Hi {{name}},
>
> Thanks for sending your Dispatch Fit profile. Our team is reviewing it
> now.
>
> A dispatcher will reach out by {{preferred_contact_method}} within one
> business day.
>
> Here is what you sent:
>
> {{profile_summary}}
>
> To speed things up, have these ready: your active MC/DOT authority,
> your certificate of insurance, a signed W-9, and a Notice of
> Assignment if you factor.
>
> Need to change something? Reply to this email or call \[Phone\].
>
> \[Company\] \[Phone\] · \[Email\] \[Address\]

### Internal lead notification to the dispatch team

- **Subject format:** New Dispatch Fit lead: {{name}} ·
  {{equipment_list}} · {{home_state}}

- **Body:**

> New Dispatch Fit profile. Follow up within one business day.
>
> EQUIPMENT: {{equipment_list}} OPERATION: {{operation}} TRUCK COUNT
> (fleet only): {{truck_count}} AUTHORITY STATUS: {{authority_status}}
> HOME STATE: {{home_state}} HOME CITY: {{home_city}} DEADHEAD RANGE:
> {{deadhead_range}} REGIONS: {{regions}} TYPE OF RUNS: {{run_types}}
> SPECIFIC LANES: {{specific_lanes}} HOME TIME: {{home_time}} DISPATCH
> PREFERENCES: {{dispatch_preferences}} NOTES: {{notes}} NAME: {{name}}
> COMPANY: {{company}} PHONE: {{phone}} EMAIL: {{email}} MC / USDOT:
> {{mc_usdot}} PREFERRED CONTACT METHOD: {{contact_method}} BEST TIME TO
> REACH: {{best_time}} SMS/PHONE CONSENT: {{consent_yes_no}} at
> {{consent_timestamp}} SOURCE: {{page_url}} {{utm_params}} SUBMITTED:
> {{timestamp}}

(Empty fields print as “—”.)

### “Before you send” mini-FAQ

**Heading:** Before you send

**What happens after I send my profile?** Our team reviews it. A
dispatcher then contacts you by your preferred method within one
business day. You talk through your equipment, lanes and home time. If
it’s a fit, you get a written dispatch agreement with the fee explained
up front. Nothing starts until you sign it.

**What documents do I need?** To start dispatching you need active
MC/DOT authority, a certificate of insurance, and a signed W-9. Brokers
commonly require \$1M auto liability and \$100K cargo coverage. If you
use a factoring company, we also need your Notice of Assignment. You
don’t need them to send a profile.

**Do you work with new MC authorities?** Yes. We work with new MC
authorities under 90 days. Some brokers require 90 days of authority,
but many don’t. We target the ones that don’t. You can mark “New MC,
under 90 days” in step 2.

## 2. CONTACT PAGE (/contact)

### SEO

- **Title (49 chars):** Contact the Dispatch Desk \| \[Company\]

- **Meta description (145 chars):** Call, email or send a message to the
  \[Company\] dispatch desk. We reply within one business day. Or start
  with Dispatch Fit and skip the back and forth.

### Page header

- **Breadcrumb:** Home / Contact

- **Eyebrow:** Contact

- **Heading:** Talk to the dispatch desk.

- **Intro:** Questions about dispatch, pricing or getting started? Send
  us a message or call. Our team replies within one business day.

### Block: Reach the dispatch desk

- **Heading:** Reach the dispatch desk

- **Phone:** \[Phone\]

- **Email:** \[Email\]

- **Office:** \[Address\]

### Card: Faster route

- **Heading:** Faster route

- **Sentence:** Tell us your equipment, lanes and home time in about 2
  minutes, and your dispatcher starts with the full picture.

- **Button:** Start with Dispatch Fit

### Form

- **Heading:** Send us a message

- **Fields:**

  - Your name

  - Company (optional)

  - Email

  - Phone

  - Equipment (optional select): Dry Van / Reefer / Flatbed & Step Deck
    / Power Only / Box Truck / Hotshot

  - MC or USDOT (optional). Placeholder: e.g. MC-123456

  - Preferred contact method (optional): Phone call / Text message /
    Email

  - How can we help? (textarea). Placeholder: e.g. I run a dry van out
    of Ohio and want to know how your fee works.

- **Button:** Send message

- **Privacy note:** We use your details only to reply to you. See our
  Privacy Policy.

- **Success:** Message sent. Thanks. Our team will reply within one
  business day.

- **Error:** We couldn’t send your message. Please try again, or contact
  us at \[Phone\] or \[Email\].

- **Validation:**

  - Name: Enter your name.

  - Email: Enter a valid email address, like name@example.com.

  - Phone: Enter a valid US phone number, like (555) 123-4567.

  - Message: Tell us how we can help.

  - Contact method (if phone/text chosen and phone empty): Add a phone
    number so we can reach you that way.

## 3. FAQ PAGE (/faq)

### SEO

- **Title (51 chars):** Truck Dispatch FAQ: Pay, Fees & Setup \|
  \[Company\]

- **Meta description (152 chars):** Straight answers on documents, new
  MC authorities, rates, paperwork, pay and cost. How \[Company\]
  dispatches owner-operators and fleets in the lower 48.

### Page header

- **Breadcrumb:** Home / FAQ

- **Eyebrow:** FAQ

- **Heading:** Straight answers about dispatch.

- **Intro:** How we work, what we need from you, and how you get paid.
  If your question isn’t here, ask us.

### Block: Still have a question?

- **Heading:** Still have a question?

- **Line:** Call, email or send a message. We reply within one business
  day.

- **Button:** Contact us

### Getting started

**1. What documents do I need to get started?** \[HOME PREVIEW\] You
need active MC/DOT authority, a certificate of insurance, and a signed
W-9. Brokers commonly require \$1M auto liability and \$100K cargo
coverage. If you use a factoring company, we also need your Notice of
Assignment. With these in hand, we can submit broker setup packets and
request COIs for you.

**2. Do you work with new MC authorities (under 90 days)?** \[HOME
PREVIEW\] Yes. Some brokers require 90 days of active authority. Many
don’t. We focus on the brokers that work with new MC authorities, so you
can start moving freight sooner. Expect a smaller pool of brokers at
first. It grows as your authority ages and your record builds.

**3. Do you work with owner-operators and fleets?** Yes, both. We
dispatch single-truck owner-operators and small and mid-size fleets. You
need your own MC/DOT authority. We cover the lower 48 states. Fleets get
dispatchers who learn each truck’s lanes and home time. Tell us your
setup in Dispatch Fit and we’ll match you with the right dispatcher.

**4. What equipment do you dispatch?** We dispatch dry van, reefer,
flatbed and step deck, power only, 26′ box truck (CDL and non-CDL), and
hotshot. If you run more than one type, tell us. We can plan around each
truck. If your equipment isn’t on the list, contact us and ask.

### How dispatch works

**5. Do you ever practice forced dispatch?** \[HOME PREVIEW\] No. We
never force a load on you. We present options, and you decide. Every
rate confirmation needs your approval before we book anything. If a load
doesn’t fit your lane, your home time or your numbers, you pass, and
that’s the end of it. It’s your truck and your authority.

**6. How do you negotiate rates?** We negotiate using lane trends,
broker reputation and how urgent the freight is. We push for a fair
rate, not just a fast yes. We can’t promise a specific rate or earnings,
because the market moves. You see the rate and the terms before you
approve anything.

**7. Will you handle broker setup and paperwork?** Yes. We handle broker
setup packets, COI requests, rate confirmations, invoicing and BOL
processing. That takes the admin off your day so you can drive and rest.
You still approve each load. You keep copies of everything that goes out
under your name.

**8. What about detention, layover and TONU?** We document detention,
layover and TONU (truck order not used), and we pursue them from the
broker. Keep your timestamps and tell us when something goes wrong. We
build the paper trail and make the claim. We can’t promise every request
is paid, but we don’t let it slide.

### Pay & pricing

**9. How and when do I get paid for the freight I deliver?** \[HOME
PREVIEW\] The broker or your factoring company pays you directly. We
never touch your freight money. Timing depends on the broker’s payment
terms, or on your factoring agreement if you factor. We handle invoicing
and BOL submission so the clock starts as soon as the delivery is
documented.

**10. What does dispatch cost?** \[HOME PREVIEW\] Our fee is \[fee %\]
of gross load value. The exact percentage depends on your equipment and
weekly volume. We explain it up front in a written dispatch agreement,
before you commit to anything. No surprise charges. Read it, ask
questions, and sign only when it makes sense for you.

### Dispatch Fit

**11. What happens after I send my Dispatch Fit profile?** Our team
reviews your profile. A dispatcher then reaches out by your preferred
contact method within one business day. You talk through equipment,
lanes and home time. If it’s a fit, we send a written dispatch
agreement. Nothing starts until you approve it.

### Homepage FAQ preview (5 questions, in this order)

1.  What documents do I need to get started?

2.  Do you work with new MC authorities (under 90 days)?

3.  Do you ever practice forced dispatch?

4.  How and when do I get paid for the freight I deliver?

5.  What does dispatch cost?

Preview link: “See all questions” → /faq

## 4. PRIVACY POLICY OUTLINE (/privacy-policy)

> **Draft — have this reviewed by a lawyer before publishing.**

**Title:** Privacy Policy **Last updated:** \[date\]

**Who we are.** \[Company\] (“we”, “us”) provides truck dispatch
services. This policy explains what we collect through our website and
forms, and what we do with it. Contact details are at the bottom.

**What we collect.** When you use Dispatch Fit or the contact form, we
collect your name, company, phone, email, MC or USDOT number, equipment,
home base, lanes, home time, preferences, notes, and your preferred
contact method and time. We also collect basic usage data such as pages
visited and device type.

**How we use it.** We use your information to review your profile,
contact you about dispatch, answer your questions, and improve our
website and services. We don’t use it for anything unrelated.

**Phone, text and email consent.** When you check the consent box, you
agree that we may contact you by phone, text and email about dispatch
services. Message and data rates may apply. You can reply STOP to texts
or ask us to stop at any time. \[Lawyer: confirm carrier and TCPA
requirements and message frequency wording.\]

**Sharing.** We don’t sell your personal information. We share it only
with service providers that help us run our business, such as email,
form, hosting and analytics providers, and when the law requires it. If
we later set up a broker or factoring company on your behalf, we share
only what is needed, and only with your approval.

**Retention.** We keep your information as long as needed to respond to
you, provide services and meet legal obligations. \[Lawyer: set
retention periods.\]

**Security.** We use reasonable safeguards to protect your information.
No website or system is completely secure, so we can’t guarantee
absolute security.

**Your choices and rights.** You can ask to see, correct or delete your
information, and you can opt out of marketing messages at any time.
Depending on your state, you may have additional rights. \[Lawyer: add
state-specific disclosures, e.g. CCPA.\]

**Cookies and analytics.** We use cookies and similar tools to make the
site work and to understand how it is used. You can block or delete
cookies in your browser settings. \[Lawyer: list analytics tools; add
banner if needed.\]

**Children.** Our services are for businesses and professional drivers.
We don’t knowingly collect information from anyone under 18.

**Changes to this policy.** We may update this policy. We’ll post the
new version here with an updated date.

**Contact us.** Questions or requests: \[Email\] · \[Phone\] ·
\[Address\].

## 5. SHARED FINAL CTA BLOCK (inner pages)

- **Label:** Next exit

- **Heading:** Ready to run with a dispatcher who works for you?

- **Sentence:** Tell us your equipment, lanes and home time. It takes
  about 2 minutes.

- **Button:** Start with Dispatch Fit

- **Phone:** \[Phone\]

- **Email:** \[Email\]
