// ============================================================================
// "{Country} visa consultant in Islamabad" pages — /{key}-visa-consultant-in-islamabad/
//
// Search intent: a person in Islamabad / Rawalpindi who wants to TALK to
// someone about their {country} visa before applying. The sister pages answer
// other intents and this page deliberately does not repeat their content:
//   /visa/{slug}/ (or file-processing) → service + fee
//   /{key}-visa-for-pakistani/         → requirements & documents checklist
// So: no documents list, no price table, no "why choose us" — instead the
// consultation itself: what we review, which visa fits the trip, profile
// checks, refusal prevention, a dated timeline, the office and how to vet any
// consultant. Shared by the React page and scripts/prerender.js.
// ============================================================================

import { site } from "./site.js";
import { formatPrice, PRICE_YEAR } from "./pricing.js";
import { dropboxNotices } from "./dropboxNotices.js";
import { countryDirectory, guidePath, consultantPath } from "./countryDirectory.js";
import { serviceIncluded } from "./landingContent.js";
import { postsForCountry } from "./blogLinks.js";
import { isAsianVisa, isStrictVisa, asianRefusals, strictRefusals, REJECTION_PATH } from "./rejectionGuide.js";
import { routeOf, ROUTE_LABEL } from "./countryRoutes.js";
import { REGION_BY_KEY, processingDays } from "./toolData.js";
import { fixArticles, fitTitle, processingText, lowerFirst } from "./seoText.js";
import { consultantNotes, schengenNotes } from "./consultantNotes.js";

const fact = (entry, re) => {
  const f = entry.data.facts.find((x) => re.test(x.label) && x.value);
  return f ? f.value.replace(/\{\s*(.*?)\s*\}/g, "($1)").replace(/^:\s*/, "").replace(/\s+/g, " ").trim() : null;
};

const UK_IRELAND = new Set(["uk", "ireland", "cyprus", "russia", "serbia", "albania", "bosnia-and-herzegovina", "montenegro", "north-macedonia", "belarus"]);
function regionOf(entry) {
  if (REGION_BY_KEY[entry.key]) return REGION_BY_KEY[entry.key];
  return "Europe";
}
const REGION_HUB = {
  "Asia": { path: "/asia-visa-from-pakistan/", label: "Asia visa guide for Pakistanis" },
  "Central Asia & Caucasus": { path: "/central-asia-visa-from-pakistan/", label: "Central Asia visa guide for Pakistanis" },
  "Middle East & Gulf": { path: "/gulf-visit-visa-from-pakistan/", label: "Gulf & Middle East visit visa guide" },
  "Africa": { path: "/africa-visa-from-pakistan/", label: "Africa visa guide for Pakistanis" },
  "Americas & Oceania": { path: "/usa-canada-australia-visa-from-pakistan/", label: "USA, Canada & Australia visa guide" },
};
function hubFor(entry) {
  if (entry.category === "schengen") return { path: "/schengen-visa-file-processing/", label: "Schengen visa file processing" };
  if (UK_IRELAND.has(entry.key)) return { path: "/uk-ireland-and-non-schengen-europe-visa/", label: "UK, Ireland & non-Schengen Europe visa guide" };
  return REGION_HUB[regionOf(entry)] || null;
}

// Digital arrival cards Pakistani visitors must also complete (verified
// official schemes only). Consultants get asked about these constantly.
const ARRIVAL_CARD = {
  malaysia: "Malaysia Digital Arrival Card (MDAC)",
  thailand: "Thailand Digital Arrival Card (TDAC)",
  singapore: "SG Arrival Card",
  indonesia: "All Indonesia arrival declaration",
  maldives: "IMUGA traveller declaration",
  philippines: "Philippines eTravel form",
  cambodia: "Cambodia e-Arrival form",
};

// Popular multi-country trips our consultants plan together.
const COMBOS = {
  malaysia: ["singapore", "thailand", "indonesia"],
  singapore: ["malaysia", "indonesia", "thailand"],
  thailand: ["malaysia", "vietnam", "cambodia"],
  brunei: ["malaysia", "singapore"],
  turkmenistan: ["uzbekistan", "kazakhstan"],
  kuwait: ["bahrain", "qatar", "saudi-arabia"],
  "bosnia-and-herzegovina": ["croatia", "montenegro", "serbia"],
  montenegro: ["bosnia-and-herzegovina", "albania", "croatia"],
  "north-macedonia": ["albania", "serbia", "bulgaria"],
  belarus: ["russia", "poland"],
  indonesia: ["malaysia", "singapore"],
  vietnam: ["cambodia", "thailand"],
  cambodia: ["vietnam", "thailand"],
  "sri-lanka": ["maldives"],
  maldives: ["sri-lanka"],
  japan: ["south-korea", "china"],
  "south-korea": ["japan"],
  china: ["hong-kong", "japan"],
  "hong-kong": ["china"],
  nepal: ["bhutan"],
  bhutan: ["nepal"],
  philippines: ["vietnam"],
  bangladesh: ["nepal"],
  azerbaijan: ["georgia", "uzbekistan"],
  georgia: ["azerbaijan"],
  uzbekistan: ["kyrgyzstan", "kazakhstan", "tajikistan"],
  kyrgyzstan: ["uzbekistan", "kazakhstan"],
  kazakhstan: ["uzbekistan", "kyrgyzstan"],
  tajikistan: ["uzbekistan"],
  turkey: ["azerbaijan", "georgia"],
  uk: ["ireland"], ireland: ["uk"], cyprus: ["greece"],
  usa: ["canada", "mexico"], canada: ["usa"], mexico: ["usa"], brazil: ["mexico"],
  australia: ["new-zealand"], "new-zealand": ["australia"],
  // Schengen neighbours — trips that raise the "main destination" question
  austria: ["germany", "czech-republic", "hungary", "switzerland", "slovakia"],
  belgium: ["netherlands", "france", "germany", "luxembourg"],
  bulgaria: ["romania", "greece"],
  croatia: ["slovenia", "hungary", "italy"],
  "czech-republic": ["germany", "austria", "poland", "slovakia"],
  denmark: ["germany", "sweden", "norway"],
  estonia: ["latvia", "finland", "lithuania"],
  finland: ["sweden", "estonia", "norway"],
  france: ["belgium", "switzerland", "italy", "spain", "germany"],
  germany: ["netherlands", "france", "austria", "switzerland", "czech-republic"],
  greece: ["italy", "bulgaria", "cyprus"],
  hungary: ["austria", "slovakia", "croatia", "romania"],
  iceland: ["norway", "denmark"],
  italy: ["france", "switzerland", "austria", "greece", "malta"],
  latvia: ["estonia", "lithuania"],
  liechtenstein: ["switzerland", "austria"],
  lithuania: ["latvia", "poland", "estonia"],
  luxembourg: ["belgium", "france", "germany"],
  malta: ["italy"],
  netherlands: ["belgium", "germany", "france"],
  norway: ["sweden", "finland", "denmark"],
  poland: ["germany", "czech-republic", "lithuania", "slovakia"],
  portugal: ["spain", "france"],
  romania: ["hungary", "bulgaria"],
  slovakia: ["austria", "czech-republic", "hungary", "poland"],
  slovenia: ["italy", "austria", "croatia"],
  spain: ["portugal", "france", "italy"],
  sweden: ["norway", "finland", "denmark"],
  switzerland: ["france", "germany", "italy", "austria"],
};

const byKey = Object.fromEntries(countryDirectory.map((e) => [e.key, e]));

function kindOf(entry) {
  const r = routeOf(entry);
  if (r === "evisa" || r === "sponsor") return "online";
  if (r === "voa" || r === "visafree") return "arrival";
  if (r === "schengen") return "schengen";
  return "embassy";
}

// "Visit visa consultant" for embassy / Schengen countries (how people search
// for UK, USA, Schengen); "visa consultant" for e-visa / arrival countries.
function label(entry) {
  return kindOf(entry) === "embassy" || kindOf(entry) === "schengen" ? "Visit Visa Consultant" : "Visa Consultant";
}

// Exact phrasings people search for, where they differ from the template.
const TITLE_OVERRIDES = {
  malaysia: "Malaysia Visa Consultants in Islamabad",
};

export function consultantTitle(entry) {
  const n = entry.name;
  const l = label(entry);
  if (TITLE_OVERRIDES[entry.key]) return TITLE_OVERRIDES[entry.key];
  return fitTitle([
    `${n} ${l} in Islamabad`,
    `${n} Visa Consultant in Islamabad`,
    `${n} Visa Consultant Islamabad`,
  ]);
}

function scope(entry, kind, where) {
  const n = entry.name;
  const card = ARRIVAL_CARD[entry.key];
  const base = {
    online: [
      `Confirm you are eligible for the ${n} online visa on a Pakistani passport and that your passport has enough validity and blank pages.`,
      `Check your ${entry.data.minimalDocs ? "passport scan" : "photo and scans"} against the ${n} portal's specifications — the most common reason online applications bounce back.`,
      `Review every field before submission so the name, passport number and dates match your passport exactly.`,
      `Plan the itinerary, hotel and return flight that the application and airport immigration will look at.`,
      card ? `Remind you to complete the ${card} before departure — it is separate from the visa.` : `Brief you on what immigration may ask for on arrival in ${n}.`,
    ],
    arrival: [
      `Explain how entry to ${n} works for Pakistanis (${ROUTE_LABEL[routeOf(entry)].toLowerCase()}) and what can still go wrong at check-in.`,
      `Check passport validity, onward/return ticket and accommodation proof — airlines refuse boarding without them.`,
      `Advise how much money to carry and in what form, so you can show funds if asked.`,
      `Plan the trip with any connecting country, including whether you need a transit visa on the way.`,
    ],
    schengen: [
      `Assess your profile — travel history, employment or business, family ties — before you spend money on a ${n} appointment.`,
      `Read your bank statement the way a ${n} visa officer will: balance, regular income, and any large unexplained deposits.`,
      `Make sure the itinerary, hotel bookings, insurance dates and cover letter tell the same story.`,
      `Decide whether ${n} is the right country to apply to, based on where you will spend the most nights (the Schengen main-destination rule).`,
      `Prepare you for the biometrics visit and the questions you may be asked at the visa centre.`,
    ],
    embassy: [
      `Assess your profile — travel history, income, ties to Pakistan — and tell you honestly whether to apply for ${n} now or strengthen your file first.`,
      `Go through your financial documents and tax record as the ${n} visa officer will.`,
      `Help you choose the correct ${n} visa category for your trip and write a clear cover letter.`,
      where ? `Explain the submission route — ${where.replace(/\.$/, "")} — and what to carry on the day.` : `Explain how and where your ${n} application is submitted and what to carry on the day.`,
      `Prepare you for any interview or follow-up request from the ${n} embassy.`,
    ],
  };
  return base[kind];
}

function purposes(entry, kind) {
  const n = entry.name;
  const stay = fact(entry, /duration of stay|stay allowed/i);
  const rows = [
    { label: "Holiday / tourism", value: `${n} tourist or visit visa${stay ? ` — stay: ${lowerFirst(stay)}` : ""}. Hotel bookings and a return ticket carry the file.` },
    { label: "Visiting family or friends", value: `Visit visa supported by an invitation letter and your host's ID / residence proof in ${n}.` },
    { label: "Business meetings / exhibitions", value: `Business visit visa with an invitation from the ${n} company or event organiser${n === "Uzbekistan" ? " (or arranged by us)" : ""} and a cover letter from your employer or chamber.` },
  ];
  if (entry.data.minimalDocs) rows[0].value = `${n} tourist e-visa${stay ? ` — stay: ${lowerFirst(stay)}` : ""}. Only your passport is needed.`;
  if (kind === "arrival") rows[0].value = `No visa in advance — show the return ticket, hotel booking and funds on arrival${stay ? ` (stay ${lowerFirst(stay)})` : ""}.`;
  return rows;
}

function profiles(entry, kind) {
  const n = entry.name;
  const light = kind === "online" || kind === "arrival";
  if (entry.data.minimalDocs) return [{ label: "All applicants", value: "Passport only. No bank statement, job letter or bookings are needed for the e-visa." }];
  return [
    { label: "Salaried employee", value: light ? "Passport, CNIC and a short bank statement are usually enough; we check the statement covers the trip." : `Employment letter, leave approval, 3–6 salary slips and a statement where the salary credits are visible — the core of a ${n} file.` },
    { label: "Business owner", value: light ? "Business card or NTN is helpful but rarely required; funds and booking proof matter more." : "NTN, tax returns, business bank statement and registration documents — consistency between them is what we check." },
    { label: "Retired / housewife / dependant", value: light ? "Sponsor's bank statement and relationship proof if someone else is paying." : "Sponsorship letter, sponsor's financials and proof of relationship; we make sure the sponsor's income supports the trip." },
    { label: "Student on holiday", value: `Enrolment letter and the parent's sponsorship for a ${n} holiday trip — not a study visa (we do not process study visas).` },
  ];
}

function refusals(entry, kind) {
  const n = entry.name;
  const base = baseRefusals(entry, kind);
  if (kind === "arrival" || entry.data.minimalDocs) return base;
  // Our visa desk's experience first, then the technical mistakes.
  if (isStrictVisa(entry)) return [...strictRefusals(n), ...base.slice(2)];
  if (isAsianVisa(entry)) return [...asianRefusals(n), ...base.slice(0, 2)];
  return base;
}

function baseRefusals(entry, kind) {
  const n = entry.name;
  return {
    online: [
      entry.data.minimalDocs ? "Blurred or cropped passport scan" : "Blurred passport scan or a photo with the wrong background or size",
      "Passport with less than 6 months' validity on the travel date",
      "Name entered differently from the passport (missing middle name, swapped surname)",
      `Previous overstay or refusal for ${n} not declared on the form`,
    ],
    arrival: [
      "No confirmed return or onward ticket at airline check-in",
      "Hotel booking that cannot be verified, or no address for the stay",
      "Too little money on hand for the length of the trip",
      "Passport close to expiry or damaged",
    ],
    schengen: [
      "Weak ties to Pakistan — no clear reason to return after the trip",
      "Bank statement with sudden large deposits shortly before applying",
      "Itinerary that does not match the hotel bookings or the country applied to",
      "Travel insurance below €30,000 cover or not valid for every travel day",
    ],
    embassy: [
      "Income that does not support the cost of the trip",
      "Documents that contradict each other (salary slips vs bank credits, dates, job title)",
      `Wrong ${n} visa category for the purpose of travel`,
      "Missing explanation of an earlier refusal from any country",
    ],
  }[kind];
}

function timeline(entry, kind, processing) {
  const n = entry.name;
  const days = processingDays(processing);
  const lead = days ? days + (kind === "online" ? 4 : 8) : null;
  if (kind === "arrival") {
    return {
      ordered: [
        "Day 1 — consultation on WhatsApp or at our office: entry rules and what to carry.",
        "Day 1–2 — we book the return flight and hotel that check-in and immigration will ask for.",
        `Before departure — final check of passport, tickets, bookings and cash for ${n}.`,
      ],
      note: `Because no visa is issued in advance, you can travel as soon as the bookings are confirmed.`,
    };
  }
  return {
    ordered: [
      "Day 1 — free first assessment on WhatsApp or at our Blue Area office.",
      kind === "online" ? "Day 1–2 — you send scans; we check them and prepare the application." : "Days 2–5 — you collect documents; we audit them, write the cover letter and prepare the file.",
      kind === "online" ? `Day 2–3 — application submitted on the official ${n} portal.` : kind === "schengen" ? `Appointment — biometrics at the ${n} visa application centre.` : `Submission — the file is lodged with the ${n} embassy or visa centre.`,
      processing ? (n === "Uzbekistan" ? "Decision — 14 working days in total, including the telex." : `Decision — usually ${processingText(processing)} after submission.`) : `Decision — depends on the ${n} authorities' workload; we track it for you.`,
    ],
    note: lead
      ? `Start at least ${lead} working days (about ${Math.ceil(lead / 5)} weeks) before you fly — longer in peak season.`
      : `Start at least 4–6 weeks before you fly; embassy timelines change in peak season.`,
  };
}

// Country-specific notes (consultantNotes.js). Schengen / UK / US pages skip
// this: their capital, cities and currency already appear on the guide page.
function notesSection(entry) {
  const n = entry.name;
  const note = consultantNotes[entry.key];
  if (note) {
    return {
      h2: `${n} Trip Notes From Our Consultant`,
      table: [
        { label: "Main arrival airport", value: note.airport },
        { label: "Currency", value: note.currency },
      ],
      paragraphs: [`Consultant's note: ${note.tip}`],
    };
  }
  if (entry.category === "schengen") {
    const near = (COMBOS[entry.key] || []).map((k) => byKey[k]?.name).filter(Boolean);
    const where = fact(entry, /submission/i);
    const nearText = near.length > 1 ? `${near.slice(0, -1).join(", ")} or ${near[near.length - 1]}` : near[0];
    return {
      h2: `Is ${n} Your Main Schengen Destination?`,
      paragraphs: [
        `A Schengen visa must be requested from the country where you spend the most nights — or, if the nights are equal, the one you enter first. ${nearText ? `Many ${n} trips also include ${nearText}, so our consultant counts the nights in your plan before choosing ${n}.` : `Our consultant counts the nights in your plan before choosing ${n}.`} Applying to the wrong country is one of the quickest ways to a refusal.`,
        where ? `Where the file goes: ${where.replace(/\.$/, "")}.` : `We confirm the current ${n} submission channel in Pakistan before booking your appointment.`,
        schengenNotes[entry.key] && `Consultant's note: ${schengenNotes[entry.key]}`,
      ].filter(Boolean),
    };
  }
  return null;
}

export const consultantContent = (entry) => fixArticles(entry, buildConsultantContent(entry));

function buildConsultantContent(entry) {
  const n = entry.name;
  const kind = kindOf(entry);
  const d = entry.data;
  const notice = dropboxNotices[d.slug];
  const processing = fact(entry, /processing time/i);
  const where = fact(entry, /submission|^application$|application centre/i);
  const price = d.priceEntry;
  const priceText = price ? `${price.options && !price.singlePrice ? "from " : ""}${formatPrice(price.price, price.currency)}` : "on request";
  const region = regionOf(entry);
  const hub = hubFor(entry);
  const card = ARRIVAL_CARD[entry.key];
  const t = timeline(entry, kind, processing);
  const l = label(entry).toLowerCase();

  const routeLine = {
    online: `${n} visas for Pakistanis are issued online (${ROUTE_LABEL[routeOf(entry)]}), so most of our consulting is about getting the details and documents right the first time.`,
    arrival: `Pakistanis do not apply for a ${n} visa in advance, but airline check-in and immigration still decide whether you board and enter — so the consultation is about what you carry.`,
    schengen: `${n} is a Schengen country: your file is judged on finances, ties to Pakistan and a believable itinerary — exactly what a consultant reviews before your appointment.`,
    embassy: `${n} visas are decided on paper by the embassy or visa centre, so how your file is built matters more than anything else.`,
  }[kind];

  const intro = [
    `Looking for a ${n} ${l} in Islamabad? The visa desk at O.S Travel & Tours (OS Travels) in Blue Area (G-6/2) advises Pakistani travellers on ${n} visits — from the first profile check to the day you submit. ${routeLine}`,
    entry.key === "thailand" && "O.S Travel & Tours is an official, authorized Thailand visa drop box, approved by the Royal Thai Embassy in Islamabad. The embassy's letter is on our Thailand visa page.",
    entry.key === "singapore" && "We work in partnership with an ICA-approved travel agent in Singapore. ICA is Singapore's Immigration & Checkpoints Authority, the office that decides every visa. Our partner provides the LOI (letter of introduction) for your tourist visa and submits your application to ICA.",
    notice
      ? `We are also an authorized ${n} visa drop box agent, so after the consultation your file can be lodged through our office.`
      : `We are licensed by the Department of Tourist Services (DTS), Government of Pakistan, and have advised Pakistani travellers for ${site.stats[0].value} years.`,
  ].filter(Boolean);

  const sections = [
    { h2: `What Our ${n} Visa Consultant Reviews`, list: scope(entry, kind, where) },
    {
      h2: `Which ${n} Visa Fits Your Trip?`,
      paragraphs: [`Tell the consultant why you are travelling — the purpose decides the visa category and the supporting documents. We handle visit, tourist, family and business-visit travel only.`],
      table: purposes(entry, kind),
    },
    entry.key === "thailand" && {
      h2: "Applied Online Yourself? We Submit Your Embassy Fee",
      paragraphs: ["The Thai e-Visa fee is paid in person at the embassy in Islamabad. If you live in another city, we can submit your fee and fee slip for you. The total is Rs 16,000: the embassy fee of Rs 13,000 and our service charges of Rs 3,000."],
    },
    entry.key === "singapore" && {
      h2: "Our ICA-Approved Agent Partnership in Singapore",
      list: [
        "Your tourist visa application goes to ICA through our partner agent in Singapore.",
        "The LOI is provided by the partner agent, so you do not need a friend or relative in Singapore.",
        "Rs 18,000 covers the LOI, the visa fee and our service charges.",
        "The result usually comes in 3–5 working days. ICA makes the final decision, and it can take longer.",
      ],
    },
    kind !== "schengen" && {
      h2: `Profile Check — What We Look at First`,
      table: profiles(entry, kind),
    },
    {
      h2: kind === "arrival" ? `Why Travellers Get Turned Back for ${n} — and How We Prevent It` : `Common ${n} Visa Refusal Reasons We Help You Avoid`,
      list: refusals(entry, kind),
      paragraphs: kind === "arrival" ? [] : [`Already refused? Bring the refusal letter — we explain the reason and whether to reapply now or after fixing the file.`],
      links: kind === "arrival" ? undefined : [{ label: "Why visas get rejected for Pakistanis — full guide", path: REJECTION_PATH }],
    },
    {
      h2: `${n} Visa Timeline — From Consultation to Decision`,
      ordered: t.ordered,
      paragraphs: [t.note],
    },
    notesSection(entry),
    card && {
      h2: `${n} Arrival Card — Don't Forget It`,
      paragraphs: [`Besides the visa, ${n} asks visitors to fill in the ${card} online shortly before arrival. It is free on the official government site — we send you the link with your visa and remind you before the flight.`],
    },
    {
      h2: `What's Included When We Process Your ${n} Visa`,
      paragraphs: [`After the consultation you can hand the whole file to us. The ${n} service is ${priceText}${price?.includesVisaFee ? ", visa fee included" : ""}, agreed in writing before you pay.`],
      list: serviceIncluded(entry),
    },
    {
      h2: `Meet a ${n} Visa Consultant in Islamabad`,
      table: [
        { label: "Office", value: site.address },
        { label: "Hours", value: "Monday to Saturday, 9:00 am – 6:00 pm" },
        { label: "WhatsApp", value: site.phones[1] },
        { label: "Phone", value: site.phones[0] },
      ],
      paragraphs: [
        `Clients from F-6, F-7, F-10, G-9, G-11, I-8, E-11, DHA, Bahria Town and Rawalpindi usually visit in person. From Lahore, Karachi, Peshawar or abroad, the same consultation runs on WhatsApp or a video call.`,
      ],
    },
    {
      h2: `How to Choose a Genuine ${n} Visa Consultant`,
      list: [
        `Check the agency's DTS licence on the government website before handing over your passport (ours is DTS licence ${site.dtsNumber}).`,
        price?.includesVisaFee
          ? `Ask for the full ${n} price in writing and what it includes (ours is ${priceText}, visa fee included).`
          : entry.key === "azerbaijan" ? `Ask for one written price and check what it covers (ours is ${priceText}, with the government visa fee included).`
          : entry.key === "uzbekistan" ? `Ask for one written price and check what it covers (our prices include the embassy fee, telex and service charges: tourist Rs 37,000, business from Rs 80,000).`
          : `Ask for the ${n} service charge in writing, separate from the official ${kind === "online" ? "visa" : "embassy"} fee (ours is ${priceText}).`,
        "Walk away from anyone who promises a guaranteed visa — only the embassy decides.",
        "Never accept fake bank statements, invitations or bookings — they lead to refusals and bans.",
        notice ? `For ${n}, confirm the agent is on the embassy's authorized drop box list.` : "Prefer a consultant with a physical office you can visit.",
      ],
    },
  ].filter(Boolean);

  const combo = (COMBOS[entry.key] || []).map((k) => byKey[k]).filter(Boolean);
  const regional = countryDirectory
    .filter((e) => e.key !== entry.key && !combo.includes(e) && regionOf(e) === region && (entry.category === "schengen") === (e.category === "schengen"))
    .slice(0, 8 - combo.length);
  const others = [...combo, ...regional];
  if (others.length) {
    sections.push({
      h2: combo.length ? `Combine ${n} With Nearby ${entry.category === "schengen" ? "Schengen " : ""}Countries` : `More ${region === "Europe" && entry.category === "schengen" ? "Schengen" : region} Visa Consultants`,
      links: others.map((e) => ({ label: `${e.name} ${label(e).toLowerCase()} in Islamabad`, path: consultantPath(e.key) })),
    });
  }

  const posts = postsForCountry(entry.key);
  if (posts.length) sections.push({ h2: `${n} Visa Guides From Our Consultants`, links: posts });

  sections.push({
    h2: `Plan Your ${n} Visa`,
    links: [
      { label: `${n} visa fee & service`, path: entry.servicePath, note: priceText },
      { label: `${n} visa requirements for Pakistani citizens`, path: guidePath(entry.key) },
      hub,
      { label: "Visa document checklist tool", path: "/tools/visa-document-checklist/" },
      { label: "Visa apply-by date planner", path: "/tools/visa-apply-by-date-planner/" },
      entry.category === "schengen" && { label: "Schengen 90/180-day calculator", path: "/tools/schengen-90-180-calculator/" },
      kind !== "arrival" && { label: "Visa refusal & reapplication help", path: "/visa-refusal-reapplication/" },
      (kind === "embassy" || kind === "schengen") && { label: "Embassy appointment booking", path: "/embassy-appointment-booking/" },
    ].filter(Boolean),
  });

  const faqs = [
    {
      question: `Is a ${n} visa consultation free?`,
      answer: `Yes — the first assessment on WhatsApp or at our office costs nothing. You pay the ${n} ${price?.includesVisaFee ? "visa price, visa fee included" : "service charge"} (${priceText}, ${PRICE_YEAR}) only if you decide to go ahead.`,
    },
    {
      question: `Which is the best travel agency for a ${n} visa in Pakistan?`,
      answer: `Choose a DTS-licensed agency with a real office, a written price and no "guaranteed visa" promises. O.S Travel & Tours in Blue Area, Islamabad${notice ? ` is an authorized ${n} visa drop box agent and` : n === "Singapore" ? " works in partnership with an ICA-approved travel agent in Singapore and" : ""} has advised Pakistani travellers for ${site.stats[0].value} years; the ${n} service is ${priceText}.`,
    },
    {
      question: `Where can I meet a ${n} visa consultant in Islamabad?`,
      answer: `At O.S Travel & Tours, ${site.address}. We are open Monday to Saturday, 9 am to 6 pm — message ${site.phones[1]} on WhatsApp to book a time.`,
    },
    {
      question: `Can I apply for a ${n} visa myself, without a consultant?`,
      answer: kind === "arrival"
        ? `There is nothing to apply for in advance — but a short consultation helps you carry the right bookings and funds so check-in and immigration go smoothly.`
        : n === "Singapore" ? "Not without help from Singapore. You need an LOI (letter of introduction) from a local contact there, or an ICA-approved agent who files for you. Our partner agent does both for tourist visas. If you have your own LOI, we can file through the Karachi Consulate." 
        : n === "Uzbekistan" ? "Not fully. A tourist needs a telex (invitation letter) from a tourist company in Uzbekistan, and a tour operator or travel agency has to apply for it. Once the telex reaches the embassy in Islamabad, the visa file can be submitted. We arrange both."
        : `Yes. ${d.officialSite ? `The official channel is ${d.officialSite.label}. ` : ""}A consultant is useful when you want your profile assessed, the file checked for mistakes, or help after a refusal.`,
    },
    kind !== "arrival" && {
      question: `Why do ${n} visas get rejected for Pakistanis?`,
      answer: `${refusals(entry, kind).slice(0, 3).join(". ")}. We check each of these before your ${n} file is submitted.`,
    },
    kind !== "arrival" && {
      question: `My ${n} visa was refused — can a consultant help?`,
      answer: n === "Singapore" ? "Often, yes. ICA does not give the reason for a refusal, so we go through your bank statement, job or business papers and travel plan, find the weak points, and tell you honestly whether to apply again now or later." : `Often, yes. We read the refusal reason, check what was missing or inconsistent, and tell you honestly whether reapplying now makes sense or what to fix first.`,
    },
    {
      question: `Do you give ${n} visa consultation on WhatsApp or video call?`,
      answer: `Yes. Clients outside Islamabad and Rawalpindi share documents on WhatsApp and talk to the consultant by phone or video; passports, where needed, are sent by courier.`,
    },
    combo.length > 0 && entry.category === "schengen" && {
      question: `Should I apply to ${n} or ${combo[0].name} for my Schengen visa?`,
      answer: `Apply to the country where you will spend the most nights; if the nights are equal, apply to the one you enter first. One Schengen visa then covers both ${n} and ${combo[0].name}. Send us your plan and we will confirm which embassy to apply to.`,
    },
    combo.length > 0 && entry.category !== "schengen" && {
      question: `Can one consultant handle my ${n} and ${combo[0].name} visas together?`,
      answer: `Yes. We plan the route, apply for both visas in the right order and match the dates so the bookings in each application agree with each other.`,
    },
  ].filter(Boolean);

  return {
    title: consultantTitle(entry),
    metaDescription: n === "Singapore" ? "Singapore visa consultant in Islamabad, in partnership with an ICA-approved agent in Singapore. LOI provided, free profile check. WhatsApp O.S Travel & Tours." : `${n} ${l} in Islamabad: free profile check, file review & refusal help at our Blue Area office or on WhatsApp. DTS-licensed O.S Travel & Tours.`,
    h1: n === "Singapore" ? "Singapore Visa Consultant in Islamabad, Partnered with an ICA-Approved Agent" : TITLE_OVERRIDES[entry.key] || `${n} ${label(entry)} in Islamabad`,
    intro,
    sections,
    faqs,
    official: d.officialSite ? { label: d.officialSite.label, url: d.officialSite.url } : null,
    crossLink: { label: `${n} visa requirements for Pakistani citizens`, path: guidePath(entry.key) },
  };
}
