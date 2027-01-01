// The English guide pages: plain HTML, no JavaScript beyond the theme. prerender.mjs writes them
// and adds them to the sitemap. Say only what the released app does (src/i18n/en.js is the reference).
const SITE = 'https://rewrap-pdf.vercel.app';
const IOS = 'https://testflight.apple.com/join/cNFZfETe';
const play = (slug) => `https://play.google.com/store/apps/details?id=com.rewrap.app&referrer=utm_source%3Dwebsite%26utm_medium%3Dreferral%26utm_campaign%3D${slug}`;

const ORIGINAL = ['original', 'A scanned book page in Rewrap, shown as the original: the whole page fits the screen, in small print.', 'Original: the page as printed.'];
const REFLOW = ['reflow', 'The same page in Rewrap’s Reflow view: larger text, wrapped to the width of the phone.', 'Reflow: the same page, larger, same width.'];

export const GUIDES = [
  {
    slug: 'read-pdf-on-phone',
    link: 'Read a PDF on your phone',
    title: 'How to read a PDF on your phone without zooming | Rewrap',
    desc: 'PDF text too small on your phone? See why it happens, what you can try, and how Reflow enlarges the text and wraps it to your screen. Free for digital PDFs.',
    h1: 'How to read a PDF on your phone without zooming',
    intro: 'A PDF page is made for paper, so on a phone the text comes out tiny. Rewrap enlarges the text and wraps it to the width of your screen, so you only scroll down.',
    shots: [ORIGINAL, REFLOW],
    sections: [
      ['Why PDF text is so small on a phone', ['A PDF stores a finished page: every line has a fixed place. A phone has to shrink the whole page to fit it on the screen. If you zoom in, the lines become wider than the screen, and you drag the page left and right on every line.']],
      ['Read a PDF with Reflow, step by step', { ol: ['Install Rewrap and open your PDF. It opens as the original page.', 'Tap “Reflow” at the top of the screen.', 'Tap “Aa” and press + next to “Text size” until it is comfortable.', 'Scroll down to read. Your place and your text size are remembered for each book.'] }],
      ['What happens to pictures and tables', ['Images, tables and figures stay in their place between the paragraphs. Press and hold one to look at it closely. To see the printed page again, tap “Original”; both views share the same position.']],
      ['Other things you can try', { ul: ['Turn the phone sideways. The text gets a little larger, but you see fewer lines.', 'Pinch to zoom. This works well for a map or a diagram, less well for long reading.', 'Look for an EPUB of the same book. EPUB files adapt to any screen, and Rewrap opens them too.'] }],
      ['When to use the original page', ['For contracts, official forms and any document where the exact wording or layout matters, rely on the original page. Reflow re-lays out the text for reading, and does not change your file.']],
    ],
    faqs: [
      ['Is it free?', 'Yes. Reading digital PDFs in Reflow is free, with no page limit and no time limit. Recognizing scanned pages is part of a one-time unlock, with a 14-day trial.'],
      ['Does it work offline?', 'Yes. The page is re-laid out on your phone. Your file is not uploaded, and you do not need an account.'],
      ['Does it work with two-column articles?', 'Yes. The columns are read one after the other, as a single column of larger text. Unusual layouts can still come out wrong; the original page is one tap away.'],
    ],
  },
  {
    slug: 'scanned-pdf-reader',
    link: 'Read scanned PDFs',
    title: 'Scanned PDF reader for Android and iPhone | Rewrap',
    desc: 'Make the text of a scanned PDF or a photographed page larger on your phone. Rewrap recognizes the page on the device, offline, and wraps the text to your screen.',
    h1: 'Read scanned PDFs with larger text',
    intro: 'A scanned book is a set of pictures, so most readers can only zoom into it. Rewrap recognizes the words on your phone, then enlarges them and wraps them to your screen.',
    shots: [ORIGINAL, REFLOW, ['scan-crop', 'Rewrap’s camera scanner finding the four corners of a photographed book page.', 'The scanner finds the edges of the page.'], ['scan-result', 'The photographed page after Rewrap straightened and cleaned it.', 'The page, straightened and cleaned.']],
    sections: [
      ['How to read a scanned PDF', { ol: ['Open the PDF in Rewrap.', 'Tap “Reflow”. The pages are recognized on the phone as you read.', 'Tap “Aa” to choose the text size and the spacing.', 'If a word was read wrong, correct it once. The fix can apply to the whole book.'] }],
      ['The printed letters stay', ['Rewrap can cut the letters from the scanned page and draw them larger, instead of replacing them with a phone font. Old typefaces and accents stay as printed. You can switch this off and use another font.']],
      ['Photos and paper books', ['The camera scanner straightens pages photographed at an angle and splits double pages. You can also open one photo, or a whole folder of photos as one book.']],
      ['Which languages are recognized', ['Recognition works offline for languages in the Latin alphabet, for Greek, and for Russian, Ukrainian, Bulgarian and Serbian in Cyrillic. Hungarian keeps its ő and ű. Arabic, Hebrew and Thai are not supported.']],
      ['What to expect', ['Recognition is not perfect. A faint, crooked or handwritten page can come out with errors, and a picture of the page stays available under “Original”. For anything where each word matters, check the original page.']],
    ],
    faqs: [
      ['Are my scans uploaded?', 'No. The pages are recognized on your phone, in airplane mode too. There is no account and no server of ours.'],
      ['Is it free?', 'Recognizing scans and the camera scanner are part of a one-time unlock, with a 14-day trial and no subscription. You start the trial yourself, on Android and on iPhone alike. Pages you already recognized stay readable.'],
      ['Can I search in a scanned book?', 'Yes. Once the pages are recognized, you can search the book, highlight passages and write notes.'],
      ['Can I turn a scan into an EPUB?', 'Yes, into EPUB, TXT or DOCX, on the phone. Converting is part of the same unlock.'],
    ],
  },
  {
    slug: 'accessible-pdf-reader',
    link: 'Large text and dyslexia',
    title: 'Accessible PDF reader: large text, dyslexia font | Rewrap',
    desc: 'Read PDFs with large text, a dyslexia-friendly font, wider spacing, a reading ruler, dark themes or a voice. On Android and iPhone, offline.',
    h1: 'An accessible PDF reader for your phone',
    intro: 'Most PDF readers show the page as it was printed. Rewrap lays the text out again, so you can choose the size, the font, the spacing and the colours, or listen to it.',
    shots: [REFLOW, ['settings', 'The Aa panel in Rewrap: text size, line spacing, letter spacing and page colour.', 'Size, spacing and colour, under “Aa”.'], ['night', 'A book page in Rewrap’s Night theme.', 'Night theme, on the page itself.'], ['read-aloud', 'Rewrap reading aloud: the sentence and the spoken word are marked on the page.', 'Read aloud marks the spoken word.']],
    sections: [
      ['If the text is too small', ['Make it larger and it wraps to the width of the screen, so you never scroll sideways. Rewrap remembers the size for each book.']],
      ['If you have dyslexia', ['Choose the dyslexia-friendly font, widen the space between lines and letters, and turn on the reading ruler, which dims everything except the lines you are reading. Bionic bold marks the start of each word. People differ, so try them one at a time.']],
      ['If bright pages tire your eyes', ['Sepia, Night and pure black change the colour of the real page too, while photos keep their colours. You can also build your own theme.']],
      ['If you would rather listen', ['Read aloud uses the voices installed on your phone, in the language of the book. The spoken word is marked on the page, you choose the speed, and the voice continues with the screen off.']],
      ['What Rewrap does not do', ['Rewrap is a reading app, not a screen reader, and it does not repair the accessibility tags inside a PDF. If you use TalkBack or VoiceOver, try the free version with one of your own books first.']],
    ],
    faqs: [
      ['Which of these are free?', 'For digital PDFs, EPUB and TXT: text size, spacing, the dyslexia-friendly font, the reading ruler and all the themes. Read aloud and recognizing scans are part of a one-time unlock, with a 14-day trial.'],
      ['Does the dyslexia-friendly font work in scanned books?', 'Yes. The text is recognized first, then set in the font you choose.'],
      ['Do my books leave the phone?', 'No. Rewrap has no account and no server of ours, and reading works offline.'],
    ],
  },
];

const list = (tag, items) => `<${tag} class="guide-list">${items.map((i) => `<li>${i}</li>`).join('')}</${tag}>`;
const body = (b) => Array.isArray(b) ? b.map((p) => `<p>${p}</p>`).join('\n') : b.ol ? list('ol', b.ol) : list('ul', b.ul);

export function guideLinks(except) {
  return GUIDES.filter((g) => g.slug !== except).map((g) => `<a href="/${g.slug}/">${g.link}</a>`).join('\n');
}

/** `head` = the shared part of <head> taken from index.html (icons, fonts, stylesheet, theme script). */
export function guidePage(g, head) {
  const url = `${SITE}/${g.slug}/`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': url, url, name: g.h1, description: g.desc, inLanguage: 'en', about: { '@id': `${SITE}/#app` } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: 'en', mainEntity: g.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };
  const cta = `<div class="cta-row">
<a class="btn btn-primary" href="${play(g.slug)}">Get it on Google Play</a>
<a class="btn btn-secondary" href="${IOS}">Join the iPhone beta (TestFlight)</a>
</div>`;
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0b1118">
<title>${g.title}</title>
<meta name="description" content="${g.desc}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${g.h1}">
<meta property="og:description" content="${g.desc}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/hero.jpg">
<meta name="twitter:card" content="summary_large_image">
${head}
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header class="site-header">
<a class="brand" href="/"><img src="/assets/brand/icon_96.webp" width="36" height="36" alt=""><span>Rewrap</span></a>
<nav class="guide-nav" aria-label="Main"><a href="/#features">Features</a><a href="/#pricing">Pricing</a></nav>
</header>
<main class="guide">
<h1 class="serif">${g.h1}</h1>
<p class="lead">${g.intro}</p>
${cta}
<p class="note">Works offline. On iPhone, Rewrap is in public beta through Apple’s TestFlight app.</p>
<div class="guide-shots" tabindex="0" role="group" aria-label="Screenshots">
${g.shots.map(([f, alt, cap], i) => `<figure><img src="/assets/guides/${f}.webp" width="540" height="1200" alt="${alt}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}><figcaption>${cap}</figcaption></figure>`).join('\n')}
</div>
${g.sections.map(([h, b]) => `<section>\n<h2>${h}</h2>\n${body(b)}\n</section>`).join('\n')}
<section id="faq">
<h2>Questions</h2>
${g.faqs.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join('\n')}
</section>
${cta}
</main>
<footer class="footer">
<nav class="guide-more" aria-label="More">
<a href="/">Rewrap home</a>
${guideLinks(g.slug)}
<a href="/privacy">Privacy policy</a>
</nav>
<p class="footer-marks">Rewrap by Atila Boythe Aszalos</p>
<p class="footer-marks">Screenshots from Rewrap on Android. Google Play is a trademark of Google LLC. iPhone and TestFlight are trademarks of Apple Inc.</p>
</footer>
</body></html>
`;
}
