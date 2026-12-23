// Writes the English page into index.html, so crawlers that do not run JavaScript can read it.
// Runs the site's own app.js inside jsdom: there is no second copy of the templates to maintain.
//   npm install --no-save jsdom && node tools/prerender.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const file = new URL('../index.html', import.meta.url);
const source = readFileSync(file, 'utf8');
const dom = new JSDOM(source, { url: 'https://rewrap-pdf.vercel.app/?lang=en' });
const { window } = dom;
const { document } = window;

window.matchMedia = () => ({ matches: false, addEventListener() {} });
window.scrollTo = () => {};
for (const key of ['window', 'document', 'localStorage', 'history']) {
  Object.defineProperty(globalThis, key, { value: key === 'window' ? window : window[key], configurable: true });
}
globalThis.requestAnimationFrame = () => 0;

await import('../src/app.js');
const { default: en } = await import('../src/i18n/en.js');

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

const app = {
  '@type': 'MobileApplication',
  '@id': 'https://rewrap-pdf.vercel.app/#app',
  name: 'Rewrap',
  description: en.meta_desc,
  url: 'https://rewrap-pdf.vercel.app/',
  image: 'https://rewrap-pdf.vercel.app/hero.jpg',
  installUrl: 'https://play.google.com/store/apps/details?id=com.rewrap.app',
  operatingSystem: 'Android',
  applicationCategory: 'ReferenceApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP', description: 'Free to read. An optional one-time in-app purchase unlocks scans, read aloud and conversion.' },
  featureList: en.groups.flatMap(([, items]) => items.map(([, title, text]) => `${title}: ${text}`)),
};
const faq = {
  '@type': 'FAQPage',
  '@id': 'https://rewrap-pdf.vercel.app/#faq',
  mainEntity: en.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};
let ld = document.querySelector('script[type="application/ld+json"]');
if (!ld) {
  ld = document.createElement('script');
  ld.type = 'application/ld+json';
  document.head.append(ld, '\n');
}
ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [app, faq] }).replace(/</g, '\\u003c');

// Parsing moves the whitespace after </body> inside it; trim it so repeated runs are identical.
if (document.body.lastChild.nodeType === 3) document.body.lastChild.data = '\n';

const html = dom.serialize().trimEnd() + '\n';
if (html.includes('rewrapapp@')) throw new Error('The support e-mail leaked into index.html');
writeFileSync(file, html);
console.log(`index.html prerendered: ${document.body.textContent.replace(/\s+/g, ' ').length} characters of text`);
process.exit(0);
