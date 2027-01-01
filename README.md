# rewrap-website

Landing page and privacy policy for **Rewrap**, a PDF reader for Android and iPhone.
Live at **https://rewrap-pdf.vercel.app**

Same architecture as the Arise site: static **HTML + CSS + vanilla JS (ES modules)**, no
framework. Visits are counted by Vercel Web Analytics (anonymous, no cookies). One manual step: after changing any copy, prerender (see below).

## Layout

```
index.html          static markup of the home page, and template for the generated pages
src/styles.css      all styles; three themes via [data-theme]: dark (Night), sepia, light
src/app.js          i18n, theme, language, routing, gallery, FAQ, pricing, scroll indicator
src/i18n/index.js   language list, detection, translations map
src/i18n/<code>.js  copy for one language — en.js is the source of truth for structure
tools/policy.html   markup of the policy page; replaces the home <main> in privacy.html
tools/prerender.mjs writes the finished pages (see Prerendering)
assets/             brand icon + screenshots
hero.jpg/.webp      Original-vs-Reflow banner (also the og:image — keep the URL stable)
tools/guides.mjs    the English guide pages (/read-pdf-on-phone/ ...): their text and markup
read-pdf-on-phone/, scanned-pdf-reader/, accessible-pdf-reader/
                    generated from it (do not edit by hand)
assets/fonts/       Newsreader and Hanken Grotesk, served from here (OFL 1.1)
ro/, de/, hu/ ...   generated: the home page in each language (do not edit by hand)
privacy.html        generated: the policy (do not edit by hand)
vercel.json         serves privacy.html at /privacy, /privacy/ and /privacy-policy
```

CONFIG at the top of `src/app.js` holds the Play and TestFlight URLs, the support e-mail and
the policy date.

## Local development

ES modules do not load over `file://`. Serve the root over HTTP and make `/privacy` fall back
to `privacy.html`, as Vercel does:

```
npx serve .   # or: python3 -m http.server 8000  (then open /?lang=ro; /privacy needs the rewrite)
```

## Prerendering — run after every copy change

Most AI crawlers (ChatGPT, Claude, Perplexity) do not run JavaScript, so every page is generated
with its full text, canonical address, `hreflang` links and JSON-LD: `/` (English), `/ro/`, `/de/` ...
and `/privacy`. `src/app.js` re-renders the same markup on load. After editing any language
file, `app.js` or the markup in `index.html`:

```
npm install --no-save jsdom   # first time only; Node 22+
node tools/prerender.mjs
```

The `google-site-verification` tag in `index.html` is permanent: the generator keeps it and stops if it is missing.

Commit all the generated files, `sitemap.xml` included. The support e-mail is deliberately left
out of them.

## Behaviour

- **Theme** — Night / Sepia / Light, persisted in `localStorage['rewrap-theme']`; first visit
  follows `prefers-color-scheme`. An inline script in `<head>` applies it before first paint.
- **Language** — the address (`/ro/`, `/de/` ...) → `?lang=xx` → `localStorage['rewrap-lang']` → `navigator.languages` → English.
  Nine languages: `en, de, fr, lv, lt, hu, pl, ro, ru` (the app itself has 17).
- **Routes** — `/` and `/privacy` (also `/privacy/`, `/privacy-policy`). The privacy URL is the
  one published in the stores: it must keep resolving directly to the policy.
- **Scroll indicator** — underlined nav entry + progress bar; feature groups collapse into
  accordions below 700px.

## Translations

Each language file default-exports the same keys and array shapes as `en.js`
(`why[]`, `cards[]` and `groups[][]` entries are `[icon, title, text]`; `plans[]`,
`shots[]`, `faqs[]`). Icon names are structure, not copy and must match across languages.
The full privacy policy (`pp_sections`) exists **only in English**; other languages translate
the summary and show it with a note that the English text prevails.
To add a language: copy `en.js`, drop `pp_sections`, translate, register it in `index.js`.

## A rule for this page

Every claim here must be true of the app as it ships. When a feature or a release track
changes (App Store release, iPhone purchase, new languages), this page changes with it — in
**every** language file.
