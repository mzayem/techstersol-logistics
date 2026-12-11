# Page briefs index

Rules source: `BUILD_PROMPT.md` was NOT FOUND in the repo root (or anywhere outside node_modules). Conflicts below are judged against the manager's task rules (no invented stats, testimonials or fee statements; neutral fee wording when fee hidden). Re-check when BUILD_PROMPT.md is supplied, especially the section 3.3 home order.

## 14 routes
| # | Route | Page | Brief |
|---|---|---|---|
| 1 | / | Home (11 sections) | home.md |
| 2 | /services | Services overview | services-and-equipment.md |
| 3 | /services/dry-van | Dry Van | services-and-equipment.md |
| 4 | /services/reefer | Reefer | services-and-equipment.md |
| 5 | /services/flatbed | Flatbed & Step Deck | services-and-equipment.md |
| 6 | /services/power-only | Power Only | services-and-equipment.md |
| 7 | /services/box-truck | Box Truck | services-and-equipment.md |
| 8 | /services/hotshot | Hotshot | services-and-equipment.md |
| 9 | /about | About | about.md |
| 10 | /dispatch-fit | Dispatch Fit | dispatch-fit.md |
| 11 | /faq | FAQ | contact-faq-legal.md |
| 12 | /contact | Contact | contact-faq-legal.md |
| 13 | /privacy-policy | Privacy policy | contact-faq-legal.md |
| 14 | 404 (not-found) | Wrong exit | about.md |
Outside the 14: /admin, /admin/login; sitemap.xml, robots.txt auto-generated. No Terms, SMS-consent or thank-you routes exist in source.

## Conflicts (17)
| ID | Where | Issue | Compliant replacement |
|---|---|---|---|
| C1 | Home step 2 "How it works" | States fee is "a percentage of gross load value" | Our fee is explained in writing in your dispatch agreement before you sign. No hidden charges. |
| C2 | FAQ Q10 (home preview + /faq) | "Our fee is [fee %] of gross load value... depends on equipment and weekly volume" | Neutral sentence above, then keep "No surprise charges..." (use `formatFee`). |
| C3 | Home new sections | Hot lanes / Dispatch in your language have no source copy; risk of fake volumes/rates | Proposed copy in home.md; sample lanes labelled, no rates |
| C4 | Reefer, Hotshot pages | Unverifiable service promises (lumper pre-authorized; "we know the oilfield lanes") | Softer wording in services brief |
| C5 | All spec sheets | Numeric figures and insurance amounts | Keep with disclaimer; no stats added; no testimonials/stats exist in source |
| C6 | Home/FAQ | "Brokers commonly require $1M/$100K" industry claim | Keep ("commonly"); owner to verify |
| C7 | Contact/FAQ/Dispatch Fit | "reply/reach out within one business day" commitment | Confirm with owner; else "as soon as we can" |
| C8 | Home hero / about | No conflicts (no testimonials, no invented stats found) | n/a |
| C9 | Flatbed slug | `flatbed` route vs `flatbed-step-deck` preselect param | Accept both, normalise to `flatbed` |
| C10 | Meta "Call {phone}" | settings.phone is a 555 placeholder | Replace before launch or drop "Call" |
| C11 | About regions | Generalizations flagged for fact-check | Launch checklist |
| C12 | About/FAQ | "We never touch your freight money" policy claim | Owner confirm |
| C13 | Dispatch Fit email subject | Differs between Admin section and Website copy | Use Website-copy subject |
| C14 | Dispatch Fit | Step 7 design and consent wording unapproved | Owner approval |
| C15 | Contact form | No SMS consent while privacy policy says consent from both forms | Add consent checkbox when Text message selected |
| C16 | Privacy policy | [Lawyer: ...] notes and [date] | Hide from public render; lawyer review |
| C17 | Privacy policy | No SEO title/meta in source | Proposed in brief |
Home also: source says 9 sections, brief builds 11; source FAQ link "See all questions" vs "All questions" (use "All questions").

## Missing from source
BUILD_PROMPT.md; Terms of service; SMS consent page; thank-you pages; Hot lanes and Dispatch in your language copy; Privacy SEO; MC/USDOT/address/real phone values; real fee decision.
