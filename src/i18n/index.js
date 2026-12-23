// Rewrap — i18n aggregator.
// Every language lives in its own module and must expose exactly the same
// key set and array shapes as en.js:
//   why[], cards[]  -> [iconName, title, text]
//   groups[]        -> [groupTitle, [[iconName, title, text], ...]]
//   plans[]         -> [iconName, title, tagline, [item, ...]]
//   faqs[]          -> [question, answer]
// Icon names are structural, not copy — they are identical in every language.
// Only en.js carries pp_sections (the full policy): other languages translate the
// summary and fall back to the English sections, flagged by pp_note_en.
import en from './en.js';
import de from './de.js';
import fr from './fr.js';
import lv from './lv.js';
import lt from './lt.js';
import hu from './hu.js';
import pl from './pl.js';
import ro from './ro.js';
import ru from './ru.js';

export const translations = { en, de, fr, lv, lt, hu, pl, ro, ru };

// Display order in the language menu: English first, then alphabetical by native name.
export const LANGS = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch' },
  { code: 'fr', flag: '🇫🇷', label: 'Français' },
  { code: 'lv', flag: '🇱🇻', label: 'Latviešu' },
  { code: 'lt', flag: '🇱🇹', label: 'Lietuvių' },
  { code: 'hu', flag: '🇭🇺', label: 'Magyar' },
  { code: 'pl', flag: '🇵🇱', label: 'Polski' },
  { code: 'ro', flag: '🇷🇴', label: 'Română' },
  { code: 'ru', flag: '🇷🇺', label: 'Русский' },
];

export const STORAGE_KEY = 'rewrap-lang';

// Deprecated tags that map onto a language we ship ("mo" is legacy Moldovan).
const ALIASES = { mo: 'ro' };

const SUPPORTED = new Set(LANGS.map((l) => l.code));

// "de-AT", "fr_CA", "RU-ru" -> "de" / "fr" / "ru"; null when unsupported.
function normalise(tag) {
  if (!tag) return null;
  const base = String(tag).toLowerCase().replace(/_/g, '-').split('-')[0];
  const code = ALIASES[base] || base;
  return SUPPORTED.has(code) ? code : null;
}

function readStored() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

export function storeLang(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch (e) {}
}

/** Home page address of a language: English at the root, the others in their own folder. */
export function homePath(code) {
  return code === 'en' ? '/' : `/${code}/`;
}

/** "/ro/" -> "ro"; null for "/", "/privacy" and anything else that names no language. */
export function langFromPath(pathname) {
  const match = /^\/([a-z]{2})(\/(index\.html)?)?$/.exec(pathname);
  return match && match[1] !== 'en' && SUPPORTED.has(match[1]) ? match[1] : null;
}

/**
 * Resolve the language to start in, most explicit signal first:
 *   1. the address itself: /ro/, /de/ ...
 *   2. ?lang=de in the URL   — older shared links, and /privacy
 *   3. a previously chosen language from localStorage
 *   4. the device languages, in the order the user ranked them in their OS
 *   5. English
 */
export function detectLang() {
  const fromPath = langFromPath(window.location.pathname);
  if (fromPath) {
    storeLang(fromPath);
    return fromPath;
  }

  try {
    const fromUrl = normalise(new URLSearchParams(window.location.search).get('lang'));
    if (fromUrl) {
      storeLang(fromUrl);
      return fromUrl;
    }
  } catch (e) {}

  const saved = normalise(readStored());
  if (saved) return saved;

  const tags = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language];
  for (const tag of tags) {
    const code = normalise(tag);
    if (code) return code;
  }

  return 'en';
}
