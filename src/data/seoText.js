// Shared title / description rules — used by the <SEO> component at runtime
// AND by scripts/prerender.js, so Google sees the same title either way.

import { dropboxNotices } from "./dropboxNotices.js";

export const SITE_NAME = "O.S Travel & Tours";
const SHORT_BRAND = "O.S Travels";
const TITLE_MAX = 62;
const DESC_MAX = 158;

const cutAtWord = (s, max) =>
  s.length <= max ? s : s.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s,—–\-&|:]+$/, "").trim();

// Adds the brand without ever cutting the keyword part of the title:
// full brand if it fits, short brand if that fits, otherwise no brand.
export function brandTitle(base) {
  if (!base) return `${SITE_NAME} | Best Travel Agency in Islamabad`;
  const clean = base.replace(/\s*[|—–-]\s*O\.S Travel(s| & Tours)\s*$/i, "").trim();
  for (const t of [`${clean} | ${SITE_NAME}`, `${clean} | ${SHORT_BRAND}`]) {
    if (t.length <= TITLE_MAX) return t;
  }
  return cutAtWord(clean, TITLE_MAX);
}

export function clampDescription(desc) {
  if (!desc) return desc;
  const d = desc.replace(/\s+/g, " ").trim();
  return d.length <= DESC_MAX + 2 ? d : cutAtWord(d, DESC_MAX - 1) + "…";
}

// Page titles / headings shared by runtime pages and the prerenderer.
// "Authorized" is used only where we hold an embassy drop-box authorization
// (src/data/dropboxNotices.js) — never claim it for any other country.
export const isAuthorizedVisa = (slug) => Boolean(dropboxNotices[slug]);
// A country may set `seoTitle` when people search a different phrase
// (e.g. "Malaysia visit visa from Pakistan").
export const visaPageTitle = (c) => c.seoTitle || `${isAuthorizedVisa(c.slug) ? "Authorized" : "Best"} ${c.name} Visa Services in Islamabad`;
export const visaFeeHeading = (name, updated) => `${name} Visit Visa Fee from Pakistan (${updated})`;
export const filePageTitle = (c) => `${c.name} Visa File Processing in Islamabad`;

// First candidate that still fits with the brand after it — so the company
// name stays in the title ("… | O.S Travel & Tours") for long country names.
export function fitTitle(candidates) {
  return candidates.find((c) => `${c} | ${SHORT_BRAND}`.length <= TITLE_MAX) || candidates[candidates.length - 1];
}

// Processing-time fact → text that reads well after "usually" / "is":
// "Usually 7–15 working days" → "7–15 working days", "15 Working Days" → "15 working days".
export const processingText = (v) => {
  const t = v
    .replace(/^(usually|officially|typically|allow|about)\s+/i, "")
    .replace(/^about\s+/i, "")
    .replace(/\b(Working|Days?|Weeks?|Hours?|Months?|Business|Calendar)\b/g, (w) => w.toLowerCase());
  return t.charAt(0).toLowerCase() + t.slice(1);
};
export const lowerFirst = (v) => v.charAt(0).toLowerCase() + v.slice(1);

export const seasonLabel = (updated) => {
  const y = Number(String(updated).match(/\d{4}/)?.[0]);
  return y ? String(y) : "";
};

// "a Azerbaijan visa" → "an Azerbaijan visa" (same for Uzbekistan).
export const fixArticles = (entry, content) =>
  ["azerbaijan", "uzbekistan"].includes(entry.key) ? JSON.parse(JSON.stringify(content).replace(/\b([Aa]) (Azerbaijan|Uzbekistan)\b/g, "$1n $2")) : content;
