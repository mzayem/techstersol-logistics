# Build prompt: Techstersol Logistics website (saved copy; overrides docs/techstersol-website-requirements.md)

Marketing site for **Techstersol Logistics**, US truck dispatch for owner-operators and small fleets. Main job: turn carriers into qualified leads via a 7-step "Dispatch Fit" form. Work in phases (section 8); stop after each for review.

## 1. Source of truth

- `docs/techstersol-website-requirements.md` = requirements AND full copy. Use copy word for word unless this file changes it. THIS FILE OVERRIDES IT.
- Placeholders ([Company], [Phone], [Email], [Address], [MC number], [USDOT number], [fee %], [Year]) come from the settings record, never hard-coded in components.
- Do NOT copy text/code/images/branding from jthauling.vercel.app or "Milemark". Build fresh.

## 2. Company details (settings seed)

Company: Techstersol Logistics ("A Techstersol company" in footer). Domain: logistics.techstersol.com. Public email: info@logistics.techstersol.com (header, footer, contact, CTAs, mailto, carrier reply-to). Dispatch team email: logistics@techstersol.com. Phone `+1 ‪(602) 529-1924‬` PLACEHOLDER. Address PLACEHOLDER (empty/hidden). MC/USDOT empty. Languages: English, Punjabi, Hindi, Urdu. Hours: PLACEHOLDER e.g. Mon–Sat, 7 AM–7 PM Central. Fee undecided.

- All in ONE settings record (DB later, editable in /admin). Notification recipients (both emails) is an admin setting.
- `phoneIsPlaceholder=true`: show number, dev console warning, yellow "Placeholder data in use" banner in /admin only. `tel:` links come from the setting.
- Empty MC/USDOT/address: HIDE those lines everywhere (footer, contact, structured data). Never render empty labels or fake numbers.
- Keep `TODO_CONTENT.md` listing every placeholder in use.

## 3. Changes to the requirements

1. Fee undecided. Settings `feeMode` hidden|percent|flatWeekly + `feeValue`, default hidden. When hidden, every place stating the fee (How it works step 2, FAQ "What does dispatch cost?", mini-FAQ, contact form placeholder) says: "Our fee is explained in writing in your dispatch agreement before you sign. No hidden charges." Remove "Our fee is a percentage of gross load value" from hard-coded copy.
2. No invented proof: no testimonials, star ratings, "loads moved", "on-time %", average-rate stats unless entered in admin; stats rows read admin and hide when empty. Non-numeric trust chips OK (No forced dispatch · Direct broker setup · Paperwork handled).
3. New homepage order: Hero (signature scroll scene) · 01 Who we are · 02 Services · 03 Hot lanes this week (new) · 04 Spec sheet · 05 How it works · 06 Dispatch in your language (new) · 07 Why us · 08 Dispatch Fit · 09 FAQ · Final CTA "Next exit".
4. About page: add short "Talk in your language" block reusing the language cards; keep "Where we dispatch" regions exactly as in requirements.
5. Contact page: add "Languages: English · Punjabi · Hindi · Urdu" and dispatch desk hours to the "Reach the dispatch desk" block.
6. Footer: "A Techstersol company" + languages line.
7. Everything else (14 routes, header, footer, equipment data, Dispatch Fit fields, contact form, FAQ, admin, emails, SEO, a11y, performance) as in requirements.

# 4. EXPERIENCE DESIGN — CINEMATIC 3D FREIGHT JOURNEY

## 4.0 Creative Vision & Design Philosophy

Build Techstersol Logistics as a premium, cinematic, interactive digital experience.

This must NOT look like:

- A generic trucking or logistics company template.
- A typical corporate website with a hero image and cards.
- A dashboard disguised as a marketing website.
- A collection of unrelated sections with fade-in animations.
- A cartoonish 3D animation or gaming interface.

The experience should feel like a combination of:

- A premium automotive advertising campaign.
- A cinematic trucking documentary.
- A sophisticated freight operations control room.
- An editorial-style premium business website.

### The central creative concept

**"LOAD. NEGOTIATE. ROLL."**

The entire homepage should communicate the journey of a freight shipment.

A truck is the central visual character throughout the experience.

The visitor should experience a continuous visual journey:

1. A truck arrives at a loading dock.
2. Freight containers/pallets are loaded onto the trailer.
3. Dispatch negotiations happen.
4. The trailer doors close.
5. The truck connects to its tractor.
6. The truck accelerates onto an American highway.
7. The truck continues travelling as website sections transition around it.
8. The journey reaches its destination.
9. The final section presents the next opportunity: working with Techstersol Logistics.

**Important:** The truck must not simply disappear after the hero section. Its movement should establish the visual identity of the entire homepage.

The visitor should feel that scrolling is controlling the journey.

---

## 4.1 Core UI Direction

### Visual identity

Use a premium industrial aesthetic with cinematic lighting, realistic materials, restrained colours and strong typography.

Design tokens:

- Charcoal: #0B0F14
- Deep navy: #0F1B2D
- Off-white: #F4F2EE
- Amber: #F5A524
- Status green: #1F8A4C
- Dark text: #11161D
- Light text: #E8EAED

### Typography

- Headings: Barlow Condensed or Oswald.
- Body: Inter.
- Operational labels: IBM Plex Mono or equivalent.
- Punjabi: Noto Sans Gurmukhi.
- Hindi: Noto Sans Devanagari.
- Urdu and Shahmukhi: Noto Nastaliq Urdu.

Headings should be large, confident and editorial.

Use uppercase headings where appropriate.

Use small monospace labels for operational information:

MILE 001
LOAD STATUS: IN TRANSIT
DISPATCH OPERATIONS
LANE: CHICAGO → ATLANTA

Avoid excessive rounded cards, oversized pill buttons, gradients and unnecessary shadows.

### Visual materials

Use:

- Dark brushed metal.
- Realistic truck paint.
- Glass overlays.
- Subtle reflections.
- Concrete loading docks.
- Asphalt and highway surfaces.
- Industrial lighting.
- Restrained amber illumination.
- Thin technical borders.

Use subtle film grain on dark sections.

The result should look sophisticated at both 375px mobile and 1440px desktop widths.

---

## 4.2 Signature Interaction — Scroll Controls the Truck

This is the most important design requirement.

Create a scroll-driven 3D experience using React Three Fiber, Three.js, GSAP and ScrollTrigger.

The 3D scene should be integrated into the page layout rather than presented as an isolated animation.

### Camera behaviour

Use a cinematic camera system.

The camera should:

- Start with an establishing shot of the loading dock.
- Gradually move closer during loading.
- Shift perspective during dispatch negotiations.
- Follow the truck as it leaves the dock.
- Transition into a side-following highway camera.
- Change between side, three-quarter rear and wide tracking shots.
- Maintain a natural sense of speed and scale.

Camera movement must be smooth and controlled by scroll progress.

Avoid sudden camera cuts unless intentionally used for a scene transition.

### Truck behaviour

The truck must have realistic proportions and believable movement.

Animate:

- Tractor and trailer movement.
- Trailer wheels.
- Suspension response where appropriate.
- Trailer doors.
- Cargo loading.
- Truck acceleration.
- Relative road movement.
- Environmental parallax.
- Lighting and reflections.

Do not use a toy-like truck model.

Prefer a realistic 53-foot dry van semi-truck.

Use a consistent truck model across the homepage wherever practical.

### Scroll choreography

The homepage should have several cinematic sequences.

#### Scene A — Loading dock

Scroll progress: 0–20%

Visual:

- Industrial warehouse at night.
- A realistic 53-foot trailer positioned at the loading dock.
- Cinematic overhead lighting.
- Loading equipment and palletized freight.

Interaction:

- As the user scrolls, freight pallets descend into the trailer.
- Each pallet should have believable weight and movement.
- The trailer gradually fills.
- Camera moves closer to the loading process.

HUD:

LOAD 1 OF 4
42,000 LBS
EQUIPMENT: DRY VAN

Content:

01 — WE FIND THE LOAD

#### Scene B — Negotiation

Scroll progress: 20–40%

Visual:

- Camera transitions toward a close-up operational composition.
- Truck remains visible in the background.
- A sophisticated glass dispatch communication panel appears.

Panel:

- Live-call visual indicator.
- Animated waveform.
- Call duration.
- Typed conversation.
- Rate confirmation notification.

Use the supplied illustrative broker conversation.

The conversation must be clearly presented as an illustrative example, not a real recorded call or actual transaction.

Content:

02 — WE NEGOTIATE. YOU DECIDE.

#### Scene C — Departure

Scroll progress: 40–55%

Visual:

- Trailer doors close.
- Truck connects to its tractor if the chosen model separates these elements.
- Headlights illuminate.
- Wheels begin moving.
- Truck pulls away from the loading dock.

Camera transitions from a stationary cinematic view into a tracking shot.

Content:

03 — YOU ROLL. WE HANDLE THE PAPERWORK.

#### Scene D — Highway journey

Scroll progress: 55–100%

This is where the experience becomes distinctive.

The truck should continue travelling along an American interstate.

Use:

- Realistic road geometry.
- Lane markings.
- Roadside barriers.
- Highway signs.
- Subtle environmental scenery.
- Day/night lighting transitions where appropriate.
- Moving road textures and environmental parallax.

The truck should remain the primary visual anchor.

The website content should appear alongside or above the moving scene without obstructing the truck.

As the visitor scrolls:

- The truck advances.
- The camera tracks it.
- Roadside scenery moves naturally.
- Highway signs introduce upcoming sections.
- Content panels enter and leave the scene.
- The visual environment transitions to support the next section.

Use the following mile markers:

MILE 001 — WHO WE ARE
MILE 002 — SERVICES
MILE 003 — HOT LANES
MILE 004 — EQUIPMENT
MILE 005 — HOW IT WORKS
MILE 006 — LANGUAGE
MILE 007 — WHY TECHSTERSOL
MILE 008 — DISPATCH FIT

These are visual navigation markers, not claims about real-world mileage.

### Content composition

Do not put every section inside a floating glass card.

Use a mixture of:

- Full-width editorial sections.
- Split-screen content.
- Large typography overlays.
- Asymmetric grids.
- Minimal glass panels.
- Full-bleed photography.
- Technical data layouts.
- Negative space.

The truck should remain visible without making the content difficult to read.

### Critical implementation requirement

Do not simulate the entire experience using CSS transforms on a static truck image.

The desktop experience must use an actual 3D scene with a camera and animated objects.

Use glTF models and proper lighting.

Use primitives only as temporary development assets.

---

## 4.3 Scroll-Driven Content Composition

The website should have a visual rhythm.

Do not make every section look identical.

Use this composition system:

| Section      | Visual treatment                            |
| ------------ | ------------------------------------------- |
| Hero         | Full-screen cinematic 3D                    |
| Who we are   | Editorial split-screen                      |
| Services     | Large asymmetric service composition        |
| Hot lanes    | Freight departures board                    |
| Equipment    | Interactive technical specification layout  |
| How it works | Scroll-driven operational sequence          |
| Languages    | Typography-focused language cards           |
| Why us       | Dark editorial layout with trust indicators |
| Dispatch Fit | High-conversion interactive experience      |
| FAQ          | Minimal accordion                           |
| Final CTA    | Cinematic highway destination               |

Transitions between sections should feel intentional.

Use background changes, camera movement, typography and visual continuity to connect sections.

Do not use unnecessary animation on every element.

---

## 4.4 Homepage Section Design Specifications

### 01 — Who We Are

Use an editorial composition.

Large heading:

BUILT AROUND YOUR TRUCK.

Use an image or 3D scene showing a truck at a modern freight facility.

Place copy alongside the visual.

Use a small operational information column for:

- Independent owner-operators.
- Small fleets.
- US freight dispatch.
- Direct carrier relationships.

Only display factual information supplied in the company requirements or admin settings.

### 02 — Services

Avoid ordinary service cards.

Use a visually rich grid with large typography and industrial imagery.

Each service should have:

- A clear title.
- Short description.
- Relevant visual.
- Small technical identifier.
- Consistent interaction.

Use restrained hover movement and image depth.

### 03 — Hot Lanes This Week

Create a premium freight departures board.

The board should resemble a modern airport departures display redesigned for American freight operations.

Use:

- Split-flap typography.
- Monospace route information.
- Thin amber separators.
- Status indicators.
- Subtle entry animations.

Do not make it look like a conventional HTML table.

Keep all lane data connected to the admin-managed database.

### 04 — Equipment

Create an interactive equipment specification experience.

Each equipment tab should change:

- Realistic line-art silhouette.
- Equipment name.
- Description.
- Compatible freight information.
- Technical specification.

Use a clean technical layout with a large equipment illustration.

### 05 — How It Works

Create a four-step visual sequence.

Use a pinned scroll section with an animated progress rail.

As the visitor scrolls:

- Current step becomes active.
- Previous steps remain completed.
- Supporting visuals transition.
- Progress marker advances.

The section should feel like a clear operational journey, not a generic timeline.

### 06 — Dispatch in Your Language

Create an editorial typography-driven section.

Use four language cards with proper native scripts.

The cards should feel premium, spacious and respectful of each script's visual character.

Do not use flags or emoji.

Use subtle animated waveforms on hover/focus.

### 07 — Why Techstersol

Use a dark, confident editorial composition.

Display the actual service commitments:

- No forced dispatch.
- Direct broker setup.
- Paperwork handled.
- You approve the load.
- Carriers receive payment directly from the broker or factoring company.

Do not invent testimonials, statistics, certifications or operational achievements.

### 08 — Dispatch Fit

This is the main conversion section.

It should feel like a professional carrier onboarding interface.

Use a dark industrial background with:

- A clear progress indicator.
- One question at a time.
- A compact route map.
- Equipment selection.
- Professional form controls.
- Clear validation.
- Strong next/back controls.

The experience should be smooth, accessible and easy to complete.

### 09 — FAQ

Use a minimal editorial accordion.

Avoid large rounded FAQ cards.

Use thin dividers, clear typography and subtle expand/collapse movement.

### Final CTA — Next Exit

Create a cinematic closing scene.

The truck approaches a highway exit sign.

The sign reads:

NEXT EXIT

The background should gradually darken.

Place the final CTA in the foreground.

Headline:

YOUR TRUCK. YOUR TERMS. LET'S GET MOVING.

Primary action:

CHECK YOUR DISPATCH FIT

Secondary action:

TALK TO OUR TEAM

This should be visually memorable without becoming theatrical or distracting.

---

## 4.5 Animation Quality Standards

Animation must feel expensive, controlled and physically believable.

Use:

- GSAP and ScrollTrigger for complex scroll timelines.
- React Three Fiber for 3D scenes.
- Drei for 3D helpers.
- Motion for interface transitions.
- Lenis for optional smooth scrolling.

### Motion characteristics

Preferred easing:

- power2.out
- power3.inOut
- expo.out

Preferred duration:

- Micro-interactions: 150–300ms.
- Interface transitions: 300–600ms.
- Section reveals: 500–800ms.
- Cinematic scenes: 800–1500ms.

Avoid:

- Bounce effects.
- Elastic transitions.
- Excessive parallax.
- Constant floating animations.
- Unnecessary spinning objects.
- Aggressive zoom effects.
- Animations that interfere with reading.
- Scroll hijacking.

Scroll should remain natural.

Use pinning only where it adds meaningful storytelling.

Do not force visitors to complete long animation sequences before accessing important content or CTAs.

---

## 4.6 Navigation and Interface

Create a premium, minimal header.

Desktop:

- Logo on the left.
- Navigation centered or aligned right.
- Contact action.
- Dispatch Fit CTA.

The header should begin transparent over the hero and transition into a solid dark surface after scrolling.

Use a subtle backdrop blur only when appropriate.

Mobile:

- Compact logo.
- Accessible menu button.
- Clear Dispatch Fit CTA.
- No oversized navigation.

Include a discreet scroll progress indicator or current mile marker.

Navigation must remain usable independently of the 3D experience.

---

## 4.7 Responsive 3D Experience

Desktop and mobile must be treated as different compositions.

### Desktop — 1024px and above

- Full interactive 3D truck.
- Scroll-controlled camera.
- Detailed environment.
- Cinematic tracking shots.
- Full visual effects where performance permits.

### Tablet — 768px to 1023px

- Simplified 3D geometry.
- Reduced environmental complexity.
- Shorter animation sequences.
- Reduced post-processing.
- Maintain the storytelling.

### Mobile — 375px to 767px

Do not simply shrink the desktop 3D scene.

Use a separate mobile composition:

- Optimized looping video, where appropriate.
- Lightweight 2D animation or SVG.
- Static scene transitions.
- Reduced parallax.
- Simplified content layouts.
- Touch-friendly interactions.

The truck must remain visible and recognizable.

The website must remain fully usable without WebGL.

### Reduced motion

Respect prefers-reduced-motion.

When enabled:

- Disable scroll pinning.
- Disable continuous camera movement.
- Disable unnecessary transitions.
- Show the final or representative static truck scene.
- Display the negotiation transcript without typing animation.
- Keep all content and functionality accessible.

---

## 4.8 Visual Asset Direction

Use realistic, premium commercial truck visuals.

Preferred:

- Realistic American semi-trucks.
- 53-foot dry van trailers.
- Freight loading facilities.
- Palletized cargo.
- American interstate highways.
- Industrial warehouses.
- Professional dispatch environments.

Never use:

- Cartoon trucks.
- Toy vehicles.
- Clip-art illustrations.
- Airplanes.
- Ships.
- Maritime logistics imagery.
- Generic corporate stock illustrations.

Use original or properly licensed 3D models.

Maintain a consistent truck design across all scenes.

Record asset sources and licenses in CREDITS.md.

---

## 4.9 Performance and Engineering Requirements

The visual experience must not compromise the website's conversion performance.

Requirements:

- Load the initial page content before initializing expensive 3D assets.
- Lazy-load 3D scenes.
- Use a poster image immediately.
- Optimize glTF models and textures.
- Use compressed textures where supported.
- Avoid unnecessary real-time shadows.
- Limit draw calls.
- Use instancing where appropriate.
- Pause rendering when scenes are not visible.
- Dispose of GPU resources correctly.
- Avoid layout shifts during scene loading.
- Maintain readable content while WebGL initializes.
- Avoid loading all 3D assets on every route.

Set a performance budget and measure actual results.

Target:

- LCP under 2.5 seconds.
- CLS under 0.1.
- INP under 200ms.

These are targets, not guaranteed results.

If a cinematic effect significantly damages performance, simplify the effect rather than sacrificing usability.

---

## 4.10 Implementation Discipline

Build the visual experience in layers.

1. Complete the static page layout.
2. Establish typography, spacing and responsive behaviour.
3. Implement the truck scene and camera.
4. Connect the scene to scroll progress.
5. Implement content transitions.
6. Add environmental details and lighting.
7. Implement mobile alternatives.
8. Test reduced-motion behaviour.
9. Optimize performance.

Do not build the entire animation system before the basic website is functional.

Keep 3D scene logic separate from content components.

Use reusable scene components and centralized animation timelines.

Keep all content editable independently of the 3D scene.

**The most important acceptance criterion:**

When a visitor scrolls through the homepage, it should feel as though they are following one truck through a complete freight journey. The truck's movement, camera, environment, mile markers and content transitions should work together as one coherent experience.

The result should be memorable, premium and professional—not an animation demonstration.

## 5. New sections

### 5.1 "03 · Hot lanes this week"

Dark split-flap "departures board". Heading "Hot lanes this week". Intro: "A look at the lanes our desk is working right now. Tap a lane to see details." Columns: From · To · Equipment · Pickup day · Status (optional Rate per mile). Status chips: Hot (amber, pulsing dot), Filling (outline amber), Booked (green, check). Rows flip in like split-flap on enter view (~0.8s total, staggered). Mobile: stacked cards, tap flips (3D, 0.5s) to back: equipment spec line, typical freight, "Put this rig to work" → `/dispatch-fit?equipment=[slug]`. "Updated [date]" from latest admin edit. `hot_lanes` table (origin city/state, destination city/state, equipment slug, pickup day, status, optional rate/mi, isSample, sort order). Rates hidden by default (`showLaneRates` off); when shown add footnote "Rates move daily. Shown for reference only, not a quote." Seed 6 sample lanes (isSample, no rates): Chicago IL→Atlanta GA (Dry Van); Fresno CA→Dallas TX (Reefer); Houston TX→Memphis TN (Flatbed & Step Deck); Columbus OH→Charlotte NC (Dry Van); Laredo TX→Kansas City MO (Power Only); Midland TX→Oklahoma City OK (Hotshot). While any sample lane is visible show "Example lanes" tag by heading. Section footer button "See if we fit your operation" → Dispatch Fit.

### 5.2 "06 · Dispatch in your language"

Heading "Dispatch in your language". Intro: "We handle brokers in English. You can talk to your dispatcher in the language you're most comfortable with." Four cards (2×2 mobile): English "Hello"; Punjabi "ਸਤ ਸ੍ਰੀ ਅਕਾਲ" (Gurmukhi) with "ست سری اکال" (Shahmukhi) beneath, ਪੰਜਾਬੀ / پنجابی; Hindi "नमस्ते", हिन्दी; Urdu "السلام علیکم", اردو — each with English name below. Cards rise in staggered; hover/focus (auto-cycle 3s on mobile) animates a thin waveform ~1.2s and amber border. Bullets: "Load details, rate cons and changes explained in your language." / "Broker calls, setup packets and paperwork handled in English by us." / "One dispatcher who knows your truck, your lanes and your home time." Button "Talk to a dispatcher" → /contact. Fonts: Noto Sans Gurmukhi, Noto Sans Devanagari, Noto Nastaliq Urdu via next/font subset. Urdu/Shahmukhi `dir="rtl"` `lang="ur"`/`lang="pa-Arab"`; others `lang="pa"`, `lang="hi"`. Comment + TODO line: "Native speaker to proofread greetings." Site stays English; structure for later next-intl.

## 6. Tech stack

Next.js App Router + strict TS, Tailwind; R3F + drei, GSAP + ScrollTrigger, Lenis, Motion; React Hook Form + Zod (shared schemas); Postgres (Neon) with Prisma or Drizzle; Resend (Nodemailer fallback); Auth.js/Neon Auth for /admin (1–2 staff); Vercel; Plausible/GA4 with event per Dispatch Fit step. Data files: lib/equipment.ts, regions.ts, faq.ts, languages.ts. `.env.example` documented.

## 7. Compliance and honesty

Dispatchers never hold freight money; carriers are paid directly by broker/factoring company (keep that copy). Never promise rates, earnings, loads/week or "guaranteed". Both forms need phone/SMS consent wording (drafted in requirements). TODO_CONTENT.md note: "Privacy policy and SMS consent to be reviewed by a US attorney before launch." No fake reviews, broker/partner logos, certifications or awards.

## 8. Phases (stop after each)

1 Setup + static pages for all 14 routes. 2 Homepage content + simple motion (reveals, spec tabs, comparison table, FAQ accordion, hot lanes board, language cards). 3 Signature scroll scenes (hero, route map, pinned How it works). 4 Dispatch Fit 7-step form. 5 Backend (DB, leads/messages, emails, admin, settings editor, leads CSV, hot lanes manager). 6 SEO/a11y/performance. 7 Handover README.

## 9. Done means

14 routes + /admin on 375px and 1440px; no unlisted placeholders or fake numbers; admin changes propagate; scenes have mobile fallbacks and respect reduced motion; test submission saves, emails both addresses, confirms to carrier; nothing copied from other sites.
