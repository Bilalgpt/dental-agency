# Enamel — Dental Website Design Studio (Demo)

A demo project for a **UK dental marketing agency** that designs and builds
websites for dental practices. Built by a dentist, for dentists.

> This is a self-contained, dependency-free static website you can open in a
> browser, deploy anywhere (GitHub Pages, Netlify, Vercel), and use as a pitch
> or starting point for real client work.

## What's inside

| Page | Purpose |
|------|---------|
| `index.html` | The **agency** landing site — hero, services, process, pricing, FAQ and a lead-capture "free design audit" form. |
| `demo/riverside-dental.html` | A **sample dental practice website** ("Riverside Dental") — the kind of finished site you'd show a prospect as portfolio proof. |

```
dental-agency/
├── index.html                  # agency marketing site
├── demo/
│   └── riverside-dental.html   # example practice site (portfolio piece)
├── assets/
│   ├── css/style.css           # agency styles
│   └── js/main.js              # reveals, year, demo form handling
├── README.md
├── LICENSE
└── .gitignore
```

## Design

- **Aesthetic:** clinical-premium — warm paper background, deep teal ink, fresh
  mint accents. Trustworthy but not sterile.
- **Type:** [Fraunces](https://fonts.google.com/specimen/Fraunces) display serif
  paired with [Hanken Grotesk](https://fonts.google.com/specimen/Hanken+Grotesk).
- **No build step, no frameworks.** Plain HTML/CSS/JS. Google Fonts via CDN.
- Mobile-first, accessible, respects `prefers-reduced-motion`.

## Run it locally

Just open `index.html` in your browser. Or serve it:

```bash
# Python
python -m http.server 8000

# Node
npx serve .
```

Then visit <http://localhost:8000>.

## Deploy

**GitHub Pages:** Settings → Pages → deploy from `main` branch, root folder.
The agency site is at `/` and the demo at `/demo/riverside-dental.html`.

## Notes

The lead-capture forms are **front-end demos only** — they validate input and
show a confirmation message but don't send anything. Wire them to your own
backend, form service (Formspree, Basin), or booking system for production.

---

*A demo project. Branding ("Enamel", "Riverside Dental") is fictional.*
