# Audit of leviosa.is

Reviewed on 29 December 2026 at 1920px desktop width. Pages checked: `/`, `/story`, `/team`, `/book-demo`, plus header,
footer and link destinations. Screenshots were taken during the review; the references below point to what is on each page.

## 1. Usability and design problems

| # | Problem | Where | Why it matters |
| --- | --- | --- | --- |
| 1.1 | Handwritten "scribble" highlights sit on top of headings and cut through letters ("workfl**o**w?", "Stor**y**", "Dem**o**"). | Every page heading, closing block on every page | Hurts legibility of the most important text; every heading gets the same decoration, so nothing stands out. |
| 1.2 | No product is shown. Hero uses illustrations; inner pages use office photos (people around a laptop on `/book-demo`). | `/`, `/story`, `/book-demo` | Founder: "Show the real product". Buyers can't judge the calendar or invoicing they care about. |
| 1.3 | Partner logos in the footer are thin white marks on violet, too small to read; their alt texts are "Company 1–5". | Footer, all pages | Trust signals that can't be read or understood by screen readers. |
| 1.4 | The demo form starts far below the fold (first field at ~1050px) after a hero that repeats marketing copy ("Don't miss out…"). | `/book-demo` | The page's only job is the form; visitors who arrive ready to act have to scroll past persuasion. |
| 1.5 | The same "Ready to improve your workflow?" block, with identical copy, closes every page. | `/`, `/story`, `/team` | Repetition without context; adds length, not value. |
| 1.6 | Long, dense body text (two narrow 15px columns). | `/story` | Hard to scan; key facts (founded 2019, 60+ healthcare professionals as shareholders) are buried. |
| 1.7 | Footer email signup uses an icon-only send button and a bare "E-mail*" label. | Footer | Needs an accessible name and a clear purpose; marketing signup is given more space than login. |

## 2. Information architecture and navigation

- The header has only **Our Story**, **The Team** and **Book a Demo**. There is no product page, no login and nothing for patients.
- **Login exists only in the footer**, and it links to a *staging* subdomain, not production.
- **Patients have no route at all**: no patient portal link, no booking guidance. This matches Support's weekly emails.
- Clinic-specific addresses (`clinicname.leviosa.is`) aren't explained anywhere, so staff who forget theirs have no way back.
- Two thin "company" pages (story, team) take the top-level navigation slots that product and login need.

## 3. Missing or unclear user journeys

| Visitor | Wants | Today |
| --- | --- | --- |
| Clinic manager evaluating systems (mandate Dec 2026) | Calendar, invoicing, insurance claims, switching effort, security | Generic feature cards; invoicing/claims appear once, at the end of a diagram. No security or switching info. |
| Secretary / reception | Calendar, booking, check-in | Not addressed as an audience. |
| Existing staff | Log in to their clinic | Footer link to staging. |
| Patient | Book, log in to the patient portal | Nothing. |
| Clinician | Speed, less documentation | Addressed in copy only, without product evidence. |

## 4. Content and communication gaps

- **English only.** Icelandic is the main language of the market (Operations), and Icelandic press excerpts are shown untranslated.
- **No mention of the December 2026 mandate**, the biggest reason clinics are evaluating systems right now.
- Buzzwords without evidence ("true game-changer", "User first design", "Mutual success").
- Missing: security and data protection, integrations (national health insurer, national registry, electronic ID), what a demo involves.
- Errors: "healthcare work**eres**", "Expertises", "Read Article" on a video link, "Leviosa 2024©".

## 5. Recommended priorities

1. **Route existing users first.** Login and patient entry points in the header on every page, plus one page that sends staff to their clinic address and patients to the portal. Cheapest fix with evidence behind it (Support).
2. **Speak to the buyers in Icelandic.** Managers and reception choose the system (Sales): lead with calendar, invoicing and claims; Icelandic first, English second.
3. **Show the product**, lightweight. A real-UI-style preview instead of photos or a full-screen video.
4. **Make "Book a demo" a short, guided form** above the fold, with validation and clear outcomes.
5. **Accessible and fast by default** (WCAG 2.2 AA, old PCs, slow networks): system-friendly fonts, no heavy media, visible focus, reduced motion.
6. **Only verified claims.** Publish security, certifications and customer numbers once confirmed; mark placeholders until then.
