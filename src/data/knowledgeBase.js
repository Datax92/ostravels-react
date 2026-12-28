// Everything "Your Own Travel Assistant" (/travel-assistant/ and the floating
// chat) is allowed to know. Built only from the site's own data files, so the
// bot answers with the same prices, requirements and pages the website shows.
// Used by api/chat.js (Vercel function) and server/index.js (local dev).

import { visaCountries } from "./visaCountries.js";
import { fileProcessingCountries } from "./fileProcessingCountries.js";
import { osPrices, formatPrice, PRICES_UPDATED, PRICE_YEAR } from "./pricing.js";
import { site } from "./site.js";
import { countryDirectory, guidePath, consultantPath } from "./countryDirectory.js";
import { umrahSheets, ROOMS, INCLUDES, NOTES, UMRAH_UPDATED, rs, sheetTitle, datesText, CITIES, DURATIONS } from "./umrahPackages.js";
import { articles } from "./articles.js";
import { blogPosts } from "./blogPosts.js";
import { tools, toolPath } from "./tools.js";
import { ticketingGuide, insuranceGuide, contactGuide } from "./serviceGuides.js";

const clean = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

function priceLine(slug) {
  const p = osPrices[slug];
  if (!p) return "on request (ask on WhatsApp)";
  const rows = p.options || [{ label: p.label, price: p.price }];
  return `${rows.map((o) => `${o.label} ${formatPrice(o.price, p.currency)}`).join("; ")} (${PRICE_YEAR})${p.note ? `. ${p.note}` : ""}`;
}

const dirByName = Object.fromEntries(countryDirectory.map((e) => [e.data.name, e]));

function formatCountry(c, category, pagePath) {
  const facts = (c.facts || [])
    .filter((f) => f.label || f.value)
    .map((f) => `  - ${f.label ? f.label + ": " : ""}${clean(f.value)}`)
    .join("\n");
  const requirements = (c.requirements || []).map((r) => `  - ${clean(r)}`).join("\n");
  const dir = dirByName[c.name];
  const pages = [pagePath, dir && consultantPath(dir.key), dir && guidePath(dir.key)].filter(Boolean).join(" , ");

  return `### ${c.name} (${category})
Pages: ${pages}
O.S price: ${priceLine(c.slug)}
Facts:
${facts || "  (none listed)"}
Requirements:
${requirements || "  (none listed)"}
Details: ${clean((c.description || []).join(" "))}`;
}

// Flatten a content section ({ h2, paragraphs, list, ordered, table, compare, links }) to text.
function sectionText(s) {
  if (!s) return "";
  const out = [];
  if (s.h2) out.push(`#### ${s.h2}`);
  for (const p of s.paragraphs || []) if (p) out.push(clean(p));
  for (const x of [...(s.list || []), ...(s.ordered || [])]) out.push(`- ${clean(x)}`);
  for (const r of s.table || []) out.push(`- ${clean(r.label)}: ${clean(r.value)}`);
  if (s.compare) out.push(...s.compare.rows.map((r) => `- ${r.map(clean).join(" | ")}`));
  for (const l of s.links || []) out.push(`- ${clean(l.label)} → ${l.path}${l.note ? ` (${clean(l.note)})` : ""}`);
  return out.join("\n");
}

function companySection() {
  return `## About O.S Travel & Tours (also called OS Travels)
- Office (only office): ${site.address}
- Hours: Monday to Saturday, 9:00 am – 6:00 pm
- Phone: ${site.phones[0]} · WhatsApp: ${site.phones[1]} (also ${site.phones.slice(2).join(", ")})
- Email: ${site.email} / ${site.emailAlt}
- Government licence: Department of Tourist Services (DTS) licence ${site.dtsNumber}, verify at ${site.dtsGovUrl}
- Google Business Profile (reviews, map): ${site.googleBusiness}
- Facebook: ${site.facebook}
- Experience: ${site.stats[0].value} years, ${site.stats[1].value} clients
- Authorized visa drop box agent for Malaysia, Thailand, Indonesia and Vietnam.
- Services: visit/tourist/family/business visit visas, Schengen/UK/USA/Canada/Australia visa file processing, Umrah packages, air ticketing, hotel booking, flight reservations for visas, travel insurance, embassy appointment booking.
- NOT offered: work visas, work permits, job offers, study visas. Say so politely if asked.
- Clients outside Islamabad apply through WhatsApp; original passports, when needed, travel by courier.
- Key pages: /visa/ (all visa countries), /visa-guides/ (price list), /visa-consultant-in-islamabad/, /schengen-visa-file-processing/, /umrah-packages/, /air-ticketing/, /travel-insurance/, /hotel-booking/, /flight-reservation-for-visa/, /embassy-appointment-booking/, /contact/, /tools/, /blog/`;
}

function umrahSection() {
  const sheets = umrahSheets.map((s) => {
    const rows = s.rows.map((r) =>
      `  - PKG ${String(r.pkg).padStart(2, "0")}: Makkah ${r.makkah.name} (${r.makkah.dist}, ${r.makkah.nights} nights) + Madinah ${r.madinah.name} (${r.madinah.dist}, ${r.madinah.nights} nights) — ${r.prices.map((p, i) => `${ROOMS[i]} ${rs(p)}`).join(", ")}`
    ).join("\n");
    return `### Umrah: ${sheetTitle(s)} — ${s.seasonLabel}
Route ${s.route}, baggage ${s.baggage}${s.meal ? ", meal on board" : ""}. Dates (departure–return): ${datesText(s)}.
Infant ${rs(s.infant)}; child without bed ${rs(s.child)}; child with bed same as adult.
${rows}`;
  }).join("\n\n");
  return `## Umrah Packages 2027 (prices per person in PKR, updated ${UMRAH_UPDATED})
Included in every package: ${INCLUDES.join(", ")}.
Notes: ${NOTES.join(" ")}
Pages: /umrah-packages/ , /ramadan-umrah-packages/ , ${Object.keys(DURATIONS).map((d) => `/${d}-days-umrah-package/`).join(" , ")} , ${Object.keys(CITIES).map((c) => `/umrah-packages-from-${c}/`).join(" , ")} , calculator /tools/umrah-cost-calculator/
Room types: Sharing (cheapest), Quad (4 per room), Triple, Double.

${sheets}`;
}

function articlesSection() {
  return articles.map((a) => {
    const body = (a.sections || []).filter((s) => !s.umrah).map(sectionText).filter(Boolean).join("\n");
    const faqs = (a.faqs || []).map((f) => `Q: ${clean(f.question)}\nA: ${clean(f.answer)}`).join("\n");
    return `### ${a.h1 || a.title}
Page: ${a.path}
${(a.intro || []).map(clean).join(" ")}
${body}
${faqs}`;
  }).join("\n\n");
}

function servicesSection() {
  const block = (title, path, sections) => `### ${title}\nPage: ${path}\n${sections.map(sectionText).join("\n")}`;
  return [
    block("Air Ticketing", "/air-ticketing/", ticketingGuide),
    block("Travel Insurance", "/travel-insurance/", insuranceGuide),
    block("Contact & Office", "/contact/", contactGuide),
  ].join("\n\n");
}

function blogSection() {
  return blogPosts.map((p) => {
    const faqs = (p.faqs || []).map((f) => `Q: ${clean(f.q)}\nA: ${clean(f.a)}`).join("\n");
    return `### ${p.title}\nPage: /blog/${p.slug}/\n${clean(p.excerpt)}${faqs ? `\n${faqs}` : ""}`;
  }).join("\n\n");
}

function toolsSection() {
  return tools.map((t) => `- ${t.name || t.title}: ${toolPath(t.slug)}`).join("\n");
}

// ── Knowledge chunks + retrieval ────────────────────────────────────────────
// The whole knowledge base is ~350K characters, too much to send with every
// question. It is split into "### " chunks; each question gets the company
// facts plus the chunks that best match the conversation.

function sections() {
  const visas = visaCountries.map((c) => formatCountry(c, "Visa", `/visa/${c.slug}/`)).join("\n\n");
  const files = fileProcessingCountries
    .map((c) => formatCountry(c, "Visa File Processing", `/schengen-visa-file-processing/${c.slug}/`))
    .join("\n\n");
  return [
    `## Visa Services by Country (prices updated ${PRICES_UPDATED})\n\n${visas}`,
    `## Visa File Processing (Schengen, UK, USA, Canada, Australia…)\n\n${files}`,
    umrahSection(),
    `## Services\n\n${servicesSection()}`,
    `## Guides, Hubs, Services and City Pages\n\n${articlesSection()}`,
    `## Blog\n\n${blogSection()}`,
  ];
}

// Full text (for debugging / local server).
export function buildKnowledgeBase() {
  return [companySection(), ...sections(), `## Free Tools\n${toolsSection()}`].join("\n\n");
}

const STOP = new Set("a an and are as at be by can do does for from get go has have how i in is it its me my of on or our the to visa visas what when where which who why will with you your ka ki ke kya hai hain mein main se ko aur kitne kitna kitni".split(" "));
const tokenize = (t) => (String(t).toLowerCase().normalize("NFKD").match(/[a-z0-9]+/g) || []).filter((w) => w.length > 1 && !STOP.has(w));
// Common spellings people type → the words used on the site.
const ALIASES = { umra: "umrah", omra: "umrah", umrha: "umrah", ticket: "ticketing", tickets: "ticketing", flight: "flights", uae: "dubai", emirates: "dubai", ksa: "saudi", usa: "usa", america: "usa", britain: "uk", england: "uk", schengan: "schengen", shengen: "schengen", insurence: "insurance", hotel: "hotels" };

function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp[a.length][b.length];
}

let INDEX = null;
function index() {
  if (INDEX) return INDEX;
  const chunks = [];
  for (const sec of sections()) {
    const [head, ...parts] = sec.split(/\n(?=### )/);
    const group = head.split("\n")[0];
    if (parts.length === 0) { chunks.push({ text: sec, title: group }); continue; }
    if (head.split("\n").length > 1) chunks.push({ text: head, title: group });
    for (const p of parts) chunks.push({ text: p, title: p.split("\n")[0] });
  }
  const df = new Map();
  for (const c of chunks) {
    c.tf = new Map();
    for (const w of tokenize(c.text)) c.tf.set(w, (c.tf.get(w) || 0) + 1);
    c.titleWords = new Set(tokenize(c.title));
    c.len = c.text.length;
    for (const w of c.tf.keys()) df.set(w, (df.get(w) || 0) + 1);
  }
  INDEX = { chunks, df, vocab: [...df.keys()] };
  return INDEX;
}

// Map a typed word to words in the knowledge base (exact, alias, or a close spelling).
function expand(word, idx) {
  const w = ALIASES[word] || word;
  if (idx.df.has(w)) return [w];
  if (w.length < 5) return [];
  return idx.vocab.filter((v) => v.length >= 4 && v[0] === w[0] && editDistance(w, v) <= 2).slice(0, 3);
}

// queries: newest user message first; older ones count for less.
export function selectContext(queries, budget = 32000) {
  const idx = index();
  const N = idx.chunks.length;
  const weights = new Map();
  queries.forEach((q, i) => {
    const wq = i === 0 ? 1 : i === 1 ? 0.5 : 0.25;
    for (const word of tokenize(q)) for (const t of expand(word, idx)) weights.set(t, Math.max(weights.get(t) || 0, wq));
  });
  const scored = idx.chunks.map((c) => {
    let score = 0;
    for (const [t, wq] of weights) {
      const tf = c.tf.get(t);
      if (!tf) continue;
      const idf = Math.log(1 + N / idx.df.get(t));
      score += wq * idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * c.len / 3000)) + (c.titleWords.has(t) ? 3 : 0));
    }
    return { c, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score);

  const picked = [];
  let used = 0;
  for (const { c } of scored) {
    if (used + c.len > budget) continue;
    picked.push(c.text);
    used += c.len;
    if (picked.length >= 14) break;
  }
  return [companySection(), `## Free Tools\n${toolsSection()}`, ...picked].join("\n\n");
}
