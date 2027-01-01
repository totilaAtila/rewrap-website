// Writes the finished pages, so crawlers that do not run JavaScript can read them:
//   index.html          English home page (also the template for all the others)
//   <lang>/index.html   the home page in every other language
//   privacy.html        the policy, served at /privacy (its <main> comes from tools/policy.html)
//   sitemap.xml
// It runs the site's own app.js inside jsdom: there is no second copy of the markup to maintain.
//   npm install --no-save jsdom && node tools/prerender.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { GUIDES, guideLinks, guidePage } from './guides.mjs';
import { LANGS, homePath, translations } from '../src/i18n/index.js';

const SITE = 'https://rewrap-pdf.vercel.app';
const root = new URL('../', import.meta.url);
const template = readFileSync(new URL('index.html', root), 'utf8');
const policy = readFileSync(new URL('tools/policy.html', root), 'utf8').trim();

function structuredData(t, lang) {
  const app = {
    '@type': 'MobileApplication',
    '@id': `${SITE}/#app`,
    name: 'Rewrap',
    description: t.meta_desc,
    url: SITE + homePath(lang),
    image: `${SITE}/hero.jpg`,
    installUrl: 'https://play.google.com/store/apps/details?id=com.rewrap.app',
    operatingSystem: 'Android', // add iOS when the App Store release lands
    applicationCategory: 'ReferenceApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: `${t.plans[0][1]}. ${t.pricing_title}` },
    featureList: t.groups.flatMap(([, items]) => items.map(([, title, text]) => `${title}: ${text}`)),
  };
  const faq = {
    '@type': 'FAQPage',
    '@id': `${SITE}${homePath(lang)}#faq`,
    inLanguage: lang,
    mainEntity: t.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [app, faq] }).replace(/</g, '\\u003c');
}

async function render(page, lang) {
  const path = page === 'privacy' ? '/privacy' : homePath(lang);
  const dom = new JSDOM(template, { url: SITE + path });
  const { window } = dom;
  const { document } = window;
  const t = translations[lang];

  // Each file carries only its own page.
  if (page === 'privacy') document.querySelector('#page-home').outerHTML = policy;
  // The Google Search Console tag stays permanently in index.html, and only there.
  const googleTag = document.querySelector('meta[name="google-site-verification"]');
  if (!googleTag) throw new Error('index.html lost its google-site-verification tag');
  if (path !== '/') { googleTag.nextSibling.remove(); googleTag.remove(); }

  window.matchMedia = () => ({ matches: false, addEventListener() {} });
  window.scrollTo = () => {};
  Object.defineProperty(window.navigator, 'languages', { value: ['en'] });
  for (const key of ['document', 'localStorage', 'history', 'navigator']) {
    Object.defineProperty(globalThis, key, { value: window[key], configurable: true });
  }
  Object.defineProperty(globalThis, 'window', { value: window, configurable: true });
  globalThis.requestAnimationFrame = () => 0;
  await import(`../src/app.js?render=${page}-${lang}`); // the query forces a fresh run per page

  // Put back what must be decided in the browser.
  document.documentElement.removeAttribute('data-theme');
  document.querySelector('meta[name="theme-color"]').setAttribute('content', '#0b1118');
  document.querySelectorAll('.seg-btn').forEach((b) => { b.classList.remove('active'); b.removeAttribute('aria-pressed'); });

  // The e-mail address must not sit in the source as plain text (see CONFIG in app.js).
  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    a.setAttribute('href', '#');
    if (a.textContent.includes('@')) a.textContent = '';
  });

  // Every answer stays open in the static markup; app.js collapses them on load.
  document.querySelectorAll('.faq-answer').forEach((p) => p.removeAttribute('hidden'));

  if (page === 'home') document.querySelector('#app-demo-iframe').setAttribute('src', `/demo/index.html?v=14&lang=${lang}`);

  // The guides exist only in English, so only the English pages link to them.
  const guides = document.querySelector('#guides');
  if (lang === 'en') guides.innerHTML = `\n${guideLinks()}\n`; else guides.remove();

  // Head: one canonical address per page, and the language versions pointing at each other.
  document.querySelectorAll('[data-prerender]').forEach((el) => {
    if (el.nextSibling && el.nextSibling.nodeType === 3) el.nextSibling.remove(); // its line break
    el.remove();
  });
  const add = (tag, attrs, text) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.setAttribute('data-prerender', '');
    if (text) el.textContent = text;
    document.head.append(el, '\n');
  };
  const setOg = (name, value) => document.querySelector(`meta[property="og:${name}"]`).setAttribute('content', value);
  if (document.head.lastChild.nodeType === 3) document.head.lastChild.data = '\n';
  add('link', { rel: 'canonical', href: SITE + path });
  add('meta', { property: 'og:url', content: SITE + path });
  if (page === 'home') {
    for (const { code } of LANGS) add('link', { rel: 'alternate', hreflang: code, href: SITE + homePath(code) });
    add('link', { rel: 'alternate', hreflang: 'x-default', href: `${SITE}/` });
    add('script', { type: 'application/ld+json' }, structuredData(t, lang));
  }
  if (page === 'privacy' || lang !== 'en') {
    setOg('title', document.title);
    setOg('description', page === 'privacy' ? t.pp_intro : t.meta_desc);
  }

  // Parsing moves the whitespace after </body> inside it; trim it so repeated runs are identical.
  if (document.body.lastChild.nodeType === 3) document.body.lastChild.data = '\n';

  const html = dom.serialize().trimEnd() + '\n';
  if (html.includes('rewrapapp@')) throw new Error(`The support e-mail leaked into ${path}`);
  console.log(path.padEnd(10), document.title);
  return html;
}

const files = {};
for (const { code } of LANGS) files[code === 'en' ? 'index.html' : `${code}/index.html`] = await render('home', code);
files['privacy.html'] = await render('privacy', 'en');

// The guides share the icons, fonts, stylesheet and theme script with the home page.
const head = template.slice(template.indexOf('<link rel="icon"'), template.indexOf('</head>'))
  .replace(/<title>.*?<\/title>\n?/s, '')
  .replace(/<(link|meta|script)[^>]*data-prerender[^>]*>([^<]*<\/script>)?\n?/g, '').trim();
for (const g of GUIDES) files[`${g.slug}/index.html`] = guidePage(g, head);

const today = new Date().toISOString().slice(0, 10);
const old = readFileSync(new URL('sitemap.xml', root), 'utf8');
const alternates = [...LANGS.map((l) => [l.code, homePath(l.code)]), ['x-default', '/']]
  .map(([code, p]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${SITE}${p}"/>`).join('\n');
// A page keeps its date unless its file really changed.
const entry = (file, path, links) => {
  let before = '';
  try { before = readFileSync(new URL(file, root), 'utf8'); } catch (e) {}
  const known = old.match(new RegExp(`<loc>${SITE}${path}</loc>\\s*<lastmod>([^<]+)`));
  const date = known && before === files[file] ? known[1] : today;
  return `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${date}</lastmod>\n${links ? links + '\n' : ''}  </url>`;
};
const urls = LANGS.map((l) => entry(l.code === 'en' ? 'index.html' : `${l.code}/index.html`, homePath(l.code), alternates));
urls.push(entry('privacy.html', '/privacy'));
for (const g of GUIDES) urls.push(entry(`${g.slug}/index.html`, `/${g.slug}/`));

for (const [file, html] of Object.entries(files)) {
  mkdirSync(new URL('.', new URL(file, root)), { recursive: true });
  writeFileSync(new URL(file, root), html);
}
writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
process.exit(0);
