// ============================================================================
// Content builders for the per-country keyword landing pages. Used by both the
// React pages (CountryGuide / CountryAgency) and scripts/prerender.js, so the
// static HTML Google crawls contains exactly the same text users see.
//
// The two page types answer different search intents on purpose:
//   guide  → "Can I get a {country} visa as a Pakistani, what do I need?"
//   agency → "Who should I hire to process my {country} visa, and why?"
// ============================================================================

import { umrahSheetsHtml } from "./umrahPackages.js";
import { site } from "./site.js";
import { formatPrice, PRICE_YEAR } from "./pricing.js";
import { dropboxNotices } from "./dropboxNotices.js";
import { guidePath, consultantPath } from "./countryDirectory.js";
import { postsForCountry } from "./blogLinks.js";
import { fixArticles, fitTitle, seasonLabel, processingText } from "./seoText.js";
import { countryDetails } from "./fileProcessingDetails.js";

// Arrival rules for countries that don't need a visa in advance.
const NO_ADVANCE = { voa: "visa on arrival", visafree: "no visa (visitor's permit on arrival)" };

function findFact(facts, re) {
  const f = facts.find((x) => re.test(x.label) && x.value);
  return f ? f.value.replace(/^:\s*/, "") : null;
}

function visaKind(entry) {
  const facts = entry.data.facts;
  if (["evisa", "voa", "visafree", "sponsor"].includes(entry.data.route)) return "evisa";
  const type = (findFact(facts, /visa type|category/i) || "").toLowerCase();
  if (entry.category === "schengen") return "schengen";
  if (entry.category === "file") return "file";
  if (/eta|e-visa|evisa|online/.test(type) || facts.some((f) => /100% online|online —/i.test(f.value))) return "evisa";
  return "embassy";
}

export function glanceRows(entry) {
  const facts = entry.data.facts;
  const rows = [];
  const add = (label, value) => value && rows.push({ label, value });
  const r = entry.data.route;
  add("Visa required for Pakistanis", NO_ADVANCE[r] ? `No advance visa — ${NO_ADVANCE[r]}` : "Yes — apply before travel");
  add("Visa type", findFact(facts, /visa type|visa category|^category/i));
  add("Validity", findFact(facts, /validity/i));
  add("Stay allowed", findFact(facts, /duration of stay/i));
  add("Processing time", findFact(facts, /processing time/i));
  if (entry.data.priceEntry) {
    const p = entry.data.priceEntry;
    add(`O.S price (${PRICE_YEAR})`, `${p.options && !p.singlePrice ? "From " : ""}${formatPrice(p.price, p.currency)}`);
  }
  return rows;
}

export function priceRows(entry) {
  const p = entry.data.priceEntry;
  if (!p) return [];
  return p.options
    ? p.options.map((o) => ({ label: o.label, value: formatPrice(o.price, p.currency) }))
    : [{ label: p.label, value: formatPrice(p.price, p.currency) }];
}

function steps(entry, kind) {
  const n = entry.name;
  if (entry.data.steps) return entry.data.steps;
  if (NO_ADVANCE[entry.data.route]) {
    return [
      `Send us your passport copy and travel dates; we check that the ${n} entry rules fit your trip.`,
      `We book the return flight and the accommodation that airline staff and immigration ask to see.`,
      `You complete any online registration or arrival form ${n} asks for before the flight.`,
      `On arrival, show your passport, return ticket, hotel booking and funds at the immigration desk.`,
    ];
  }
  if (kind === "evisa") {
    return [
      `Send scanned copies of your ${entry.data.minimalDocs ? "passport" : n === "Cambodia" ? "passport bio-page, photo, CNIC and 3-month bank statement" : "passport bio-page, photo and CNIC"} to O.S Travel & Tours on WhatsApp or email.`,
      `We check eligibility, prepare your ${n} application${entry.data.minimalDocs ? "" : " and arrange the flight and hotel reservations it needs"}.`,
      `We submit the application on the official ${n} portal and pay the government fee on your behalf.`,
      `You receive the approved ${n} visa / travel authorisation by email and WhatsApp — print it and travel.`,
    ];
  }
  if (kind === "schengen") {
    return [
      `Book a free file assessment — we review your bank statement, employment and travel history for ${n}.`,
      `We prepare the full ${n} Schengen file: application form, cover letter, itinerary, flight & hotel reservations and travel insurance.`,
      `We book your appointment at the ${n} visa application centre and brief you for biometrics.`,
      `Track your passport and collect it from the visa centre once the embassy has decided.`,
    ];
  }
  return [
    `Contact us for a document checklist tailored to your profile (employed, business, student or family visit).`,
    `We audit your documents and prepare the ${n} visa file — forms, cover letter, itinerary and reservations.`,
    `We submit your file to the ${n} embassy / visa centre (or book your appointment) and track progress.`,
    `Collect your passport with the ${n} visa — we notify you on WhatsApp as soon as it is ready.`,
  ];
}

function officialLine(entry) {
  const o = entry.data.officialSite;
  return o ? { label: o.label, url: o.url } : null;
}

// ── "{Country} visa for Pakistani" ─────────────────────────────────────────
export const guideContent = (entry) => fixArticles(entry, buildGuideContent(entry));

function buildGuideContent(entry) {
  const n = entry.name;
  const kind = visaKind(entry);
  const d = entry.data;
  const processing = findFact(d.facts, /processing time/i);
  const price = d.priceEntry;
  const priceText = price ? `${price.options && !price.singlePrice ? "from " : ""}${formatPrice(price.price, price.currency)}` : "on request";

  const arrival = NO_ADVANCE[d.route];
  const intro = [
    `${arrival ? `Pakistani passport holders do not need to apply in advance for ${n} — entry is by ${arrival}, subject to the documents checked at the airport.` : `Yes — Pakistani passport holders need a visa to visit ${n}.`} This ${PRICE_YEAR} guide explains the ${n} visa requirements for Pakistani citizens: which visa to apply for, the documents you need, processing time, current price and how to apply from Islamabad, Lahore, Karachi or anywhere in Pakistan.`,
    d.description[0],
  ];

  const sections = [
    {
      h2: `${n} Visa for Pakistani Citizens — At a Glance`,
      table: glanceRows(entry),
    },
    {
      h2: `${n} Visa Cost for Pakistanis (${PRICE_YEAR})`,
      paragraphs: [
        `The O.S Travel & Tours price for a ${n} visa is ${priceText}.${price && price.note ? " " + price.note : ""} Prices change when embassies revise their fees, so confirm the final amount on WhatsApp before you pay.`,
      ],
      table: priceRows(entry),
    },
    {
      h2: `${n} Visit Visa Requirements from Pakistan — Documents Checklist`,
      list: d.requirements,
    },
    {
      h2: `How to Apply for a ${n} Visa from Pakistan`,
      ordered: steps(entry, kind),
    },
    ...(d.guide || []),
    countryDetails[d.slug] && {
      h2: `${n} Travel Basics for Pakistani Visitors`,
      table: [
        { label: "Capital", value: countryDetails[d.slug].capital },
        { label: "Currency", value: countryDetails[d.slug].currency },
        { label: "Popular cities", value: countryDetails[d.slug].cities },
      ],
      paragraphs: countryDetails[d.slug].tip ? [`Visa tip: ${countryDetails[d.slug].tip}`] : [],
    },
    !arrival && {
      h2: `${n} Visa Processing Time`,
      paragraphs: [
        processing
          ? `Typical processing time for a ${n} visa for Pakistani applicants is ${processingText(processing)}. Apply well before your travel date — embassies can take longer in peak season and may ask for extra documents.`
          : `Processing time for a ${n} visa depends on the embassy workload and your profile. Apply at least 3–4 weeks before your travel date.`,
      ],
    },
 ].filter(Boolean);

  const faqs = [
    {
      question: `Do Pakistanis need a visa for ${n}?`,
      answer: arrival
        ? `Not in advance. Pakistani passport holders receive a ${arrival} in ${n} when they show a return ticket, confirmed accommodation and enough funds. O.S Travel & Tours books the flights and hotels that immigration checks.`
        : `Yes. Pakistani passport holders must get a ${n} visa${d.route === "sponsor" ? " through a sponsor" : kind === "evisa" ? " or electronic travel authorisation online" : ""} before travelling. ${d.steps ? "We check the sponsor's documents and guide both sides through the request." : "O.S Travel & Tours can apply on your behalf."}`,
    },
    {
      question: `How much does a ${n} visa cost for Pakistani citizens?`,
      answer: price ? `With O.S Travel & Tours the ${n} visa costs ${priceText} (${PRICE_YEAR} price list).${price.note ? " " + price.note : ""}` : `We quote the ${n} visa on request, because the cost depends on the visa type and your profile. Ask on WhatsApp for a written price.`,
    },
    {
      question: `How long does a ${n} visa take from Pakistan?`,
      answer: arrival ? `The visa or permit is given at the airport, so there is no wait before you travel.` : processing ? `Usually ${processingText(processing)}, depending on the ${kind === "evisa" ? "workload" : "embassy"} and your documents.` : `It depends on the embassy — contact us for the current processing time.`,
    },
    {
      question: `What bank balance is needed for a ${n} visa?`,
      answer: n === "Thailand" ? "The amount depends on your trip and your profile. The embassy wants a six-month bank statement and an account maintenance letter that match your income. Send us your statement on WhatsApp and we will advise you before you apply." : n === "Singapore" ? "ICA does not publish a fixed amount. A steady statement that matches your income and covers your trip matters most. Send us your statement on WhatsApp and we will advise you before you apply." : n === "Cambodia" ? "We do not know of a fixed official amount. Your last 3-month statement should show regular transactions and enough money for your trip. We review it before we submit your application." : d.minimalDocs ? `We do not need a bank statement for the ${n} e-visa. Only your passport is required.` : arrival ? `No fixed figure is published for most countries. Carry enough cash and a working card for hotels, food and transport for the whole stay, because immigration may ask.` : `There is no single official figure for most countries; the ${kind === "evisa" ? "visa officer" : "embassy"} wants to see a stable 6-month statement that comfortably covers your trip. We review your statement before submission and advise if it needs strengthening.`,
    },
    {
      question: `Can I apply for a ${n} visa from outside Islamabad?`,
      answer: `Yes. Clients from Rawalpindi, Lahore, Karachi, Peshawar, Faisalabad, Multan and across Pakistan apply through us by WhatsApp, email and courier.`,
    },
  ];

  return {
    title: fitTitle([
      `${n} Visa Requirements for Pakistani Citizens ${seasonLabel(PRICE_YEAR)}`,
      `${n} Visa Requirements for Pakistani ${seasonLabel(PRICE_YEAR)}`,
      `${n} Visa Requirements ${seasonLabel(PRICE_YEAR)}`,
    ]),
    metaDescription: `${n} visa requirements for Pakistani citizens ${seasonLabel(PRICE_YEAR)}: documents, processing time & price (${priceText}). Apply from Islamabad with O.S Travel & Tours.`,
    h1: `${n} Visa Requirements for Pakistani Citizens ${seasonLabel(PRICE_YEAR)}`,
    intro,
    sections,
    faqs,
    official: officialLine(entry),
    crossLink: { label: `Talk to a ${n} visa consultant in Islamabad`, path: consultantPath(entry.key) },
    related: [{ label: `${n} visa fee & service`, path: entry.servicePath }, ...postsForCountry(entry.key)],
  };
}

// What the paid service covers for a country — shared with the consultant page.
export function serviceIncluded(entry) {
  const n = entry.name;
  const d = entry.data;
  const kind = visaKind(entry);
  const arrival = NO_ADVANCE[d.route];
  return d.included || (arrival ? [
    `Advice on the ${n} entry rules for your passport and travel dates`,
    "Return flight and hotel bookings that check-in staff can verify",
    "Help with any online registration or arrival form",
    "Travel insurance and WhatsApp support while you travel",
  ] : {
    evisa: [
      `Eligibility check and ${n} application filed on the official portal`,
      "Government fee payment handled for you",
      "Flight & hotel reservations for the application",
      "Approved visa delivered by email and WhatsApp",
    ],
    schengen: [
      `${n} Schengen visa application form & cover letter`,
      "Bank statement and document audit",
      "Day-by-day itinerary, flight & hotel reservations",
      "Schengen-compliant travel insurance (€30,000 cover)",
      "Visa centre appointment booking & interview briefing",
    ],
    file: [
      `${n} visa application form and complete file preparation`,
      "Financial document review & cover letter",
      "Travel itinerary, flight & hotel reservations",
      "Appointment / biometrics booking and submission guidance",
      "Follow-up until a decision is received",
    ],
    embassy: [
      `${n} visa form, cover letter and document checklist`,
      "Document audit before submission",
      "Flight & hotel reservations",
      "Embassy / drop-box submission and passport collection",
      "Status updates on WhatsApp",
    ],
  }[kind]);
}

// ── "Best travel agency for {Country} visa" ────────────────────────────────
export function agencyContent(entry) {
  const n = entry.name;
  const kind = visaKind(entry);
  const d = entry.data;
  const price = d.priceEntry;
  const priceText = price ? `${price.options && !price.singlePrice ? "from " : ""}${formatPrice(price.price, price.currency)}` : "on request";
  const notice = dropboxNotices[d.slug];

  const processing = findFact(d.facts, /processing time/i);
  const where = findFact(d.facts, /submission|^application$|application centre/i);
  const details = countryDetails[d.slug];
  const docs = d.requirements.filter((r) => r.length < 140);

  const reasons = [
    notice ? notice.heading + " — " + notice.text.split(".")[0] + "." : null,
    `Licensed by the Department of Tourist Services (DTS), Government of Pakistan, with ${site.stats[0].value} years of visa experience.`,
    `Physical office in Blue Area, Islamabad — walk in for a face-to-face ${n} file review.`,
    `Transparent ${n} visa price (${priceText}) agreed before you pay.`,
  ].filter(Boolean);

  const arrival = NO_ADVANCE[d.route];
  const included = serviceIncluded(entry);

  const sections = [
    notice && {
      h2: `Authorized ${n} Visa Drop Box Agent in Islamabad`,
      paragraphs: [
        `${n} visa applications from Pakistan can be lodged through an embassy-approved drop box agent instead of an unknown middleman. O.S Travel & Tours holds that authorization for ${n}: our Blue Area office receives, checks and submits ${n} visa files and returns your passport once the embassy has decided.`,
        `Using an authorized agent does not change the embassy's decision or its fee — it means your documents go through an officially recognised channel, with a file check before submission and status updates on WhatsApp.`,
      ],
    },
    {
      h2: `Why O.S Travel & Tours Is the Best Travel Agency for ${n} Visa`,
      list: reasons,
    },
    where && {
      h2: `Where ${n} Visa Applications Are Lodged`,
      paragraphs: [`${where}. We prepare the file before your submission date and tell you exactly what to bring.`],
    },
    {
      h2: `Agency or DIY? Applying for a ${n} Visa`,
      compare: {
        head: ["", "Through O.S Travel & Tours", "Applying yourself"],
        rows: [
          ["File check before submission", "Every document reviewed by our visa desk", "You rely on your own reading of the rules"],
          ["Flight & hotel reservations", "Prepared for the application", "You book or arrange them"],
          d.steps ? ["Visa request", "We check the sponsor's documents before the request is made", "You and your sponsor work out the rules"] : arrival ? ["Entry paperwork", "We check your bookings and arrival form before you fly", "You check the entry rules yourself"] : [kind === "evisa" ? "Online application" : "Appointment / submission", kind === "evisa" ? "We fill and submit it on the official portal" : "We book and brief you", kind === "evisa" ? "You fill the portal yourself" : "You find and book slots yourself"],
          ["Status updates", "On WhatsApp until the decision", "You track it yourself"],
          ["Cost", price?.includesVisaFee ? `${priceText}, visa fee included` : `Service charge ${priceText} + official fee`, "Official fee only"],
        ],
      },
    },
    details?.tip && {
      h2: `${n} Visa — Our Expert Tip`,
      paragraphs: [details.tip],
    },
    {
      h2: `What's Included in Our ${n} Visa Service`,
      list: included,
    },
    {
      h2: `${n} Visa Service Price (${PRICE_YEAR})`,
      paragraphs: [`Our ${n} visa service is ${priceText}${price && price.note ? ` — ${price.note.replace(/\.$/, "")}` : ""}. The price is agreed before you pay; see the ${n} visa page for every option.`],
    },
  ].filter(Boolean);

  const faqs = [
    {
      question: `How long does O.S Travel & Tours take to process a ${n} visa?`,
      answer: arrival
        ? `There is no visa decision to wait for when you use ${arrival}. We usually need a day or two to check your documents and arrange the bookings.`
        : processing
        ? `We prepare the file within a few working days of receiving complete documents; the ${n} decision itself usually takes ${processingText(processing)}.`
        : `We prepare the file within a few working days of receiving complete documents; the decision time depends on the ${n} authorities' workload.`,
    },
    {
      question: `What documents do I send you for a ${n} visa?`,
      answer: docs.length
        ? `Start with: ${docs.slice(0, 4).join("; ")}. We send a full checklist tailored to your profile on WhatsApp.`
        : `Send your passport bio-page and CNIC on WhatsApp — we reply with a checklist tailored to your profile.`,
    },
    {
      question: `Which is the best travel agency for ${n} visa in Pakistan?`,
      answer: `O.S Travel & Tours in Blue Area, Islamabad is a DTS-licensed agency${notice ? ` and an authorized ${n} visa drop box agent,` : ""} with ${site.stats[0].value} years of experience with visas for Pakistani citizens, transparent pricing and WhatsApp support.`,
    },
    {
      question: `How much does O.S Travel & Tours charge for a ${n} visa?`,
      answer: `Our ${n} visa price is ${priceText} (${PRICE_YEAR}).${price && price.note ? " " + price.note : ""}`,
    },
    {
      question: `Can a travel agent guarantee my ${n} visa?`,
      answer: `No genuine agent can guarantee a visa — the decision belongs to the embassy. What we do is make sure your ${n} file is complete, consistent and well-evidenced, which removes the most common refusal reasons.`,
    },
    {
      question: `Do I need to visit your office for a ${n} visa?`,
      answer: arrival
        ? `No. Send your passport copy and dates on WhatsApp; we advise you and book the flight and hotel remotely.`
        : kind === "evisa"
        ? `No. The ${n} visa is processed online — just send scanned documents on WhatsApp or email.`
        : `Not necessarily. Many clients share documents on WhatsApp and courier their passport; you are welcome to visit our Blue Area office for a face-to-face review.`,
    },
  ];

  return {
    title: notice ? `Authorized ${n} Visa Agent in Pakistan — Best Travel Agent` : `Best Travel Agent for ${n} Visa in Pakistan`,
    metaDescription: `Best travel agent & agency for ${n} visa in Islamabad, Pakistan. DTS-licensed, ${site.stats[0].value} years' experience, ${n} visa ${priceText}. WhatsApp 0333-5542877.`,
    h1: notice ? `Best & Authorized ${n} Visa Agent in Pakistan` : `Best Travel Agent for ${n} Visa in Pakistan`,
    intro: [
      `Looking for a reliable travel agency for your ${n} visa? O.S Travel & Tours is a government-licensed travel agency in Blue Area, Islamabad, helping Pakistani citizens apply for ${n} visas with complete file preparation, honest advice and fast WhatsApp support.`,
    ],
    sections,
    faqs,
    official: officialLine(entry),
    crossLink: { label: `${n} visa requirements for Pakistani citizens`, path: guidePath(entry.key) },
    related: [{ label: `${n} visa consultant in Islamabad — free profile check`, path: consultantPath(entry.key) }],
  };
}

// Plain-HTML rendering for the prerenderer.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function sectionsToHtml(sections) {
  let h = "";
  for (const s of sections) {
    h += `<h2>${esc(s.h2)}</h2>`;
    (s.paragraphs || []).forEach((p) => (h += `<p>${esc(p)}</p>`));
    if (s.umrah && s.umrahStatic !== false) h += umrahSheetsHtml(s.umrah);
    if (s.table && s.table.length) h += `<table>${s.table.map((r) => `<tr><th>${esc(r.label)}</th><td>${esc(r.value)}</td></tr>`).join("")}</table>`;
    if (s.list) h += `<ul>${s.list.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    if (s.ordered) h += `<ol>${s.ordered.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>`;
    if (s.compare) h += `<table><tr>${s.compare.head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr>${s.compare.rows.map((r) => `<tr>${r.map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</table>`;
    if (s.links) h += `<ul>${s.links.map((l) => `<li><a href="${l.path}">${esc(l.label)}</a>${l.note ? ` — ${esc(l.note)}` : ""}${l.extra ? ` · <a href="${l.extra.path}">${esc(l.extra.label)}</a>` : ""}</li>`).join("")}</ul>`;
  }
  return h;
}

export function contentToHtml(c) {
  let h = c.intro.map((p) => `<p>${esc(p)}</p>`).join("") + sectionsToHtml(c.sections);
  const ur = c.lang === "ur";
  h += `<h2>${ur ? "اکثر پوچھے جانے والے سوالات" : "Frequently Asked Questions"}</h2>`;
  c.faqs.forEach((f) => (h += `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`));
  if (c.official) h += `<p>${ur ? "سرکاری ذریعہ:" : "Official source:"} <a href="${esc(c.official.url)}" rel="noopener nofollow">${esc(c.official.label)}</a></p>`;
  const more = [...(c.crossLink ? [c.crossLink] : []), ...(c.related || [])];
  if (more.length) h += `<h2>${ur ? "متعلقہ صفحات" : "Related Pages"}</h2><ul>${more.map((l) => `<li><a href="${l.path}">${esc(l.label)}</a></li>`).join("")}</ul>`;
  return h;
}
