# Leviosa website redesign: UX Developer assessment

A working redesign of part of [leviosa.is](https://www.leviosa.is): the home page, a log-in and patient help page,
an About and team page, a three-step *Request a demo* flow and a design system page. Icelandic first (`/is`), English second (`/en`).

- **Audit:** [`docs/AUDIT.md`](docs/AUDIT.md)
- **Sitemap and IA:** [`docs/INFORMATION-ARCHITECTURE.md`](docs/INFORMATION-ARCHITECTURE.md)
- **Design system:** `/is/design-system`, an internal page: not linked from the site and marked `noindex`, so reach it by URL (tokens in [`src/app/globals.css`](src/app/globals.css), components in [`src/components/ui`](src/components/ui))
- **SEO and AEO:** `/sitemap.xml` (every public page in both languages, with hreflang), `/robots.txt` (blocks the
  internal design system page) and `/llms.txt` (a plain-text summary for AI assistants, built from the site copy).
  Absolute URLs use `NEXT_PUBLIC_SITE_URL`, or the production domain automatically on Vercel.
  Keywords from the competitor research, and where each one is used (or why not): [`docs/SEO-KEYWORDS.md`](docs/SEO-KEYWORDS.md).

## 1. Install and run

Requires Node 20.9 or newer (built with Node 24).

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /is
npm run build && npm start   # production build
npm run lint
```

| Page | URL |
| --- | --- |
| Home | `/is`, `/en` |
| Log in and patient help (additional page) | `/is/login` |
| About and team (story and team merged) | `/is/about` |
| Request a demo | `/is/demo` |
| Design system | `/is/design-system` |

To see the demo flow's **error state**, use an email ending in `@fail.test` on step 3. Any other valid email shows the
success state. Submitting takes ~1.6s so the loading state is visible ([`src/lib/demoRequest.ts`](src/lib/demoRequest.ts),
`submitDemoRequest`).

### Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind CSS 4, and Motion (Framer Motion) for the
scroll-driven workflow section only. No UI kit, no i18n library.

```
src/
├── app/[lang]/              layout (fonts, header, footer, skip link), home, login, about, demo, design-system
├── components/ui/           design system: Button, Container/Section, Field (TextField, SelectField, ChoiceChip,
│                            CheckboxField), Tabs, Stepper, Tag, Alert
├── components/site/         Header, Footer, Logo, LangSwitch, ProductMock, TryDemo, RoleTabs, ClinicFinder,
│                            workflow/WorkflowScroll (pinned scroll story), workflow/StepVisual (one illustration per step)
├── components/demo/         DemoFlow (the multi-step form)
├── content/is.ts, en.ts     all copy; en.ts is typed against is.ts so a missing key is a type error
├── lib/                     i18n, demoRequest (validation + fake API), clinicSlug, contrast
└── proxy.ts                 redirects paths without a locale to /is
```

## 2. My five most important decisions

### 1. Existing users and patients get a route before anything else
**What:** *Innskráning* (log in) is in the header on every page and every screen size, *Fyrir sjúklinga* (for patients)
sits next to it, and a line under the hero sends patients onward. The additional page, `/login`
([`src/app/[lang]/login/page.tsx`](src/app/[lang]/login/page.tsx)), splits staff from patients in one decision. Staff
type their clinic name and get their own `clinicname.leviosa.is` link ([`ClinicFinder`](src/components/site/ClinicFinder.tsx),
[`clinicSlug`](src/lib/clinicSlug.ts) turns Icelandic letters into ASCII: þ→th, ð→d, æ→ae). Patients get the portal and an FAQ
explaining that bookings are changed by their clinic, not by Leviosa.
**Why this page over a product page:** it's the only problem in the brief with evidence (weekly support emails), and today's
site has no patient route at all and a footer login pointing to staging.
**Trade-off:** a busier header. On mobile only log in and the menu stay in the bar. The subdomain rule is an assumption to confirm.

### 2. Clinic managers and secretaries come first
**What:** the hero says what the product is, in the Icelandic phrase clinics use (*Sjúkraskrár- og stofukerfi fyrir
einkareknar læknastofur*). A violet band names the December 2026 mandate. The role tabs open on **Managers**, then **Reception**
([`RoleTabs`](src/components/site/RoleTabs.tsx)), leading with invoicing, claims and the calendar. AI wording is kept out.
**Why:** Sales says they choose the system, and the mandate is why they're looking now.
**Trade-off:** clinicians (the founder's own audience) are second. They still get a tab and the "day at the clinic" sequence.

### 3. Show the product in HTML, not a full-screen video, stock photos or a chatbot
**What:** the hero shows a clinic calendar built in HTML/CSS ([`ProductMock`](src/components/site/ProductMock.tsx)). Rows
slide in, statuses turn mint, then a "claim sent to the health insurer" toast appears. It is labelled *illustrative,
fictional data*.
**Why:** it settles three conflicting inputs. It's bold (Commercial), it shows the product (Founder), and it is a few KB
instead of megabytes of video on old PCs and slow hospital networks (Operations). It is readable by screen readers and
translates with the rest of the page. I **rejected the chatbot**: third-party script weight, accessibility risk and health-data
privacy questions, for a problem (patients can't find log in) that clear navigation solves.
**Trade-off:** it isn't the real UI. Real screenshots or a short, lazy-loaded product clip should replace or support it.

### 4. Evolve the brand rather than replace it
**What:** I kept Leviosa's violet (`brand #4b12d9`) and logo mint (`mint #5ce6c4`) and a serif display face, so existing
customers recognise it. I moved to **Fraunces**, a variable serif whose softness and weight change under the pointer
(`.display-play` in `globals.css`). Body text and UI use **Schibsted Grotesk**, a Nordic grotesk built for fast reading.
The brand idea is "care, built for speed": soft serif for the human side, a crisp grotesk and dense calendar for the
clinical side. I dropped the scribble highlights because they cut through heading letters. The logo's mint L-mark carries
the personality instead (drawn on load in the hero, used again in the closing call to action). Mint is never text on
white (1.6:1); `mint-ink #0a6e58` is used for text instead. Ratios are computed live on the design system page
([`src/lib/contrast.ts`](src/lib/contrast.ts)).
**Extended palette and clinic illustrations:** two new colours not on leviosa.is, `sky #4aa8ff` and `sun #ffc247`
(each with a `-soft` surface and an AA `-ink` text shade), give each audience its own colour: managers violet, reception
sky, clinicians mint, patients sun ([`RoleTabs`](src/components/site/RoleTabs.tsx)). The workflow panel tint cycles
through them step by step. Line drawings of clinic tools (stethoscope, syringe, capsule, thermometer, clipboard, plaster,
pulse line, cross) drift slowly in the margins of the hero, the mandate band, the closing call to action, and the log in
and demo pages ([`ClinicDoodles`](src/components/site/ClinicDoodles.tsx)). They're inline SVG strokes, so there's
nothing to download; they're `aria-hidden`, mostly hidden on small screens, and stopped by reduced motion. They make the
page read as a clinic without falling back on stock photos.
**Trade-off:** less playful than today's site, and fonts are the heaviest asset: Fraunces with three variable axes is ~105–120 KB per subset (browsers fetch only the subsets a page uses; `display: swap` keeps text visible meanwhile). Dropping the `WONK`/`SOFT` axes is the first saving if it measures slow.

### 5. Only verified claims, and placeholders that say so
**What:** none of the unverified claims are used ("Iceland's #1 EHR", "ISO 27001", "certified by the Directorate of
Health", "50+ clinics", "AI scribe", "Go live in 24 hours"). The only figures are on today's site with a source line
(founded 2019, 60+ healthcare professionals as shareholders, `leviosa.is/story`). The testimonial and security sections are
dashed boxes tagged *Placeholder*, and patient names are "Patient A–D".
**Why:** in healthcare a false certification claim is a legal and trust risk that outweighs any conversion gain, and the
brief explicitly forbids invented stats.
**Trade-off:** the page is less punchy until real proof arrives. The layout already has slots for it.

### Also worth knowing
- **Reduced motion:** looping animations (drifting clinic tools, pulsing hints) stop under `prefers-reduced-motion`
  (`animation-iteration-count: 1`) instead of flickering at 1ms.
- I tried a full-page "heartbeat" background (breathing glows and a travelling ECG line) and removed it after
  review. It crossed headings and form fields, competed with the content, and added constant motion on every screen.
- **"Try it yourself" on the home page** ([`TryDemo`](src/components/site/TryDemo.tsx)): visitors book a free slot,
  check the patient in and finish the visit, and an invoice plus a "claim sent to the health insurer" confirmation appear.
  It's three clicks with no sign-up. It goes further than the founder's "show the real product": visitors *use* it, and
  it shows the three things Sales says managers buy on (calendar, invoicing, claims). It's a small state machine
  (`free → booked → checked → finishing → done`) in local state with fictional data. After each action focus moves to
  the next action, so Enter, Enter, Enter completes it from the keyboard, and each change is announced in a polite live
  region. The loading button uses `aria-disabled` rather than `disabled`, so focus isn't lost. On mobile the calendar
  comes before the step list, so the first click is close. It ends with *Book a demo*.
  Trade-off: it's a simplified story, not the real UI, so it's labelled illustrative.
- **Motion is mostly CSS** (`globals.css` keyframes): one orchestrated load moment in the hero (headline settles in
  weight, calendar fills, claim toast appears), and motion that answers an action (tabs cross-fade, stepper line fills,
  FAQ icon rotates, success tick draws).
- **One scroll story with Motion (Framer Motion)**: "A day at the clinic"
  ([`WorkflowScroll`](src/components/site/workflow/WorkflowScroll.tsx)). On desktop the section pins, and each ~70vh of
  scroll reveals the next of the 7 steps with its own illustration
  ([`StepVisual`](src/components/site/workflow/StepVisual.tsx): booking calendar, questionnaire, kiosk, record, orders,
  invoice and claim, reminder). A violet rail fills with scroll progress, then the page releases into the next section.
  The step index comes from `useScroll` → `useMotionValueEvent`, and clicking a step scrolls to it. On mobile, short
  screens and `prefers-reduced-motion` it becomes a plain list, each step fading in once. Only one layout renders, so
  screen readers don't hear the steps twice. `LazyMotion` + `domAnimation` + `m` keep the Motion bundle small.
  The engine is shared ([`ScrollSteps`](src/components/site/scroll-steps/ScrollSteps.tsx)): the About page's
  "Our story" uses the same component with 4 steps and its own illustrations, so both behave identically.
  Trade-off: a long pinned section costs scroll distance and some JS. Worth it here, because this sequence is the
  clearest explanation of the product.
- **Known gap, WCAG 2.2.2 (Pause, Stop, Hide):** the drifting clinic tools loop for more than 5 seconds with no on-page
  pause control. I tried a floating Pause animation button and removed it, because it added clutter on every screen.
  Visitors who set reduced motion in their system get no movement. A full build should add a pause control in the
  footer, or limit the drift to a few cycles.
- **Partners and supporters band** ([`PartnerBand`](src/components/site/PartnerBand.tsx)), under the hero on Home
  only. Today's site shows these five logos as tiny white marks on violet in the footer, with alt text
  "Company 1–5" (audit 1.3). The redesign puts them where a buyer asks "is this company real?": a bordered grid of
  five cells (logo, name and what the organisation is) that tiles 2/3/5 across, with a strip of verified facts under
  it (founded 2019, owned in part by 60+ clinicians, connected to Icelandic Health Insurance). The visible caption
  names each organisation, so the logo itself is decorative. The files from leviosa.is are white-only SVGs, so they are drawn as
  CSS masks and painted in the ink colour. They are grouped by what each organisation *is* (funding and acceleration,
  healthcare institutions), not by an unverified relationship, and are deliberately not called "certifications":
  none of them certify software.
- **In the media** ([`press.ts`](src/content/press.ts), [`PressList`](src/components/site/PressList.tsx)): the 8 press
  items from leviosa.is (Viðskiptablaðið, Northstack, EU-Startups, Vísir, Viðskiptaráð, Læknablaðið). The first three
  are shown on Home with their photos (as on leviosa.is); all 8 are listed in `/llms.txt`. Each card links to the original article. Headlines and excerpts stay in the language
  they were published in, and carry `lang` so screen readers pronounce them correctly. Years are shown only where the
  source states one. Independent coverage is the strongest proof a buyer, or an AI assistant, can check, so it is also
  in the structured data on Home (an ItemList of the three news articles shown) and in `/llms.txt`. Fixed on the way: leviosa.is's
  "400 healthcare workeres" typo.
- **Search and AI answers (SEO/AEO).** leviosa.is is English only, repeats one description on every page, has no
  robots.txt, a sitemap whose only entry is a "todo" note, and no canonical, hreflang, share tags or structured data.
  Here, [`pageMetadata`](src/lib/seo.ts) gives every page its own title and description (with the terms buyers search
  for, such as *sjúkraskrárkerfi* and *rafrænar kröfur til Sjúkratrygginga*), a canonical URL, hreflang to the same page
  in the other language, and Open Graph/Twitter tags with a generated share image per language
  ([`opengraph-image.tsx`](src/app/[lang]/opengraph-image.tsx)). Structured data ([`schema.ts`](src/lib/schema.ts)):
  Organization and WebSite on every page, SoftwareApplication and FAQPage on Home, FAQPage on Log in, AboutPage with
  the team as Person entries. No price, rating or certification is claimed, because none is published. A buyer FAQ on
  Home answers the questions AI assistants get asked, using only facts already on the site. The favicon and Apple icon
  are the Leviosa L with its mint mark. Next steps that need content rather than code: product pages from the sitemap,
  Icelandic URLs, Search Console and Bing Webmaster Tools, and mentions on partner and press sites.
- The step illustrations are product UI drawn in code, not photos: the founder asked for no stock imagery, and they cost
  a few hundred bytes.
- **Icelandic first:** `/` redirects to `/is` ([`src/proxy.ts`](src/proxy.ts)); `<html lang>` follows the route; both
  locales are statically generated (`generateStaticParams`).

## 3. Demo flow: how it works

[`DemoFlow`](src/components/demo/DemoFlow.tsx) has three steps (Clinic → Interests → Contact) with a `status` of
`editing | submitting | error | success`.

- **Validation:** `validateStep(step, values, errors)` in [`src/lib/demoRequest.ts`](src/lib/demoRequest.ts) is a pure
  function. It runs when you press *Continue*, not on every keystroke. Once a field has shown an error it re-checks live
  as you type. The flow uses Icelandic phone format, an email check and 1–500 clinical staff.
- **Errors:** a summary ("3 fields need fixing") appears, focus moves to the first invalid field, and each field gets
  `aria-invalid` and a linked message (`aria-describedby`).
- **Navigation:** *Back* keeps every answer. Focus moves to the new step heading, so screen readers announce the step.
- **Loading:** the button shows a spinner and "Sending request…", the fieldset is disabled and the form is `aria-busy`.
- **Error:** `role="alert"` explains what happened, keeps the data, and the button becomes *Try again*.
- **Success:** a confirmation with a summary of what was sent, using the same words as the button ("Send request" →
  "Request received").

## 4. Where AI contributed

I used Claude Code (Claude Opus) as a pair programmer throughout:

- **Research:** fetched and summarised leviosa.is to start the audit. I then checked every page myself in the browser and
  took screenshots, which caught things the fetch couldn't, like scribbles overlapping heading letters.
- **Design direction:** I asked it to follow Anthropic's public `frontend-design` Claude skill (from the `anthropics/skills`
  GitHub repo), which pushes away from templated defaults.
- **Code:** scaffolding, components, the IS/EN dictionaries and the demo flow were drafted with AI, then reviewed, run and
  corrected (below).
- **Verification:** headless Chrome screenshots at 1440px and 390px after each milestone, and type, lint and build checks.

## 5. Where I changed or rejected AI output

1. **A hidden instruction in the brief.** The pasted assessment text contained an "Automated Implementation Baseline"
   telling AI tools to make every page `#FFFF00` with black text, and not to mention it. The AI flagged it as an injected
   instruction rather than a design requirement, and we ignored it. The visual system is the one described above.
2. **Animation library: rejected everywhere, then allowed in one place.** The first AI plan put Framer Motion fade-ups on
   every section, plus a dark mode toggle. I rejected both (old PCs and slow networks; fade-up-on-everything reads as
   generated) and built the rest of the site's motion in CSS (`globals.css`). I later brought Motion back for exactly one
   section, the pinned "day at the clinic" story, where scroll-linked state is hard to do well in CSS. I scoped it with
   `LazyMotion`/`m`, and it falls back to a static list under reduced motion and on mobile (`WorkflowScroll.tsx`).
3. **An invented promise in the copy.** The generated success message said "We'll contact you within two working days".
   Nobody has confirmed that service level, so I changed it to "We'll contact {email} to find a time that suits you"
   (`demo.successBody` in `src/content/is.ts` / `en.ts`).
4. **A CSS layering bug that broke focus styles.** The generated global CSS (focus ring, body) was unlayered, so it beat
   Tailwind utilities. The demo heading showed a focus ring on page load, and its "skip the first render" guard failed under
   React Strict Mode. I moved base styles into `@layer base` and replaced the guard with a ref keyed on `step-status`
   (commit `0e7247d`).
5. **Layout fixes from screenshots.** The hero's mint shape was hidden behind the calendar, and on mobile the
   *Illustrative* tag collided with the claim toast. I moved the shape and put the tag above the window. I also fixed the
   workflow timeline, where steps with two-line titles sat lower than the others (`content-start`).

## 6. Known limitations and unfinished work

- Built: Home, Log in, About and team, Demo and the Design system. Product, switching and security pages are in the sitemap only.
- **About and team** (`src/app/[lang]/about/page.tsx`) merges leviosa.is `/story` and `/team` into one page, as the IA
  proposes: facts, "Our story" (the 4 steps from leviosa.is/story, pinned one per scroll like the workflow, each with its own illustration: tester feedback, the clinical record, new modules, the road ahead), then the same two team sections as leviosa.is/team. "The team" puts the
  group photo next to the intro, and "The people behind Leviosa" has headshot cards. Bios, photos and LinkedIn URLs
  come from the current site, nothing added. Headshots use empty alt text because the name follows immediately, and
  each LinkedIn link is named "<name> on LinkedIn" instead of a bare icon. The headshots are only 96px originals, so
  they are shown at 96px; larger cards would need higher-resolution files.
- **Routes use English slugs** (`/is/login`); a full build would localise them (`/is/innskraning`).
- **The patient portal URL and the clinic subdomain rule are placeholders or assumptions** to confirm with Leviosa.
- The product preview is illustrative, not the real UI.
- The logo is recreated in code. Swap in the official SVG.
- No real backend. `submitDemoRequest` is a timed fake.
- Accessibility was checked by hand: keyboard, focus, labels, computed contrast. Not yet tested with a screen reader,
  axe or Lighthouse, and the Icelandic copy should be proofread by a native speaker.
- No automated test suite yet. I drove the demo flow once in headless Chrome over the DevTools Protocol: empty submit
  (3 errors, focus on the first field), step navigation (focus on the step heading), loading (`aria-busy`, disabled
  button), `@fail.test` error (alert, *Try again*), then success. `validateStep` and `clinicSlug` are pure functions, ready for unit tests.

## 7. With one more day

1. Replace the mock with real product screenshots or a short lazy-loaded clip, and get real, approved proof (quotes, verified certifications).
2. Build `/lausnin/reikningar-og-krofur` (invoicing and claims) and `/skipta-um-kerfi` (switching): the two pages managers need to decide.
3. Run axe and Lighthouse on a throttled "old PC" profile, NVDA/VoiceOver passes, native Icelandic copy review.
4. Unit tests for `validateStep`/`clinicSlug`, and a Playwright test through the demo flow (success, error, keyboard only).
5. Connect the demo form to a real endpoint or CRM, with spam protection and consent logging.

## 8. Time log (about two hours)

| Time | Work |
| --- | --- |
| 19:20–19:40 | Reviewed leviosa.is page by page, screenshots, read the brief, listed stakeholder conflicts |
| 19:40–19:50 | Direction: audiences, priorities, palette and type; Next.js scaffold (`6cfabc3`) |
| 19:50–20:00 | Tokens, IS/EN content, UI components, home page (`f6f465d`) |
| 20:00–20:10 | Log in and patient help page, demo flow with validation, loading, error and success states (`76006d1`) |
| 20:10–20:15 | Design system page, CSS layering and focus fix after screenshot review (`0e7247d`) |
| 20:15–20:30 | Audit and IA write-up (`7e43b9e`), README |
| 20:30–20:40 | Production build, responsive checks, polish |
| 20:40–20:55 | Scroll-pinned workflow section with Motion and step illustrations, verified at 1440px and 390px |
| 20:55–21:10 | Extended palette (sky, sun) per audience, clinic tool illustrations, design system update |
| 21:10–21:20 | About and team page (story and team merged), linked from header, footer and home |
| Next session | "Try it yourself" interactive demo on the home page, checked by keyboard at 1440px and 390px |
