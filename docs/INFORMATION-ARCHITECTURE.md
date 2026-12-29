# Proposed information architecture

## Who visits, and who comes first

| Audience | Why they come | Priority |
| --- | --- | --- |
| **Clinic managers and secretaries** evaluating a system (mandate from Dec 2026) | Calendar, invoicing, insurance claims, switching, security, what a demo involves | **Primary**: they choose the system (Sales) |
| Physicians and psychologists | Speed, less documentation, product credibility | Secondary: influence the choice |
| **Existing clinic staff** | Log in to `clinicname.leviosa.is` | **Must be one click away**, every page |
| **Patients** | Book, log in to the patient portal | **Must be one click away**, every page (Support) |
| Investors, press, job seekers | Company, news | Low: footer |

## Sitemap

Icelandic is the default at `/is`; every page is mirrored under `/en`.

```
/is                          Forsíða (Home)                                 ✅ built
├── /lausnin                 Product overview
│   ├── /dagatal-og-bokanir  Calendar and online booking
│   ├── /reikningar-og-krofur Invoicing and health insurer claims
│   ├── /sjukraskra          Clinical documentation, prescriptions, requests
│   ├── /minar-sidur         Patient portal
│   └── /innritunarstandur   Check-in kiosk
├── /fyrir-stofur            By role: managers, reception, clinicians      (tabs on Home today)
├── /skipta-um-kerfi         Switching to Leviosa: the 2026 mandate, data migration, onboarding
├── /oryggi                  Security and data protection (verified content only)
├── /um-okkur                Story and team (merges /story and /team)       ✅ built (/is/about)
│   └── /frettir             Press (from the current home page)
├── /boka-kynningu           Request a demo, 3 steps                        ✅ built (/is/demo)
├── /innskraning             Log in hub: clinic staff and patients          ✅ built (/is/login)
│   └── /hjalp               Patient help and FAQ                           (FAQ on /login today)
└── /honnunarkerfi           Design system (internal)                        ✅ built (/is/design-system)
```

## Navigation

```
Header (every page)
[Leviosa]  Lausnin  Vinnuflæði  Um Leviosa        Fyrir sjúklinga  Innskráning  English  [Bóka kynningu]
Mobile:    [Leviosa]                               Innskráning  ☰   (menu: sections, patients, demo, language)
```

- **Always visible:** *Innskráning* (log in) and *Bóka kynningu* (book a demo). On mobile, log in stays in the bar; it is
  the most common task for returning visitors.
- **Patients** get their own header link to `/login#patients` and a line under the hero.
- **Company pages move to the footer**; their top-level slots go to product and login.

## Decisions

- **Home is a buyer's page** (calendar, invoicing, claims, mandate), with a short exit for patients and staff.
- **Product pages are split by workflow**, matching the brief's list and how managers compare systems, not by technology.
- **"Switching" and "Security" are first-class pages**, because they decide a purchase once features look comparable.
- **Story and team merge**: two thin pages become one credible page.
- **Prototype limitation:** routes use English slugs (`/is/login`, `/is/demo`). Localised slugs (`/is/innskraning`) are
  a routing change for a full build.
