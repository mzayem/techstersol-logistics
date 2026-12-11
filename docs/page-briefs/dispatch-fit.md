# Brief: Dispatch Fit (`/dispatch-fit`)

Same form component is embedded on Home section 9. Placeholders: [Company] = Techstersol Logistics; {phone}/{email} from settings.

**SEO title:** Dispatch Fit: Build Your Dispatch Profile | Techstersol Logistics
**Meta description:** Tell us your equipment, lanes and home time in about 2 minutes. Get matched with a dispatcher for your truck. Lower 48, owner-operators and fleets.

## Hero
- Eyebrow: Dispatch Fit · about 2 minutes
- Heading: Tell us how you run. We’ll plan around it.
- Intro: Dispatch Fit is a planning tool, not a load board. It shows no loads and promises no rates. It gives your dispatcher a clear picture of your truck, your lanes and your home time before the first call.

## Shared controls
- Buttons: Back / Continue · Progress label format: `0X / 07 · Step name` plus progress bar · Empty value in summary and side panel: —
- Continue validates the current step and shows inline error. Answers persist in sessionStorage. Hidden honeypot field named "Website" + server-side rate limiting. Analytics event per step. Preselect `?equipment=[slug]` (dry-van, reefer, flatbed / flatbed-step-deck, power-only, box-truck, hotshot).
- Side panel "Dispatch profile" (step counter "Step 0X"; rows Equipment / Operation / Home base / Lanes / Home time / Contact; each "—" until answered, animates on fill). Map labels: "Base · [State]" (e.g. Base · Texas); "[n] regions"; "1 region" when n=1; "Lower 48" when Anywhere chosen. Map empty state: Pick a state and your lanes. The map builds as you go.

## Step table (fields must match exactly)
| Step | Progress label | Question / Helper | Field | Type | Req | Options | Error |
|---|---|---|---|---|---|---|---|
| 1 | 01 / 07 · Equipment | What do you haul with? / Pick every type you run or want to run. Choose at least one. | Equipment | multi-select cards | Yes (>=1) | Dry Van — 53′ enclosed dry van · Reefer — 53′ temperature-controlled reefer · Flatbed & Step Deck — 48′/53′ flatbed & step deck · Power Only — tractor only (bobtail) · Box Truck — 26′ straight truck, CDL or non-CDL · Hotshot — Class 3–5 dually + 40′ gooseneck | Pick at least one equipment type to continue. |
| 2 | 02 / 07 · Operation | How is your operation set up? / This tells us whether we are dispatching one truck or a fleet. | Operation | single | Yes | Owner-operator — one truck, your own authority · Fleet — two or more trucks under your authority | Choose owner-operator or fleet to continue. |
| 2 | | | How many trucks? (only if Fleet) | single | Yes if Fleet | 2–5 · 6–15 · 16+ | Tell us how many trucks you run. |
| 2 | | | Authority status | single | No | Active MC, 90+ days · New MC, under 90 days · Authority in progress | — |
| 3 | 03 / 07 · Home base | Where is your truck based? / Your home base sets where we look for pickups. | State | select, 48 contiguous states | Yes | no AK/HI | Select your home state. |
| 3 | | | City | text | No | — | — |
| 3 | | | How far will you deadhead to a pickup? | single | Yes | Up to 50 mi · Up to 100 mi · Up to 150 mi · Up to 250 mi · Flexible | Choose how far you will deadhead. |
| 4 | 04 / 07 · Lanes | Where do you want to run? / Pick your regions. The lane map builds as you choose. | Regions | multi | Yes (>=1) | Midwest Corridor · Texas & Gulf South · Southeast & Florida · Northeast Corridor · West Coast & Rockies · Anywhere in the lower 48 | Pick at least one region to continue. |
| 4 | | | Type of runs | multi | No | Local · Regional · Over the road | — |
| 4 | | | Specific lanes | text | No | placeholder: e.g. Dallas, TX to Atlanta, GA and back | — |
| 5 | 05 / 07 · Preferences | What does a good week look like? / Home time and preferences help us skip loads that don’t fit. | Home time | single | Yes | Home daily · Home on weekends · Out about a week · Out 2+ weeks · Flexible | Choose your home time to continue. |
| 5 | | | Dispatch preferences | multi | No | Prefer drop & hook · No-touch freight only · Team drivers · Open to weekend runs · TWIC / port access · Hazmat endorsed | — |
| 5 | | | Anything else your dispatcher should know? | textarea | No | placeholder: e.g. No NYC deliveries. Need to be home Thursday nights. Reefer pre-cool is fine. | — |
| 6 | 06 / 07 · Contact | How do we reach you? / A dispatcher will use this to follow up. We don’t share it for marketing. | Your name | text | Yes | — | Enter your name. |
| 6 | | | Company | text | No | — | — |
| 6 | | | Phone | phone | Yes | US format | Enter a valid US phone number, like (555) 123-4567. |
| 6 | | | Email | email | Yes | — | Enter a valid email address, like name@example.com. |
| 6 | | | MC or USDOT number | text | No | placeholder e.g. MC-123456 | — |
| 6 | | | Preferred contact method | single | Yes | Phone call · Text message · Email | Choose how you want us to reach you. |
| 6 | | | Best time to reach you | single | No | Morning · Afternoon · Evening · Anytime | — |
| 7 | 07 / 07 · Review & send | Heading: Check your profile / Make sure everything looks right. You can edit any step before you send. | Summary + consent | review + checkbox | Consent yes | see below | see below |

## Step 7
- Summary labels, each with "Edit" link to its step: Equipment · Operation · Home base · Lanes · Preferences · Contact
- Consent checkbox: I agree that Techstersol Logistics may contact me by phone, text and email about dispatch services. Message and data rates may apply. I can opt out at any time. See our Privacy Policy. (link -> /privacy-policy)
- Consent error: Check the box to let us contact you, then send your profile.
- Button: Send my profile · Sending state: Sending…
- Store consent boolean + timestamp + consent wording version with the lead.

## Success screen
- Heading: Profile received.
- Body: Our team reviews every profile. A dispatcher will reach out by your preferred method within one business day.
- Buttons: See how dispatch works (/#how-it-works or /services) / Back to home

## Error screen (send failed)
- Heading: We couldn’t send your profile.
- Body: Something went wrong on our end. Your answers are still on this page. Try again, or reach us directly at {phone} or {email}.
- Buttons: Try again / Call {phone} / Email us

## Emails
**To carrier — Subject:** We got your Dispatch Fit profile | Techstersol Logistics
Body: Hi {{name}}, / Thanks for sending your Dispatch Fit profile. Our team is reviewing it now. / A dispatcher will reach out by {{preferred_contact_method}} within one business day. / Here is what you sent: {{profile_summary}} / To speed things up, have these ready: your active MC/DOT authority, your certificate of insurance, a signed W-9, and a Notice of Assignment if you factor. / Need to change something? Reply to this email or call {phone}. / Techstersol Logistics {phone} · {email} {address}
**To dispatch team — Subject:** New Dispatch Fit lead: {{name}} · {{equipment_list}} · {{home_state}}
Body: New Dispatch Fit profile. Follow up within one business day. Then labelled lines: EQUIPMENT, OPERATION, TRUCK COUNT (fleet only), AUTHORITY STATUS, HOME STATE, HOME CITY, DEADHEAD RANGE, REGIONS, TYPE OF RUNS, SPECIFIC LANES, HOME TIME, DISPATCH PREFERENCES, NOTES, NAME, COMPANY, PHONE, EMAIL, MC / USDOT, PREFERRED CONTACT METHOD, BEST TIME TO REACH, SMS/PHONE CONSENT ({{consent_yes_no}} at {{consent_timestamp}}), SOURCE ({{page_url}} {{utm_params}}), SUBMITTED ({{timestamp}}). Empty fields print "—". (Requirements Admin section says subject "New Dispatch Fit: [Name] · [Equipment] · [State]"; use the Website-copy subject above, C13.)

## "Before you send" mini-FAQ (below form, `/dispatch-fit` only)
Heading: Before you send
- **What happens after I send my profile?** Our team reviews it. A dispatcher then contacts you by your preferred method within one business day. You talk through your equipment, lanes and home time. If it’s a fit, you get a written dispatch agreement with the fee explained up front. Nothing starts until you sign it.
- **What documents do I need?** To start dispatching you need active MC/DOT authority, a certificate of insurance, and a signed W-9. Brokers commonly require $1M auto liability and $100K cargo coverage. If you use a factoring company, we also need your Notice of Assignment. You don’t need them to send a profile.
- **Do you work with new MC authorities?** Yes. We work with new MC authorities under 90 days. Some brokers require 90 days of authority, but many don’t. We target the ones that don’t. You can mark “New MC, under 90 days” in step 2.

## Conflicts
- C14 "within one business day" response promise appears in success screen, emails, FAQ; owner must confirm it is achievable. Keep unless told otherwise.
- C13 email subject mismatch (above). Step 7 design is self-authored (source says reference site hid it): needs owner approval (open question in requirements).
- Mini-FAQ "fee explained up front" is fee-neutral; fine.
