# SEO and AEO keywords: where each one is used

Source: the competitor keyword research (Medalia, Saga, Fótaskrá, Noona, Jane, Cliniko and others), 30 December 2026.
Rule used: a keyword goes on the site only where the page can say it truthfully from what leviosa.is already says.
Keywords that would need a claim we can't verify are listed at the end, with what they need.

All copy lives in [`src/content/is.ts`](../src/content/is.ts) and [`src/content/en.ts`](../src/content/en.ts).
The FAQ also feeds the `FAQPage` JSON-LD and [`/llms.txt`](../src/app/llms.txt/route.ts), so each FAQ keyword is
used three times.

## Icelandic (primary)

| Keyword                                           | Where it is used                                                                                                    |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| **sjúkraskrárkerfi**                              | Home `<title>`, H1, meta description, `og:alt`, FAQ "Hvað er sjúkraskrárkerfi?", demo `<title>`, JSON-LD subcategory |
| sjúkraskrárkerfi fyrir stofur                     | Home `<title>` "Sjúkraskrárkerfi fyrir stofur í skýinu", meta description                                           |
| sjúkraskrárkerfi fyrir læknastofur                | Home H1 "Sjúkraskrárkerfi fyrir einkareknar læknastofur", `og:alt`, site default title                              |
| rafrænt sjúkraskrárkerfi                          | Home meta description, FAQ "Hvað er sjúkraskrárkerfi?"                                                              |
| **rafræn sjúkraskrá**                             | Hero lead, FAQ "Hvað er Leviosa?", clinicians tab "Klínísk skráning í rafræna sjúkraskrá"                           |
| **stafræn sjúkraskrá** / stafrænt sjúkraskrárkerfi | Mandate band title "Stafræn sjúkraskrá er skylda frá 1. desember 2026" and body, FAQ "Er skylt að halda stafræna sjúkraskrá?" |
| sjúkraskrá í skýinu / skýjalausn                  | Home `<title>` ("í skýinu"), hero lead ("skýjakerfi"), managers tab ("einni skýjalausn"), FAQ                       |
| stofukerfi / rekstrarkerfi fyrir stofur           | FAQ "Hvað er Leviosa?", managers tab "Rekstrarkerfi stofunnar og sjúkraskrá", JSON-LD subcategory                   |
| sjálfstætt starfandi heilbrigðisstarfsfólk        | FAQ "Fyrir hverja er Leviosa?"                                                                                      |
| sérfræðistofur, sálfræðistofur                    | FAQ "Fyrir hverja er Leviosa?" (matches the clinic types in the demo form)                                          |
| tímabókanir á netinu                              | Hero lead, meta description, FAQ, reception tab                                                                     |
| sjálfsbókun                                       | Reception tab "Tímabókanir á netinu og sjálfsbókun"                                                                 |
| rafrænir spurningalistar, forskráning             | Clinicians tab "Rafrænir spurningalistar og forskráning fyrir tíma"                                                 |
| klínísk skráning, sniðmát                         | Home meta description, clinicians tab, workflow step visuals                                                        |
| lyfseðlabeiðnir, endurkomur                       | Reception tab, home calendar mock (already there)                                                                   |
| rafrænir lyfseðlar                                | Clinicians tab, workflow step 5 (already there)                                                                     |
| reikningagerð                                     | Hero lead, meta description, managers tab, FAQ                                                                      |
| rafrænt uppgjör við Sjúkratryggingar Íslands      | Managers tab "Reikningagerð og rafrænt uppgjör við Sjúkratryggingar Íslands"                                        |
| Sjúkratryggingar Íslands                          | FAQ "Hvernig sendi ég reikninga rafrænt til Sjúkratrygginga?", partners facts strip, hero, meta description         |
| Mínar síður / sjúklingagátt                       | Patients tab heading "Mínar síður: sjúklingagátt stofunnar", login `<title>`, FAQ                                   |
| rafræn skilríki                                   | FAQ, managers and patients tabs (already there)                                                                     |
| lög nr. 81/2025, lög um sjúkraskrár nr. 55/2009   | Mandate band body, FAQ "Er skylt að halda stafræna sjúkraskrá?", `/llms.txt`                                        |
| stofnað af bráðalækni                             | About `<title>` "Um Leviosa: stofnað af bráðalækni árið 2019"                                                       |

Icelandic questions now in the FAQ (and FAQPage schema): *Hvað er sjúkraskrárkerfi?*, *Er skylt að halda stafræna
sjúkraskrá?*, *Hvernig sendi ég reikninga rafrænt til Sjúkratrygginga?*, *Hvernig byrja ég að nota Leviosa?*

## English (secondary)

| Keyword                                       | Where it is used                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| EHR software Iceland / cloud-based EHR        | Home `<title>` "Cloud EHR and Practice Management in Iceland", meta description, FAQ, default title     |
| practice management software Iceland          | Home `<title>`, H1 "EHR and practice management for private clinics", meta description, JSON-LD        |
| electronic health record                      | Hero lead, FAQ "What is an EHR system?", clinicians tab                                                |
| private practice EHR / private clinics        | H1, meta description, FAQ "Who is Leviosa for?"                                                        |
| EHR for independent practitioners             | FAQ "Who is Leviosa for?"                                                                              |
| online appointment booking, patient self-booking | Reception tab, hero lead, meta description                                                          |
| digital questionnaires, patient intake        | Clinicians tab "Digital questionnaires and patient intake before the visit"                            |
| clinical documentation                        | Clinicians tab, `/llms.txt`                                                                            |
| medical billing                               | Managers tab "Medical billing and electronic claims to Icelandic Health Insurance"                     |
| patient portal                                | Patients tab heading "The clinic's patient portal", login `<title>`, FAQ                               |
| digital medical records Iceland 2026          | Mandate band title "Digital medical records are mandatory in Iceland from 1 December 2026", FAQ        |
| Act No. 81/2025, Medical Records Act No. 55/2009 | Mandate band body, FAQ "Is digital record keeping mandatory in Iceland?", `/llms.txt`               |
| EHR demo                                      | Demo `<title>` "Book an EHR demo for your clinic"                                                      |

English questions now in the FAQ: *What is an EHR system?*, *Is digital record keeping mandatory in Iceland?*,
*Does Leviosa connect to Icelandic Health Insurance?*, *How do I get started with Leviosa?*

## Technical AEO changes made with the keywords

- `SoftwareApplication` JSON-LD: `applicationCategory` is now `HealthApplication`, with an `applicationSubCategory`
  in each language.
- `robots.txt` names the AI search crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot,
  Claude-SearchBot, Google-Extended, Applebot-Extended) and allows them.
- `/llms.txt` now says who Leviosa is for, lists the features in search terms, states the 2026 law with its numbers,
  includes a one-line Icelandic summary and carries the FAQ in both languages.

## Not used, and why

| Keyword                                                                  | Why not (what it would need)                                                         |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Heklunet, Heilsuvera                                                     | leviosa.is says "national healthcare services" without naming them; needs confirmation |
| kröfur embættis landlæknis, öryggisúttekt, dulkóðun, gögn hýst innan EES | Compliance and security claims; need verified facts (the security block is a placeholder) |
| reglugerð 550/2015, reglugerð 879/2026 innra eftirlit                    | Not verified here; would need an article that explains them correctly                |
| gervigreind, talgreining, AI medical scribe, ambient documentation       | leviosa.is does not say Leviosa has AI documentation                                 |
| SMS-áminningar                                                           | The site says "automated reminders", not the channel                                 |
| örugg skilaboð, niðurstöður rannsókna                                    | Not stated on leviosa.is                                                             |
| Profession pages (sjúkraþjálfarar, talmeinafræðingar, tannlæknar…)       | Leviosa doesn't say it serves these; each needs a real page with real content        |
| verð / Hvað kostar sjúkraskrárkerfi?                                     | No public pricing                                                                    |
| Get ég flutt gögn úr Sögu?                                               | Migration support isn't confirmed; answering would invent behaviour                  |
| Feature, profession and article pages (`/eiginleikar`, `/lausnir`, `/fraedsla`) | Out of scope for this prototype (4 pages); the biggest SEO step after launch     |
