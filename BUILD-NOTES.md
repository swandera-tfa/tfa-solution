# TFA Solutions mother site — build notes (Dec 9, 2026)

Local bundle only. **Nothing has been published, no repo created, no DNS
touched.** Open `index.html` in a browser to review.

## What this is

A single-page static site for **tfasolution.org**, framed as the mother site
/ umbrella of the TFA Solutions group, sitting above the two companies:

- **TFA Learning** (tfalearning.com) — for schools
- **TFA Performance** (tfaperformance.com) — for businesses & organizations

Hub-and-spoke: the page carries the full group picture (parent brand,
mission, both companies, philosophy, partners, contact) and links down to
the two company sites, which stay live and separate. Company deep content is
summarized, not duplicated.

Design mirrors tfaperformance.com's system (Space Grotesk / Inter, pill
buttons, sticky blurred header, navy footer) in the TFA Solutions brand
colours: TFA Orange #EB911F, TFA Navy #1B4F8B, logo navy #004592.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole page (header, hero, mission, companies, philosophy, partners, contact, footer) |
| `assets/css/style.css` | All styling |
| `assets/js/main.js` | Mobile nav + contact form handler; `CONTACT_FORM_ENDPOINT` placeholder at the top |
| `assets/images/tfa-solutions-logo.png` | Version-one TFA Solutions logo (see logo note below) |
| `assets/images/favicon.png` | Favicon derived from the logo |
| `assets/images/partners/*.png` | Real partner logos (same approved files as the TFA Performance carousel) |
| `contact-form/Code.gs` | Apps Script handler (sheet row + notification email) — not deployed |
| `contact-form/SETUP.md` | Launch-session steps to wire the form |

## Decisions & notes

- **Logo:** the chosen version-one file (`TFA Solutions Logo — Tutor For
  Globe (v1, chosen).png` in `~/workspace/your_files/logo-redesign/`) carries
  the old "TUTOR FOR GLOBE" tagline in the artwork. Exactly as was done for
  the TFA Performance logo, the tagline band was painted out on white; the
  globe, books, and "TFA SOLUTIONS" wordmark are pixel-identical to the
  original. The site copy contains no "Tutor For Globe" anywhere.
- **Partners:** Make IT Secure, DS2 Global, VertiLearn Academy, EduCater
  Global, and CBE Ignited use their real logos. **AI Film Lab Academy is a
  styled text tile** — no official logo was on file locally (same gap noted
  on the TFA Performance build). Supply the logo file and the tile swaps to
  an `<img>` with no layout change.
- **Contact form:** name / email / message, same Apps Script pattern as the
  TFA Performance assessment form. Endpoint is a clearly marked placeholder;
  the form fails honestly (error panel) until the launch-session wiring in
  `contact-form/SETUP.md` is done. No street address or phone numbers are
  shown anywhere on the page.
- **Copy rules honoured:** the fixed kicker appears in the hero in group
  voice with Plan / Connect / Teach / Feedback prominent (and again in the
  footer); "educators" used generically; no prices, statistics, or invented
  client claims; the word "free" does not describe any resource.

## Next steps (separate, Silas-led)

1. Silas reviews this bundle.
2. Commit to a GitHub Pages repo for tfasolution.org (Silas commits, per the
   standing route), then the GoDaddy DNS switch (Silas's signed-in session),
   then Enforce HTTPS — the same sequence as tfaperformance.com.
3. Wire the contact form per `contact-form/SETUP.md` after launch.
