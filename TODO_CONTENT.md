# Content TODO (placeholders currently in use)

- [ ] Phone: `+1 (555) 010-0199` is a placeholder (`phoneIsPlaceholder: true` in lib/settings.ts).
- [ ] Mailing address: empty, hidden everywhere until supplied.
- [ ] Office hours: placeholder text.
- [ ] MC and USDOT numbers: empty, hidden until supplied.
- [ ] Dispatch fee: decide percentage and whether to show it (`feeMode: hidden`, neutral wording used).
- [ ] Logo: current mark is an original draft; confirm or replace.
- [ ] Native-speaker proofread of Punjabi, Hindi and Urdu greetings (lib/languages.ts).
- [ ] Attorney review of privacy policy and SMS/phone consent wording.
- [ ] Hero 3D models, photos and poster/loop video (see CREDITS.md).
- [ ] Domain: `logistics.techstersol.com` is an assumption; confirm and set NEXT_PUBLIC_SITE_URL.
- [ ] Cloudflare Turnstile site and secret keys (only if spam gets through).
- [ ] Hot lanes are samples (`isSample: true`, no rates); replace with real lanes.
- [ ] Fact-check About region descriptions with someone who knows the lanes.
- [ ] Forms are emailed via SMTP (Nodemailer); no database, admin or auth. Set EMAIL_ACCOUNT, EMAIL_PASSWORD, EMAIL_SMTP_HOST, EMAIL_SMTP_PORT, ADMIN_NOTIFY_EMAIL in the host's env (see .env.example). Rate limiting is in-memory per instance.
- [ ] Confirm "within one business day" is achievable (used in success screen and carrier email).
