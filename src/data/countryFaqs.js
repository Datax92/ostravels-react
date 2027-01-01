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

import { formatPrice, PRICE_YEAR } from "./pricing.js";
import { countryDetails } from "./fileProcessingDetails.js";
import { visaStatus, STATUS_CHECKED } from "./visaStatus.js";
import { schengenStats, STATS_YEAR } from "./schengenStats.js";
import { processingText } from "./seoText.js";

const YEAR = PRICE_YEAR;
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
  const price = p ? `${p.options && !p.singlePrice ? "from " : ""}${formatPrice(p.price, p.currency)}` : null;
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
    ? `The O.S Travel & Tours ${isFileService ? "file processing charge" : "price"} for a ${n} visa is ${price} (${PRICE_YEAR}).` +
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
      answer: `${stay ? `A ${n} visit visa allows: ${stay}. ` : ""}${price ? `Our price for the ${n} visit visa is ${price} (${PRICE_YEAR}) — a one-month holiday uses the standard visit visa.` : `Ask us on WhatsApp for the current ${n} visit visa price.`} The embassy decides the exact length of stay printed on the visa.`,
    },
    ...(online
      ? [
          {
            question: `${n} e visa price in Pakistan`,
            answer: `${price ? `The ${n} e-visa through O.S Travel & Tours costs ${price} (${PRICE_YEAR}).` : `Ask us for the current ${n} e-visa price.`}${p?.note ? ` ${p.note}` : ""} The e-visa is issued electronically — no passport submission at the embassy.`,
          },
          {
            question: `${n} e visa for Pakistani — who can apply?`,
            answer: `Pakistani passport holders travelling for tourism, a family visit or a short business trip, with ${country.minimalDocs ? "a valid passport" : "a passport valid for at least 6 months, funds, a return ticket and accommodation"}. Any extra condition for ${n} is explained in the overview on this page.${processing ? ` Processing: ${processing}.` : ""}`,
          },
          {
            question: `${n} e visa apply online for Pakistani`,
            answer: `Send ${country.minimalDocs ? "a scanned copy of your passport" : `scanned copies of your passport, photo, CNIC${n === "Cambodia" ? " and bank statement" : ", bank statement and bookings"}`} to O.S Travel & Tours on WhatsApp or email. We check ${country.minimalDocs ? "it" : "them"}, fill the official ${n} e-visa application and send you the approved e-visa to print. You don't need to visit our office.`,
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
        .join("; ")}.${country.minimalDocs ? " No other documents are needed." : " Exact documents depend on whether you are employed, self-employed, a student or visiting family."}`,
    },
    !noAdvance && {
      question: online || sponsored ? `${n} visa agent in Islamabad` : `${n} visa appointment Pakistan`,
      answer: online || sponsored
        ? `O.S Travel & Tours in Blue Area, Islamabad processes ${n} visas for clients across Pakistan — DTS-licensed with 10+ years of experience. WhatsApp 0333-5542877 to start.`
        : `${where ? where + ". " : ""}O.S Travel & Tours (Blue Area, Islamabad) books your ${n} appointment, prepares the file and briefs you before submission. Applicants from Lahore, Karachi, Peshawar and other cities can also apply through us.`,
    },
    !noAdvance && {
      question: `${n} visit visa ratio from Pakistan ${YEAR}`,
      answer: `${stats ? `In ${STATS_YEAR}, ${n} received ${stats.applications.toLocaleString("en-US")} Schengen visa applications in Pakistan and refused ${stats.refused}% of them, according to European Commission statistics. ` : isSchengen ? "The European Commission publishes Schengen refusal statistics once a year; there is no official live ratio. " : `The ${n} authorities do not publish a regular approval ratio for Pakistani applicants. `}${country.minimalDocs ? "Clear scans and details that match your passport exactly matter most. We check both before you apply." : "What decides a visa is your own file: steady income, a bank statement that matches it, strong ties to Pakistan (job, business, family), previous travel and a clear trip plan. We review your profile before you apply and tell you honestly where it is weak."}`,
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
    faqs.push(
      { question: "Why choose O.S Travel & Tours for your Malaysia visa?", answer: "We are an authorized Malaysia visa drop box in Islamabad, and the letter from the High Commission of Malaysia is on this page. We handle both the e-Visa and the sticker visa and check every document before submission. We are government-licensed (DTS ID-1878) with 10+ years of experience and an office in Blue Area, Islamabad." },
    );
  }
  if (country.slug === "thailand-visa") {
    const own = {
      "Thailand visit visa price in Pakistan for 1 month": "Rs 18,000, with the embassy fee and our service charges included. The same single-entry tourist visa covers one week, one month or any stay up to 60 days.",
      "Thailand e visa price in Pakistan": "The Thailand tourist e-Visa costs Rs 18,000 through O.S Travel & Tours. The embassy fee and our service charges are both included.",
      "Thailand visa for Pakistani open or not?": "Thailand issues tourist e-Visas to Pakistani passport holders through the Royal Thai Embassy in Islamabad. Rules can change without notice, so ask us on WhatsApp for the current position before you buy tickets.",
      "Thailand visa agent in Islamabad": "O.S Travel & Tours in Blue Area, Islamabad is an official, authorized Thailand visa drop box, approved by the Royal Thai Embassy in Islamabad. The embassy's letter is on this page. We are DTS-licensed with 10+ years of experience and serve all of Pakistan on WhatsApp: 0333-5542877.",
      "Thailand visa for Pakistani processing time": "About 2 weeks (15 days) after the application is submitted. It can take longer in busy months, so apply at least four weeks before you travel.",
    };
    const out = faqs.map((f) => (own[f.question] ? { ...f, answer: own[f.question] } : f));
    out.splice(2, 0,
      { question: "How much bank balance is required for a Thailand visa from Pakistan?", answer: "The amount depends on your trip and your profile. The embassy wants a six-month bank statement and an account maintenance letter that match your income. Send us your statement on WhatsApp (0333-5542877) and we will advise you before you apply." },
      { question: "Can Pakistanis get a Thailand visa on arrival?", answer: "No. Pakistani passport holders must get the visa before they travel, through the official Thai e-Visa system." },
      { question: "Is the Thailand visa fee refundable if the visa is refused?", answer: "No. The embassy fee and our service charges are not refundable if the visa is refused. The embassy makes the final decision." },
    );
    out.push(
      { question: "Why was my Thailand visa refused, and can I apply again?", answer: "Common reasons are hotel or ticket dates that do not match the form, no proof that you live in Pakistan, a sudden bank deposit, or bookings the embassy cannot verify. You can apply again after fixing the problem, with a new fee." },
      { question: "I applied for the Thailand e-Visa myself. Can you submit my fee at the embassy in Islamabad?", answer: "Yes. You complete the online application yourself, then send us your fee slip on WhatsApp (0333-5542877). The total is Rs 16,000: the embassy fee of Rs 13,000 and our service charges of Rs 3,000. You do not need to travel to Islamabad." },
      { question: "Why choose O.S Travel & Tours for your Thailand visa?", answer: "We are an official, authorized Thailand visa drop box, approved by the Royal Thai Embassy in Islamabad, and the embassy's letter is on this page. We are also government-licensed (DTS ID-1878) with 10+ years of experience. We check every document before submission, and one price of Rs 18,000 covers the embassy fee and our service charges." },
    );
    return out;
  }
  if (country.slug === "singapore-visa") {
    const own = {
      "Singapore visit visa price in Pakistan for 1 month": "The Singapore tourist visa allows a stay of up to 30 days. It costs Rs 18,000 direct from ICA with the LOI provided by us, or Rs 12,000 through the Karachi Consulate if you provide the LOI. Both prices include the visa fee and our service charges.",
      "Singapore e visa price in Pakistan": "The Singapore e-visa costs Rs 18,000 direct from ICA, with the LOI included, or Rs 12,000 through the Karachi Consulate with your own LOI. The visa fee and our service charges are included in both.",
      "Singapore visa for Pakistani open or not?": "Pakistani passport holders apply for a Singapore e-visa through an ICA-approved agent or the Singapore Consulate in Karachi. ICA can change its rules without notice, so ask us on WhatsApp for the current position before you buy tickets.",
      "Singapore visa agent in Islamabad": "O.S Travel & Tours in Blue Area, Islamabad works in partnership with an ICA-approved travel agent in Singapore. We are DTS-licensed with 10+ years of experience, and we serve Lahore, Karachi, Peshawar and all of Pakistan on WhatsApp: 0333-5542877.",
      "Singapore visa for Pakistani processing time": "Direct from ICA Singapore, the result usually comes in 3 to 5 working days. Through the Karachi Consulate it takes about 2 weeks. Some cases take longer, because the timing is up to ICA.",
    };
    const out = faqs.map((f) => (own[f.question] ? { ...f, answer: own[f.question] } : f));
    out.splice(2, 0,
      { question: "Why is the Karachi Consulate route cheaper for a Singapore visa?", answer: "Because you provide the letter of introduction (LOI) yourself. On the Rs 18,000 direct ICA route, our partner agent in Singapore provides the LOI for your tourist visa." },
      { question: "Can I get a Singapore visa without an invitation letter or LOI?", answer: "You do not need to find one yourself on our direct ICA route. Our partner, an ICA-approved travel agent in Singapore, provides the LOI for tourist visas. On the Karachi Consulate route you must bring your own LOI." },
      { question: "What is the LOI price for a Singapore visa in Pakistan?", answer: "On our direct ICA route the LOI is already included in the Rs 18,000 price, together with the visa fee and our service charges. There is no separate LOI charge." },
      { question: "How much bank balance is required for a Singapore visa from Pakistan?", answer: "ICA does not publish a fixed amount. It looks at your whole file: a steady bank statement, your income, your job or business and your travel history. Send us your statement on WhatsApp (0333-5542877) and we will tell you what suits your trip." },
      { question: "Is the Singapore visa fee refundable if the visa is refused?", answer: "No. The payment is not refundable on either route, whether the visa is refused or delayed. Once the application is submitted, the time and the decision are up to ICA." },
      { question: "Why was my Singapore visa refused, and can I apply again?", answer: "ICA does not give the reason for a refusal. Common weak points are a sudden bank deposit, no clear proof of work and bookings that cannot be verified. You can apply again, but fix the weak points first. Each new application is a new payment." },
    );
    return out;
  }
  if (country.slug === "azerbaijan-visa") {
    const own = {
      "Azerbaijan visa agent in Islamabad": { question: "Which is the best Azerbaijan visa agent in Islamabad?", answer: "Choose an agent with a government DTS licence, a real office and one written price. O.S Travel & Tours meets all three: DTS licence ID-1878, IATA-approved, with an office at Aaly Plaza, Fazal-e-Haq Road, Blue Area, Islamabad. WhatsApp 0333-5542877 to start." },
      "Is Azerbaijan visa free for Pakistani passport holders?": { question: "Is Azerbaijan visa free or on arrival for Pakistani passport holders?", answer: "No. Pakistani citizens need an approved visa before they fly. The easiest route is the online ASAN e-Visa, which takes 3 working days, or 3 working hours with urgent processing." },
      "Azerbaijan e visa for Pakistani — who can apply?": { question: "Azerbaijan e visa for Pakistani — who can apply?", answer: "Any Pakistani passport holder travelling for tourism can apply for the tourist e-Visa with a valid passport. A business visit needs extra documents, listed in the business visa question below." },
      "Azerbaijan visit visa price in Pakistan for 1 month": { question: "Azerbaijan visit visa price in Pakistan for 1 month", answer: "The tourist e-Visa allows a stay of up to 30 days, so it covers a one-month trip. It costs Rs 13,000 with normal processing or Rs 26,000 urgent, with the visa fee and service charges included. If you stay more than 15 days, you must also be registered in Azerbaijan." },
      "Azerbaijan visa for Pakistani processing time": { question: "Azerbaijan visa for Pakistani processing time", answer: "Normal processing takes 3 working days. Urgent processing takes 3 working hours. The authorities can take longer if they need to check something, so do not leave it to the last day." },
    };
    const out = faqs.map((f) => own[f.question] || { question: f.question.replace(/\b([Aa]) Azerbaijan\b/g, "$1n Azerbaijan"), answer: f.answer.replace(/\b([Aa]) Azerbaijan\b/g, "$1n Azerbaijan").replace("the Azerbaijan company", "the Azerbaijani company").replace("The Azerbaijan authorities", "The Azerbaijani authorities").replace("allows: Up to", "allows a stay of up to") });
    out.splice(1, 0,
      { question: "How can I get an urgent Azerbaijan visa from Pakistan?", answer: "Send your passport copy on WhatsApp and choose urgent processing. It takes 3 working hours and costs Rs 26,000, including the government visa fee and our service charges." },
      { question: "Is a bank statement, hotel booking or CNIC required for an Azerbaijan visa?", answer: "No. For the tourist e-Visa we only need your passport. You do not need to send a bank statement, hotel booking, picture or CNIC." },
      { question: "Is a Baku visa different from an Azerbaijan visa?", answer: "No. Baku is the capital of Azerbaijan, and the same e-Visa covers Baku, Gabala, Shahdag and the rest of the country." },
    );
    out.push(
      { question: "Can I apply for an Azerbaijan visa from Lahore, Karachi or Peshawar?", answer: "Yes. The visa is fully online. Send your passport copy on WhatsApp from any city in Pakistan and you receive the e-Visa by email and WhatsApp." },
      { question: "What happens if I stay more than 15 days in Azerbaijan?", answer: "You must be registered with the State Migration Service. Hotels normally do it for guests. If you stay in an apartment or with friends, ask the host to register you, or you can be fined when you leave." },
    );
    return out;
  }
  if (country.slug === "uzbekistan-visa") {
    const i = faqs.findIndex((f) => f.question === "Can I apply for a Uzbekistan visa online from Pakistan?");
    if (i >= 0) faqs[i] = { question: "Can Pakistanis get an Uzbekistan e-visa online?", answer: "No. The Uzbekistan e-visa is not available for Pakistani passport holders. You need a sticker visa from the Embassy of Uzbekistan in Islamabad, issued against a telex (invitation) approved in Tashkent. We arrange the telex and the embassy file, and you can start by sending your documents on WhatsApp." };
    const m = faqs.findIndex((f) => f.question === "Uzbekistan visit visa price in Pakistan for 1 month");
    if (m >= 0) faqs[m] = { question: "Uzbekistan visit visa price in Pakistan for 1 month", answer: "The 1-month Uzbekistan tourist visa costs Rs 37,000, including the embassy visa fee, the telex (invitation) fee and our service charges." };
    faqs.splice(2, 0, { question: "Uzbekistan business visa price in Pakistan", answer: "An Uzbekistan business visa costs Rs 80,000 for 1 month and Rs 125,000 for 3 months through O.S Travel & Tours. Both prices include the embassy visa fee, the telex (invitation) fee and our service charges." });
    faqs.splice(3, 0,
      { question: "What is the validity of an Uzbekistan visa for Pakistanis?", answer: "The 1-month tourist and business visas are valid for 1 month. The 3-month business visa is valid for 3 months. Both count from the start date printed on the visa. You choose the start date when you apply." },
      { question: "Is the travel date mentioned on the Uzbekistan visa?", answer: "Yes. You give us your travel date, we give it to the embassy, and it is printed on the visa as the FROM date. The UNTIL date is the expiry. A 1-month tourist visa that starts on 15 January expires on 15 February, with one entry and a stay of up to 30 days." },
    );
    faqs.push(
      { question: "What is a telex for an Uzbekistan visa?", answer: "It is the approval of your invitation letter, sent by the Ministry of Foreign Affairs in Tashkent directly to the embassy in Islamabad. The embassy issues the visa only after it arrives. A telex is not a visa, so you cannot travel on it." },
      { question: "Can I get an Uzbekistan telex or invitation letter myself?", answer: "Not for a tourist visa. The invitation comes from a tourist company in Uzbekistan, and a tour operator or travel agency applies to the Ministry for you. For a business visa, your partner company in Uzbekistan can send it, or we arrange it on your behalf. For a family visit, your relative or friend starts the invitation there." },
      { question: "Can you arrange a business telex for Uzbekistan?", answer: "Yes. We arrange the business telex for both the 1-month and the 3-month business visa, together with the visa processing. Our prices of Rs 80,000 and Rs 125,000 include the telex, the embassy fee and our service charges. Your own partner company in Uzbekistan can also send the invitation if you have one." },
      { question: "How much does an Uzbekistan telex cost in Pakistan?", answer: "With O.S Travel & Tours the telex fee is already inside the Rs 37,000 tourist visa price, together with the embassy fee and our service charges. The business visa prices, Rs 80,000 for 1 month and Rs 125,000 for 3 months, also include all three. If another agent quotes less, ask whether the embassy fee is included." },
      { question: "Do you provide only the telex or invitation for Uzbekistan?", answer: "No, we do not provide the telex alone. We arrange the telex and process the visa together. The 1-month tourist visa costs Rs 37,000 with the telex, embassy fee and our service charges included." },
      { question: "How long does the Uzbekistan telex take?", answer: "Allow 14 working days for the telex and the visa together. Apply at least a month before you fly." },
      { question: "Which is the best Uzbekistan visa agent in Islamabad?", answer: "Choose an agent with a government DTS licence, a real office and one written price. O.S Travel & Tours meets all three: DTS licence ID-1878, IATA-approved, with an office at Aaly Plaza, Fazal-e-Haq Road, Blue Area, Islamabad. WhatsApp 0333-5542877 to start." },
    );
    return faqs.map((f) => ({ question: f.question.replace(/\b([Aa]) Uzbekistan\b/g, "$1n Uzbekistan"), answer: f.answer.replace(/\b([Aa]) Uzbekistan\b/g, "$1n Uzbekistan").replace("the Uzbekistan company", "the Uzbek company (or we arrange it for you)").replace("The Uzbekistan authorities", "The Uzbek authorities") }));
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
  if (country.slug === "indonesia-visa") {
    const own = {
      "Indonesia visa agent in Islamabad": { question: "Who is an authorized Indonesia visa agent in Islamabad?", answer: "O.S Travel & Tours is an authorized visa drop box agent for Indonesia, approved by the Embassy of Indonesia in Islamabad. Our office is in Blue Area, Islamabad, and we are also government-licensed (DTS ID-1878). WhatsApp 0333-5542877 to start." },
      "Indonesia visa for Pakistani open or not?": { question: "Indonesia visa for Pakistani open or not?", answer: "Pakistani passport holders apply for a single-entry tourist e-Visa (C1) or a sticker visa before travel. Rules can change without notice, so ask us on WhatsApp for the current position before you buy non-refundable tickets." },
      "Is Indonesia visa free for Pakistani passport holders?": { question: "Is Indonesia visa free or on arrival for Pakistani passport holders?", answer: "No. Pakistan is not on Indonesia's visa-free or visa-on-arrival lists, and this includes Bali. You need an approved e-Visa or sticker visa before you board." },
    };
    const out = faqs.map((f) => own[f.question] || { question: f.question, answer: f.answer.replace(/\b([Aa]) Indonesia\b/g, "$1n Indonesia").replace("the Indonesia company", "the Indonesian company").replace("The Indonesia authorities", "The Indonesian authorities").replace("allows: Up to", "allows a stay of up to") });
    out.splice(1, 0,
      { question: "Where is the authorized Indonesia visa drop box in Islamabad?", answer: "At O.S Travel & Tours, Office No. 03, Aaly Plaza, 44-East, Fazal-e-Haq Road, Blue Area, Islamabad. The Embassy of Indonesia in Islamabad has authorized us as a visa drop box, so you can submit your e-Visa or sticker visa documents at our office." },
      { question: "How do Pakistanis get a Bali visa?", answer: "Bali uses the normal Indonesia visa. Apply for the tourist e-Visa or sticker visa from Pakistan before you travel, with a passport valid for 6 months, a return ticket, a hotel booking and a three-month bank statement. The Bali tourist levy is separate and is paid online." },
      { question: "How much bank balance is required for an Indonesia visa from Pakistan?", answer: "At least USD 2,000 or the equivalent in rupees, shown on a bank statement covering the last three months." },
    );
    out.push(
      { question: "Can I apply for an Indonesia visa from Lahore, Karachi or another city?", answer: "Yes. The e-Visa is fully online, so clients in Lahore, Karachi, Peshawar, Rawalpindi, Faisalabad, Multan and other cities can send documents on WhatsApp. For the sticker visa, the original passport must reach our drop box in Islamabad." },
      { question: "Which is the best visa consultant for an Indonesia visa in Pakistan?", answer: "Choose a consultant that the embassy has authorized, with a government licence, a real office and a written price. O.S Travel & Tours is an embassy-authorized Indonesia visa drop box, licensed by the Department of Tourist Services (ID-1878) and IATA-approved, with an office in Blue Area, Islamabad." },
      { question: "Why choose O.S Travel & Tours for your Indonesia visa?", answer: `We are authorized by the Embassy of Indonesia in Islamabad as a visa drop box, so your file goes through an approved channel. Our consultants check your bank statement and documents before submission, clients have mentioned their Indonesia visas in our reviews, and one price of ${price} covers the embassy fee and our service charges. The final decision always rests with the Indonesian authorities.` },
    );
    return out;
  }
  if (country.slug === "vietnam-visa") {
    faqs.push(
      { question: "Do Pakistani citizens need a visa for Vietnam?", answer: "Yes. Pakistani passport holders need a visa before they travel. Tourists can apply online for an e-Visa, single or multiple entry, for a stay of up to 90 days. A 30-day exemption exists only for Phu Quoc island when you fly in from abroad." },
      { question: "Can I apply for a Vietnam visa from Lahore, Karachi or another city?", answer: "Yes. The e-Visa is fully online, so clients in Lahore, Karachi, Peshawar, Rawalpindi, Faisalabad, Multan and other cities can send their documents on WhatsApp (0333-5542877)." },
      { question: "Which is the best travel agent for a Vietnam visa in Islamabad?", answer: "Choose an agent with a government licence, a real office and a written price. O.S Travel & Tours is licensed by the Department of Tourist Services (ID-1878), IATA-approved and based in Blue Area, Islamabad, with 10+ years of experience. A Vietnam e-Visa costs Rs 15,000." },
      { question: "Why choose O.S Travel & Tours for your Vietnam visa?", answer: "We are an authorized Vietnam visa drop box in Islamabad. We handle both the e-Visa and the sticker visa and check every document before submission. We are government-licensed (DTS ID-1878) with 10+ years of experience and an office in Blue Area, Islamabad." },
    );
  }
  return faqs;
}
