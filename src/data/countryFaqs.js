// ============================================================================
// Search-style FAQs for every country — phrased the way people search on
// Google ("Malaysia visa fees for Pakistani", "Malaysia visa open or not",
// "USA visa appointment Islamabad"…). Used on the country service pages,
// the "{country} visa for Pakistani" guides and in the prerendered HTML,
// with FAQPage schema, so every country page answers its real search queries.
//
// Policy: O.S Travel & Tours does NOT handle work or study visas, so these
// FAQs never target work/study searches.
// ============================================================================

import { formatPrice, PRICES_UPDATED } from "./pricing.js";
import { countryDetails } from "./fileProcessingDetails.js";
import { visaStatus, STATUS_CHECKED } from "./visaStatus.js";
import { schengenStats, STATS_YEAR } from "./schengenStats.js";
import { processingText } from "./seoText.js";

const YEAR = PRICES_UPDATED.split(" ")[1];
const SHORT = { "United Kingdom (UK)": "UK", "United States (USA)": "USA" };


const fact = (facts, re) => {
  const f = facts.find((x) => re.test(x.label) && x.value);
  return f ? f.value.replace(/^:\s*/, "").replace(/\{\s*(.*?)\s*\}/g, "($1)").trim() : null;
};

// e-visa / embassy / schengen / western-file
function kindOf(country, isFile) {
  if (isFile) return country.region === "Schengen" ? "schengen" : "file";
  const t = (fact(country.facts, /visa type|category/i) || "").toLowerCase();
  if (/eta|e-visa|evisa/.test(t) || country.facts.some((f) => /100% online|online —|online - /i.test(f.value))) return "evisa";
  return "embassy";
}

// `route` (from countryRoutes.routeOf) refines the visa-free / on-arrival answers.
export function countryFaqs(country, { isFile = false, route = null } = {}) {
  const n = SHORT[country.name] || country.name;
  const kind = kindOf(country, isFile);
  const facts = country.facts || [];
  const details = countryDetails[country.slug];
  const detailFact = (re) => (details?.facts ? fact(details.facts, re) : null);

  const p = country.priceEntry;
  const price = p ? `${p.options ? "from " : ""}${formatPrice(p.price, p.currency)}` : null;
  const processing = detailFact(/decision|processing|wait/i) || fact(facts, /processing time/i);
  const stay = detailFact(/^stay/i) || fact(facts, /duration of stay|stay allowed/i);
  const validity = fact(facts, /validity/i) || detailFact(/validity/i);
  const visaType = detailFact(/visa type/i) || fact(facts, /visa type|visa category/i);
  const where = detailFact(/where to apply/i) || detailFact(/^interview/i) || detailFact(/^application$/i) || fact(facts, /submission|^application$/i);
  const govFee = detailFact(/fee/i);
  const isFileService = kind === "schengen" || kind === "file";
  const isSchengen = kind === "schengen" || route === "schengen";
  const online = route === "evisa" || (route == null && kind === "evisa");
  const sponsored = route === "sponsor";
  const noAdvance = route === "voa" || route === "visafree";

  const priceAnswer = price
    ? `The O.S Travel & Tours ${isFileService ? "file processing charge" : "price"} for a ${n} visa is ${price} (${PRICES_UPDATED}).` +
      (p.options ? " Options: " + p.options.map((o) => `${o.label} — ${formatPrice(o.price, p.currency)}`).join("; ") + "." : "") +
      (p.note ? ` ${p.note}` : "") +
      (govFee ? ` Government fee: ${govFee}.` : "")
    : `Contact our visa desk on WhatsApp for the current ${n} visa fee.`;

  const freeAnswer =
    route === "visafree"
      ? `Pakistani passport holders do not need to apply for a ${n} visa in advance — a visitor's permit is given on arrival if you show a valid passport, return ticket, hotel booking and enough funds. Check any pre-registration rules before you fly.`
      : route === "voa"
        ? `There is no visa to apply for online in advance — ${n} issues a visa on arrival to Pakistani travellers who meet the entry conditions (return ticket, hotel booking, funds). Any arrival fee is paid at the airport.`
        : isSchengen
          ? `No. There is no free ${n} visa for Pakistanis. Applicants pay the Schengen visa fee (children under 6 are exempt) plus the visa centre's service charge. Online offers of a "free ${n} visa" or a visa with a job are not genuine — ${n} visit visas are applied through the embassy or its official visa centre.`
          : `No — Pakistani citizens need a paid ${n} visa${online ? ", applied for online through the official channel" : sponsored ? ", requested online by a sponsor in the country" : " issued by the embassy"}. Be careful with "free visa" or "visa with job" adverts: genuine ${n} visit visas are applied through official channels or an agent like O.S Travel & Tours.`;

  const status = visaStatus[country.slug];
  const stats = isSchengen ? schengenStats[country.slug] : null;

  const faqs = [
    {
      question: `${n} visa fees for Pakistani — what is the price in ${YEAR}?`,
      answer: priceAnswer,
    },
    !noAdvance && {
      question: `${n} visit visa price in Pakistan for 1 month`,
      answer: `${stay ? `A ${n} visit visa allows: ${stay}. ` : ""}${price ? `Our price for the ${n} visit visa is ${price} (${PRICES_UPDATED}) — a one-month holiday uses the standard visit visa.` : `Ask us on WhatsApp for the current ${n} visit visa price.`} The embassy decides the exact length of stay printed on the visa.`,
    },
    ...(online
      ? [
          {
            question: `${n} e visa price in Pakistan`,
            answer: `${price ? `The ${n} e-visa through O.S Travel & Tours costs ${price} (${PRICES_UPDATED}).` : `Ask us for the current ${n} e-visa price.`}${p?.note ? ` ${p.note}` : ""} The e-visa is issued electronically — no passport submission at the embassy.`,
          },
          {
            question: `${n} e visa for Pakistani — who can apply?`,
            answer: `Pakistani passport holders travelling for tourism, a family visit or a short business trip, with a passport valid for at least 6 months, funds, a return ticket and accommodation. Any extra condition for ${n} is explained in the overview on this page.${processing ? ` Processing: ${processing}.` : ""}`,
          },
          {
            question: `${n} e visa apply online for Pakistani`,
            answer: `Send scanned copies of your passport, photo, CNIC, bank statement and bookings to O.S Travel & Tours on WhatsApp or email. We check them, fill the official ${n} e-visa application and send you the approved e-visa to print. You don't need to visit our office.`,
          },
        ]
      : [
          {
            question: `Can I apply for a ${n} visa online from Pakistan?`,
            answer: `${where ? `${where}. ` : ""}You can start online with us: share your documents on WhatsApp, we prepare the ${n} file${isFileService ? " and book your appointment" : ""}, and guide you through submission.`,
          },
        ]),
    {
      question: `${n} visa for Pakistani open or not?`,
      answer: status
        ? `${status} (Checked ${STATUS_CHECKED}.)`
        : `${noAdvance ? `Pakistani passport holders do not have to apply for ${n} in advance` : `The normal route for Pakistani passport holders is ${isSchengen ? "a Schengen visa file at the embassy or its visa centre" : online ? "an online application" : "an application through the embassy or its visa centre"}`}${visaType ? ` (${visaType})` : ""}. Embassies can pause or change visas without notice, so we check ${country.officialSite ? country.officialSite.label : "the official source"} on the day you apply. Ask us on WhatsApp before you buy non-refundable tickets.`,
    },
    {
      question: `${n} visa for Pakistani processing time`,
      answer: processing
        ? `${n} visa processing time for Pakistani applicants is usually ${processingText(processing)}. Apply early in peak season — embassies can take longer and may ask for extra documents.`
        : `Processing time depends on the ${n} embassy's workload and your profile. Apply at least 3–4 weeks before travel; we track the application and update you on WhatsApp.`,
    },
    {
      question: `${n} visit visa requirements from Pakistan`,
      answer: `Main requirements: ${(country.requirements || [])
        .slice(0, 8)
        .join("; ")}. Exact documents depend on whether you are employed, self-employed, a student or visiting family.`,
    },
    !noAdvance && {
      question: online || sponsored ? `${n} visa agent in Islamabad` : `${n} visa appointment Pakistan`,
      answer: online || sponsored
        ? `O.S Travel & Tours in Blue Area, Islamabad processes ${n} visas for clients across Pakistan — DTS-licensed with 10+ years of experience. WhatsApp 0333-5542877 to start.`
        : `${where ? where + ". " : ""}O.S Travel & Tours (Blue Area, Islamabad) books your ${n} appointment, prepares the file and briefs you before submission. Applicants from Lahore, Karachi, Peshawar and other cities can also apply through us.`,
    },
    !noAdvance && {
      question: `${n} visit visa ratio from Pakistan ${YEAR}`,
      answer: `${stats ? `In ${STATS_YEAR}, ${n} received ${stats.applications.toLocaleString("en-US")} Schengen visa applications in Pakistan and refused ${stats.refused}% of them, according to European Commission statistics. ` : isSchengen ? "The European Commission publishes Schengen refusal statistics once a year; there is no official live ratio. " : `The ${n} authorities do not publish a regular approval ratio for Pakistani applicants. `}What decides a visa is your own file: steady income, a bank statement that matches it, strong ties to Pakistan (job, business, family), previous travel and a clear trip plan. We review your profile before you apply and tell you honestly where it is weak.`,
    },
    {
      question: isSchengen ? `${n} free visa for Pakistani apply online` : `Is ${n} visa free for Pakistani passport holders?`,
      answer: freeAnswer,
    },
    {
      question: `${n} visit visa ${stay ? "duration — how long can Pakistanis stay?" : "validity for Pakistani citizens"}`,
      answer: [stay && `Stay allowed: ${stay}.`, validity && `Visa validity: ${validity}.`]
        .filter(Boolean)
        .join(" ") || `The length of stay is decided by the ${n} embassy and printed on your visa. Tell us your travel plan and we'll apply for the right duration.`,
    },
    {
      question: `${n} business visa requirements for Pakistani citizens`,
      answer: `For a ${n} business visit we usually need an invitation letter from the ${n} company, your company letterhead / cover letter, NTN or business registration, 6-month bank statement and confirmed reservations.`,
    },
  ].filter(Boolean);

  // Country-specific extras for high-volume searches.
  if (country.slug === "united-states-usa-visa") {
    faqs.splice(2, 0,
      { question: "US visa appointment Pakistan wait time", answer: "Interview wait times at the U.S. Embassy Islamabad and Consulate Karachi change every month. Check the U.S. State Department visa appointment wait-time tool; we monitor slots and book the earliest available date for you." },
      { question: "U.S. B1/B2 visa fee in Pakistan", answer: "The U.S. B1/B2 visa application (MRV) fee is US$185, paid before booking the interview. It is non-refundable. Our file processing charge is separate." },
      { question: "U.S. visa application online Pakistan — how to apply?", answer: "Fill the DS-160 online form, pay the MRV fee, book your interview and attend at the U.S. Embassy Islamabad or Consulate Karachi. We prepare the DS-160 and brief you for the interview." },
    );
  }
  if (country.slug === "nepal") {
    faqs.splice(1, 0,
      { question: "Is the Nepal visa free for Pakistani passport holders?", answer: "Yes, once a year. The Embassy of Nepal in Islamabad says Pakistani passport holders get one free 30-day tourist visa in each calendar year, and it is available on arrival. Later visits in the same year are paid." },
    );
    return faqs.filter((f, i) => i === 1 || !/^Is Nepal visa free/.test(f.question));
  }
  if (country.slug === "malaysia-visa") {
    faqs.splice(1, 0,
      { question: "Malaysia visit visa for 6 months — is it possible?", answer: "An e-Visa is valid for 6 months and a sticker visa is usually valid for up to 6 months, but each visit is limited to 30 days. Longer stays need a different visa category." },
    );
  }
  if (country.slug === "egypt-visa") {
    // Pakistanis cannot rely on the e-Visa portal, so the generic answers are replaced.
    const own = {
      "Can I apply for a Egypt visa online from Pakistan?": { question: "Can Pakistanis get an Egypt e-visa online?", answer: "Ordinary Pakistani passports are not reported as eligible for Egypt's e-Visa portal, so the normal route is a sticker visa through the Embassy of Egypt in Islamabad. You can still start online with us: send your documents on WhatsApp and we prepare the file." },
      "Egypt visa for Pakistani open or not?": { question: "Egypt visa for Pakistani open or not?", answer: "The normal route is a single-entry tourist visa through the Embassy of Egypt in Islamabad. Embassies can pause or change visas without notice, so ask us on WhatsApp for the current position before you buy non-refundable tickets." },
    };
    const out = faqs.map((f) => own[f.question] || { question: f.question, answer: f.answer.replace(/\b([Aa]) Egypt\b/g, "$1n Egypt").replace("the Egypt company", "the Egyptian company").replace("The Egypt authorities", "The Egyptian authorities").replace("allows: Up to", "allows a stay of up to") });
    out.splice(2, 0,
      { question: "Can Pakistanis get an Egypt visa on arrival?", answer: "Only in some cases. Egypt's tourism authority says travellers with a valid and already used visa for the US, UK, Schengen Area, Japan, Canada, Australia or New Zealand can get a tourist visa on arrival. Without one of these, apply at the embassy in Islamabad before you travel." },
      { question: "How much bank balance is required for an Egypt visa from Pakistan?", answer: "Plan for a closing balance of about Rs 1 million, with a bank statement and account maintenance letter. The balance should match your income, and any large recent deposit should be explained." },
    );
    out.push(
      { question: "Can I get an Egypt tourist visa without travel history?", answer: "You can apply without travel history, but the embassy will look more closely at the rest of your file. Add stronger proof of your job, business or family in Pakistan, a steady bank statement and a clear day-by-day plan. The embassy makes the final decision." },
      { question: "How do families apply for an Egypt family visit visa from Pakistan?", answer: "Each traveller, including children, normally needs their own application, passport and photographs. Add the Family Registration Certificate (FRC), B-form for children, and the bank statement of the person paying for the trip. If you are visiting relatives in Egypt, include their invitation." },
    );
    out.push(
      { question: "Which is the best travel agent or consultant for an Egypt visa in Islamabad?", answer: "Choose an agency with a government DTS licence, a real office, a written price and no \"guaranteed visa\" promises. O.S Travel & Tours meets all four and is IATA-approved: DTS licence ID-1878, an office in Blue Area, Islamabad, and one clear price for the Egypt visa. You can check the licence on the DTS website and read our Google reviews before you decide." },
      { question: "Do you offer Egypt visa file preparation and processing?", answer: "Yes. Our Egypt visa consultants review your documents and bank statement, prepare the request letter, day-by-day plan, hotel bookings and flight reservation, and guide the file through embassy processing. Clients outside Islamabad can start on WhatsApp." },
    );
    out.push({ question: "Why choose O.S Travel & Tours for your Egypt visa?", answer: `O.S Travel & Tours is a trusted, government-licensed (DTS ID-1878) and IATA-approved travel agency in Blue Area, Islamabad, with 10+ years of experience. We have processed multiple Egypt visa cases for Pakistani travellers, including couples, and clients mention our Egypt visa service in their Google reviews. Our team checks your bank statement and documents before submission, prepares your request letter, hotel bookings and day-by-day plan, and keeps you updated until the embassy decides. The price is clear from the start: ${price} for the Egypt sticker visa, with the embassy fee and our service charges included. The final decision always rests with the embassy, but we make sure your file is complete and well prepared.` });
    return out;
  }
  return faqs;
}
